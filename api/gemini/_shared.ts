import { withRetry as aiRetry } from "../../src/utils/aiRetry.js";
import { createAIClient, getModelName, getProviderName } from "../_lib/aiProvider.js";

// Nome do modelo em uso (vem de GEMINI_MODEL ou ANTHROPIC_MODEL, conforme AI_PROVIDER).
export const modelName = getModelName();

/**
 * Cliente de IA do provedor configurado em AI_PROVIDER (gemini | anthropic).
 * Mantém a interface `ai.models.generateContent(...)` usada pelas rotas.
 */
export const getAI = () => {
  const ai = createAIClient();
  console.log(`[AI-Shared] Provedor: ${getProviderName()} | Modelo: ${modelName} | Chave: ${ai ? 'ok' : 'ausente'}`);
  return ai;
};

export async function withRetry<T>(fn: () => Promise<T>, context: string): Promise<T> {
  console.log(`[Gemini-Shared] Executing ${context} with model ${modelName}`);
  return aiRetry(fn, {
    maxRetries: 1, // Limitar a no máximo 1 tentativa de retry
    initialDelay: 1500,
    onRetry: (attempt, error) => {
      console.warn(`[Gemini-Shared] Retry attempt ${attempt} for ${context}. Error: ${error.message || error}`);
    }
  });
}

export function handleGeminiError(res: any, error: any, context: string, fallbackData?: any) {
  const errorMessage = error.message || String(error);
  const stack = error.stack || 'No stack trace available';
  
  console.error(`[Gemini-Shared] ERROR in ${context}:`, {
    message: errorMessage,
    stack: stack,
    errorObject: JSON.stringify(error, Object.getOwnPropertyNames(error))
  });
  
  const isRetryable = String(error).toLowerCase().includes("503") || 
                     String(error).toLowerCase().includes("unavailable") ||
                     String(error).toLowerCase().includes("high demand") ||
                     String(error).toLowerCase().includes("429") ||
                     String(error).toLowerCase().includes("rate limit");

  if (fallbackData) {
    console.log(`[Gemini-Shared] Returning fallback data for ${context} due to error.`);
    return res.json(fallbackData);
  }

  const statusCode = isRetryable ? 503 : 500;
  const errorCode = isRetryable ? "AI_UNAVAILABLE" : "AI_ERROR";
  const userMessage = isRetryable 
    ? "O serviço de IA está temporariamente indisponível devido a alta demanda. Tente novamente em alguns instantes."
    : "Não foi possível processar a análise com a inteligência artificial. Tente novamente.";

  res.status(statusCode).json({
    success: false,
    error: true,
    code: errorCode,
    message: userMessage,
    details: errorMessage,
    isRetryable
  });
}
