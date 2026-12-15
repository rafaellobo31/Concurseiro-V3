import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { MolduraPublica } from '../components/marketing/Moldura';
import { QuestaoExemplo } from '../components/marketing/QuestaoExemplo';
import { CartoesPlanos, Faq } from '../components/marketing/Planos';

const BANCAS = ['Cebraspe', 'FGV', 'FCC', 'Vunesp', 'Cesgranrio', 'IBFC', 'Quadrix', 'Idecan'];

const PASSOS = [
  { n: '01', t: 'Escolha o concurso', d: 'Monte o simulado por concurso ou por matéria, ou envie o PDF do edital e deixe a IA ler o conteúdo programático.' },
  { n: '02', t: 'Defina a banca', d: 'Certo/Errado no estilo Cebraspe, cinco alternativas na FGV, FCC e Vunesp. O formato muda com a banca.' },
  { n: '03', t: 'Resolva e entenda', d: 'Responda uma questão por vez, com cronômetro. No fim, a IA corrige, comenta e mostra onde você precisa melhorar.' },
];

const FAQ = [
  { p: 'As questões criadas pela IA são confiáveis?', r: 'Cada questão vem com explicação. Mesmo assim, confira sempre a legislação vigente e o edital: a IA pode errar.' },
  { p: 'O que é o simulado por edital?', r: 'No Pro, você envia o PDF do edital e a IA monta um simulado com as matérias e o peso de cada uma.' },
  { p: 'Posso cancelar o Pro quando quiser?', r: 'Sim. Você cancela no seu Perfil, pelo portal do Stripe, e continua Pro até o fim do período pago.' },
  { p: 'Preciso de cartão para usar o Free?', r: 'Não. O plano Free é gratuito e não pede cartão.' },
];

export default function LandingPage() {
  return (
    <MolduraPublica>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20 flex flex-wrap gap-14 items-center">
        <div className="flex-1 basis-[460px] min-w-0">
          <p className="inline-block mb-5 px-3 py-1.5 rounded-full bg-marca-claro text-marca text-sm font-semibold">
            Simulados no estilo da sua banca, com correção por IA
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-bold leading-[1.05] text-ink mb-5">
            Treine com as questões que a{' '}
            <span className="bg-[linear-gradient(transparent_58%,var(--color-destaque)_58%)]">sua banca</span> cobra.
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-xl mb-8">
            Escolha o concurso e a banca. A IA monta o simulado, você resolve com cronômetro e recebe a correção comentada de cada questão.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/register" className="px-6 py-3.5 rounded-xl bg-marca text-white font-semibold text-lg hover:bg-marca-escuro">Começar grátis</Link>
            <Link to="/planos" className="px-6 py-3.5 rounded-xl border border-gray-300 bg-white text-ink font-semibold text-lg hover:bg-gray-50">Ver planos</Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">Sem cartão de crédito no plano Free.</p>
        </div>
        <div className="flex-1 basis-[400px] min-w-0 max-w-[540px]">
          <QuestaoExemplo />
        </div>
      </section>

      <section aria-label="Bancas" className="bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
          <span className="text-sm font-medium text-gray-500">Questões no estilo de</span>
          {BANCAS.map((b) => <span key={b} className="font-display font-bold text-lg text-gray-500">{b}</span>)}
        </div>
      </section>

      <section id="como-funciona" className="max-w-7xl mx-auto px-4 sm:px-6 py-24 scroll-mt-20">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center">Do edital à questão em três passos</h2>
        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mt-3 mb-12">Você estuda só o que cai na sua prova, do jeito que a sua banca pergunta.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {PASSOS.map((p) => (
            <div key={p.n} className="bg-white border border-gray-200 rounded-2xl p-7">
              <p className="font-display font-bold text-marca mb-4">{p.n}</p>
              <h3 className="text-xl font-bold text-ink mb-2">{p.t}</h3>
              <p className="text-gray-600">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <h2 className="text-3xl sm:text-4xl font-bold">Três formas de treinar</h2>
          <p className="text-lg text-slate-300 max-w-2xl mt-3 mb-10">Comece por uma matéria, treine o concurso inteiro ou deixe o edital guiar o simulado.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: 'Por matéria', d: 'Escolha a disciplina que você quer reforçar e o nível de dificuldade.', i: ['Fácil, médio ou difícil', 'Múltipla escolha ou certo/errado'] },
              { t: 'Por concurso', d: 'Um simulado com as matérias do concurso que você vai prestar.', i: ['Cronômetro de prova', 'Questões de referência de provas anteriores'] },
              { t: 'Pelo edital (Pro)', d: 'Envie o PDF do edital e a IA monta o simulado com o peso de cada matéria.', i: ['Leitura do conteúdo programático', 'Peso de cada matéria no simulado'] },
            ].map((m) => (
              <div key={m.t} className="bg-[#16263d] border border-[#263a57] rounded-2xl p-7">
                <h3 className="text-xl font-bold mb-2">{m.t}</h3>
                <p className="text-slate-300 mb-5">{m.d}</p>
                <ul className="space-y-2 text-slate-100 text-[15px]">
                  {m.i.map((x) => <li key={x} className="flex gap-2"><Check className="w-5 h-5 text-destaque shrink-0" />{x}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center">Planos</h2>
        <p className="text-lg text-gray-600 text-center mt-3 mb-12">
          Comece grátis. Assine o Pro quando quiser acelerar. <Link to="/planos" className="text-marca font-semibold underline">Compare os planos</Link>
        </p>
        <CartoesPlanos />
      </section>

      <section id="duvidas" className="bg-white border-t border-gray-200 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24">
          <h2 className="text-3xl sm:text-4xl font-bold text-ink text-center mb-10">Dúvidas frequentes</h2>
          <Faq itens={FAQ} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
        <div className="bg-marca rounded-3xl px-8 py-14 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Seu próximo simulado está a um clique.</h2>
          <p className="text-lg text-indigo-100 max-w-xl mx-auto mb-8">Crie sua conta grátis e resolva hoje mesmo questões do seu concurso.</p>
          <Link to="/register" className="inline-block px-7 py-3.5 rounded-xl bg-destaque text-ink font-bold text-lg hover:brightness-95">Começar grátis</Link>
        </div>
      </section>
    </MolduraPublica>
  );
}
