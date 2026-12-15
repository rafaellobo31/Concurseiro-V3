import { GoogleGenAI } from "@google/genai";

/**
 * Camada de provedor de IA.
 *
 * As rotas em /api/gemini/* chamam `ai.models.generateContent({...})` e leem
 * `response.text` (formato do SDK do Gemini). Esta camada mantém esse formato
 * e escolhe o provedor pela variável AI_PROVIDER:
 *
 *   AI_PROVIDER=gemini     (padrão)  -> Google Gemini   (GEMINI_API_KEY, GEMINI_MODEL)
 *   AI_PROVIDER=anthropic            -> Anthropic Claude (ANTHROPIC_API_KEY, ANTHROPIC_MODEL)
 *
 * Assim dá para trocar de IA só mudando uma variável na Vercel.
 */

export type AIProviderName = "gemini" | "anthropic";

export interface GenerateRequest {
  model?: string;
  contents: Array<{ role: string; parts: Array<{ text: string }> }>;
  config?: {
    systemInstruction?: string;
    responseMimeType?: string;
    responseSchema?: any;
    temperature?: number;
  };
}

export interface GenerateResponse {
  text: string | undefined;
}

export interface AIClient {
  provider: AIProviderName;
  model: string;
  models: { generateContent(req: GenerateRequest): Promise<GenerateResponse> };
}

const DEFAULT_GEMINI_MODEL = "gemini-3-flash-preview";
const DEFAULT_ANTHROPIC_MODEL = "claude-haiku-5-5";
const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";

function env(name: string): string {
  return (process.env[name] || "").trim();
}

function isUsableKey(key: string): boolean {
  return !!key && !key.startsWith("MY_") && !key.startsWith("YOUR_");
}

export function getProviderName(): AIProviderName {
  return env("AI_PROVIDER").toLowerCase() === "anthropic" ? "anthropic" : "gemini";
}

export function getModelName(): string {
  return getProviderName() === "anthropic"
    ? env("ANTHROPIC_MODEL") || DEFAULT_ANTHROPIC_MODEL
    : env("GEMINI_MODEL") || DEFAULT_GEMINI_MODEL;
}

/** Converte o schema do Gemini (Type.OBJECT, Type.STRING...) em JSON Schema. */
export function toJsonSchema(schema: any): any {
  if (!schema || typeof schema !== "object") return schema;
  const out: any = {};
  if (schema.type) out.type = String(schema.type).toLowerCase();
  if (schema.description) out.description = schema.description;
  if (schema.enum) out.enum = schema.enum;
  if (schema.properties) {
    out.properties = {};
    for (const [k, v] of Object.entries(schema.properties)) {
      out.properties[k] = toJsonSchema(v);
    }
    out.required = Array.isArray(schema.required) && schema.required.length
      ? schema.required
      : Object.keys(schema.properties);
  }
  if (schema.items) out.items = toJsonSchema(schema.items);
  return out;
}

function promptText(req: GenerateRequest): string {
  return req.contents
    .flatMap((c) => c.parts.map((p) => p.text))
    .filter(Boolean)
    .join("\n\n");
}

function createAnthropicClient(apiKey: string, model: string): AIClient {
  const maxTokens = Number(env("ANTHROPIC_MAX_TOKENS")) || 16000;

  return {
    provider: "anthropic",
    model,
    models: {
      async generateContent(req: GenerateRequest): Promise<GenerateResponse> {
        const schema = req.config?.responseSchema ? toJsonSchema(req.config.responseSchema) : null;

        const body: any = {
          model,
          max_tokens: maxTokens,
          messages: [{ role: "user", content: promptText(req) }],
        };
        if (req.config?.systemInstruction) body.system = req.config.systemInstruction;
        if (typeof req.config?.temperature === "number") body.temperature = req.config.temperature;

        // Resposta estruturada: força o uso de uma ferramenta cujo input é o JSON esperado.
        if (schema) {
          body.tools = [{
            name: "responder",
            description: "Envie a resposta final exatamente no formato JSON solicitado.",
            input_schema: schema,
          }];
          body.tool_choice = { type: "tool", name: "responder" };
        }

        const resp = await fetch(ANTHROPIC_URL, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": apiKey,
            "anthropic-version": "2023-06-01",
          },
          body: JSON.stringify(body),
        });

        if (!resp.ok) {
          const detail = await resp.text().catch(() => "");
          // Mantém os códigos no texto para o retry/handleGeminiError reconhecerem 429/503.
          throw new Error(`Anthropic API ${resp.status}: ${detail.slice(0, 500)}`);
        }

        const data: any = await resp.json();
        const blocks: any[] = data?.content || [];

        if (schema) {
          const toolUse = blocks.find((b) => b.type === "tool_use");
          return { text: toolUse ? JSON.stringify(toolUse.input) : undefined };
        }
        const text = blocks.filter((b) => b.type === "text").map((b) => b.text).join("");
        return { text: text || undefined };
      },
    },
  };
}

function createGeminiClient(apiKey: string, model: string): AIClient {
  const genai = new GoogleGenAI({ apiKey });
  return {
    provider: "gemini",
    model,
    models: {
      async generateContent(req: GenerateRequest): Promise<GenerateResponse> {
        // O modelo vem da configuração (GEMINI_MODEL), não do código de cada rota.
        const response = await genai.models.generateContent({ ...req, model } as any);
        return { text: response.text };
      },
    },
  };
}

/** Retorna o cliente do provedor configurado, ou null se a chave estiver ausente. */
export function createAIClient(): AIClient | null {
  const provider = getProviderName();
  const model = getModelName();

  if (provider === "anthropic") {
    const key = env("ANTHROPIC_API_KEY");
    if (!isUsableKey(key)) {
      console.warn("[AI] AI_PROVIDER=anthropic, mas ANTHROPIC_API_KEY está ausente.");
      return null;
    }
    return createAnthropicClient(key, model);
  }

  const key = env("GEMINI_API_KEY");
  if (!isUsableKey(key)) {
    console.warn("[AI] GEMINI_API_KEY ausente.");
    return null;
  }
  try {
    return createGeminiClient(key, model);
  } catch (err) {
    console.error("[AI] Erro ao iniciar o Gemini:", err);
    return null;
  }
}
