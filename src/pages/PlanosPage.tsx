import { MolduraPublica } from '../components/marketing/Moldura';
import { CartoesPlanos, Faq, TabelaComparacao } from '../components/marketing/Planos';

const FAQ_PAGAMENTO = [
  { p: 'Como funciona a cobrança?', r: 'A assinatura é mensal e renova automaticamente no cartão. O pagamento é processado pelo Stripe; não guardamos os dados do seu cartão.' },
  { p: 'Posso cancelar a qualquer momento?', r: 'Sim, no seu Perfil, em Gerenciar assinatura. Você continua com o Pro até o fim do mês já pago.' },
  { p: 'Recebo nota fiscal?', r: '[Descreva aqui como a nota fiscal é emitida.]' },
];

export default function PlanosPage() {
  return (
    <MolduraPublica>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-ink">Um plano para cada fase da preparação</h1>
        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mt-4">
          Comece grátis. Assine o Pro quando a prova estiver chegando. Cancele quando quiser, direto no seu perfil.
        </p>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <CartoesPlanos />
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20" aria-labelledby="comparar">
        <h2 id="comparar" className="text-3xl font-bold text-ink text-center mb-6">Compare os planos</h2>
        <TabelaComparacao />
      </section>
      <section className="bg-white border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
          <h2 className="text-3xl font-bold text-ink text-center mb-8">Perguntas sobre pagamento</h2>
          <Faq itens={FAQ_PAGAMENTO} />
        </div>
      </section>
    </MolduraPublica>
  );
}
