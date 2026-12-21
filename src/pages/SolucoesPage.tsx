import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CentralImobiliariaDemo } from '../components/CentralImobiliariaDemo'
import { ClinicasDemo } from '../components/ClinicasDemo'
import { DemoErrorBoundary } from '../components/DemoErrorBoundary'
import { MaterialConstrucaoDemo } from '../components/MaterialConstrucaoDemo'
import { MotoCaseDemo } from '../components/MotoCaseDemo'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'

type Mercado = 'imobiliario' | 'construcao' | 'clinicas' | 'motos' | 'outros'

const MERCADOS: { id: Mercado; rotulo: string; resumo: string }[] = [
  {
    id: 'imobiliario',
    rotulo: 'Mercado imobiliário',
    resumo: 'Central Inteligente de Atendimento e Gestão de Leads',
  },
  {
    id: 'construcao',
    rotulo: 'Material de construção',
    resumo: 'Orçamentação inteligente integrada ao estoque',
  },
  {
    id: 'clinicas',
    rotulo: 'Clínicas e consultórios',
    resumo: 'Agenda organizada e confirmações automáticas',
  },
  {
    id: 'motos',
    rotulo: 'Motos e veículos',
    resumo: 'Atendimento e condições de pagamento no WhatsApp',
  },
  {
    id: 'outros',
    rotulo: 'Outras áreas',
    resumo: 'Pousadas, restaurantes, farmácias e mais',
  },
]

const MODULOS_CENTRAL = [
  {
    numero: 'Módulo 1',
    titulo: 'Captura centralizada de leads',
    descricao:
      'WhatsApp, site, portais, Instagram e cadastro manual convergindo para uma base única, com origem, imóvel, corretor responsável e histórico.',
    estado: 'Na demo única',
    ativo: true,
  },
  {
    numero: 'Módulo 2',
    titulo: 'Agente de IA para qualificação',
    descricao:
      'O agente inicia o atendimento, coleta compra ou aluguel, região, orçamento, tipo, quartos e prazo, classifica o lead e registra no CRM — sem inventar imóveis, preços ou disponibilidade.',
    estado: 'Na demo única',
    ativo: true,
  },
  {
    numero: 'Módulo 3',
    titulo: 'CRM e pipeline comercial',
    descricao:
      'Cada lead entra em um pipeline visual: novo lead, qualificado, visita agendada e negociação. O corretor vê seus leads, consulta conversas e atualiza cada estágio.',
    estado: 'Na demo única',
    ativo: true,
  },
  {
    numero: 'Módulo 4',
    titulo: 'Follow-up automatizado',
    descricao:
      'O sistema identifica oportunidades paradas e cria lembretes ou mensagens programadas, respeitando consentimento — para que nenhuma oportunidade fique sem acompanhamento.',
    estado: 'Na demo única',
    ativo: true,
  },
  {
    numero: 'Módulo 5',
    titulo: 'Dashboard e inteligência comercial',
    descricao:
      'Leads recebidos, origem, tempo médio de primeira resposta, conversão em visitas e vendas, desempenho por corretor e oportunidades sem acompanhamento.',
    estado: 'Na demo única',
    ativo: true,
  },
]

const OUTRAS_AREAS = [
  {
    area: 'Pousadas e hotéis',
    solucao: 'Revenue & Reservation Intelligence',
    descricao:
      'Reservas de todos os canais em um lugar só, preço ajustado pela demanda da temporada e atendimento de reserva pelo WhatsApp fora de horário.',
  },
  {
    area: 'Restaurantes e bares',
    solucao: 'Inteligência Operacional e Controle de CMV',
    descricao:
      'Custo real de cada prato pela ficha técnica, desperdício sob controle e margem visível prato a prato.',
  },
  {
    area: 'Farmácias',
    solucao: 'Inteligência de Estoque e Compras',
    descricao:
      'Previsão de demanda por produto, alerta de ruptura e de vencimento, e sugestão de compra antes de faltar na prateleira.',
  },
  {
    area: 'Supermercados',
    solucao: 'Previsão de Demanda e Reposição Inteligente',
    descricao:
      'Reposição por SKU com controle de perecíveis e comparação de fornecedores, integrada ao sistema da loja.',
  },
  {
    area: 'Academias',
    solucao: 'Gestão de Retenção e Receita Recorrente',
    descricao:
      'Aluno que reduz a frequência é identificado antes de cancelar; inadimplência e reativação acompanhadas de perto.',
  },
  {
    area: 'Lojas de surf',
    solucao: 'CRM, Estoque e Inteligência Comercial',
    descricao:
      'Prancha certa para cada cliente por nível, peso e tipo de onda, com campanhas para o estoque de menor giro.',
  },
]

export function SolucoesPage() {
  const [searchParams] = useSearchParams()
  const mercadoInicial = searchParams.get('mercado')
  const [mercado, setMercado] = useState<Mercado>(
    mercadoInicial === 'construcao' || mercadoInicial === 'clinicas' || mercadoInicial === 'motos' || mercadoInicial === 'outros'
      ? mercadoInicial
      : 'imobiliario',
  )
  const [headerRef, isHeaderVisible] = useReveal<HTMLDivElement>()

  const whatsappHref = `https://wa.me/${siteContent.contato.whatsappNumber}?text=${encodeURIComponent(
    'Oi Gabriel, vi os exemplos de soluções no seu site e quero o diagnóstico gratuito para o meu negócio.',
  )}`

  return (
    <main className="bg-bg-deep text-text-primary">
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-10 md:pt-24">
        <div ref={headerRef} className={`reveal ${isHeaderVisible ? 'visible' : ''}`}>
          <p className="section-tag">Exemplos de soluções · Saquarema e Região dos Lagos</p>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Desafios de cada mercado, <span className="gradient-text">soluções sob medida</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base md:text-lg leading-8 text-text-secondary">
            Cada exemplo abaixo parte de um desafio frequente em um mercado da região e apresenta,
            em demonstração, como um sistema desenvolvido para aquele tipo de operação pode
            apoiar o atendimento e a gestão — com o seu processo, os seus produtos e as suas
            regras.
          </p>
        </div>

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="group"
          aria-label="Escolher o mercado"
        >
          {MERCADOS.map((opcao) => (
            <button
              key={opcao.id}
              type="button"
              aria-pressed={mercado === opcao.id}
              onClick={() => setMercado(opcao.id)}
              className="rounded-full border px-5 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              style={{
                borderColor: mercado === opcao.id ? 'rgba(34,211,238,.6)' : 'rgba(148,163,184,.2)',
                background: mercado === opcao.id ? 'rgba(6,182,212,.14)' : 'rgba(15,23,42,.6)',
              }}
            >
              <span className="block text-sm font-black" style={{ color: mercado === opcao.id ? '#a5f3fc' : 'var(--text-primary)' }}>
                {opcao.rotulo}
              </span>
              <span className="block text-xs text-text-muted">{opcao.resumo}</span>
            </button>
          ))}
        </div>
      </section>

      {mercado === 'imobiliario' && (
        <section className="mx-auto max-w-6xl px-5 pb-20" aria-label="Solução para o mercado imobiliário">
          <p className="section-tag">Mercado imobiliário</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Central Inteligente de Atendimento e Gestão de Leads para Imobiliárias
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-text-secondary">
            Uma plataforma que ajuda a imobiliária a capturar, qualificar, organizar e acompanhar
            potenciais compradores e locatários, com automação e inteligência artificial integrada
            ao WhatsApp.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#fca5a5' }}>O desafio</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                Com contatos chegando de vários canais, parte dos atendimentos demora a começar e o
                acompanhamento nem sempre é contínuo — o que reduz as chances de visita e de
                negociação.
              </p>
            </article>
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#fcd34d' }}>O impacto</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                O investimento em portais rende menos quando o contato não é qualificado e
                acompanhado: visitas deixam de acontecer e a base de interessados fica sem
                retorno.
              </p>
            </article>
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#67e8f9' }}>A proposta</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                Transformar esses contatos em oportunidades comerciais organizadas, reduzindo o
                trabalho operacional dos corretores e tornando a operação mensurável.
              </p>
            </article>
          </div>

          <h3 className="mt-12 text-2xl font-extrabold tracking-tight">Os cinco módulos da Central</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {MODULOS_CENTRAL.map((modulo) => (
              <article
                key={modulo.numero}
                className="rounded-2xl border p-6"
                style={{
                  borderColor: modulo.ativo ? 'rgba(34,211,238,.45)' : 'rgba(148,163,184,.16)',
                  background: modulo.ativo ? 'rgba(6,182,212,.08)' : 'rgba(15,23,42,.55)',
                }}
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-[.14em] text-cyan-300">
                  {modulo.numero}
                </p>
                <h4 className="mt-2 font-extrabold text-text-primary">{modulo.titulo}</h4>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{modulo.descricao}</p>
                <p
                  className="mt-4 inline-block rounded-full px-3 py-1 text-[11px] font-bold"
                  style={{
                    background: modulo.ativo ? 'rgba(34,197,94,.12)' : 'rgba(148,163,184,.12)',
                    color: modulo.ativo ? '#86efac' : 'var(--text-muted)',
                  }}
                >
                  {modulo.estado}
                </p>
              </article>
            ))}
          </div>

          <h3 className="mt-14 text-2xl font-extrabold tracking-tight">
            Demonstração única — a jornada completa do lead
          </h3>
          <p className="mt-3 mb-8 max-w-3xl text-sm leading-6 text-text-secondary">
            Uma única animação atravessa os cinco módulos: a Marina chega pelo WhatsApp, é
            qualificada pelo agente de IA, entra no pipeline, recebe acompanhamento quando a
            conversa pausa e aparece no dashboard do gerente. Toque em um módulo para pular direto
            para aquela etapa.
          </p>
          <DemoErrorBoundary><CentralImobiliariaDemo /></DemoErrorBoundary>
        </section>
      )}

      {mercado === 'construcao' && (
        <section className="mx-auto max-w-6xl px-5 pb-20" aria-label="Solução para lojas de material de construção">
          <p className="section-tag">Material de construção</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Orçamentação e Gestão Comercial Inteligente
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-text-secondary">
            O cliente manda a lista da obra no WhatsApp — em texto ou foto — e o sistema interpreta
            os itens, confere catálogo e estoque, calcula o orçamento e gera a proposta, sem
            interromper o atendimento no balcão.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#fca5a5' }}>O desafio</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                Pedidos de orçamento chegam por WhatsApp e a equipe precisa consultar muitos
                produtos, conferir disponibilidade, calcular preços e responder rápido — quase
                tudo manual.
              </p>
            </article>
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#fcd34d' }}>O impacto</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                Orçamentos demorados tendem a perder espaço para respostas mais rápidas; erros de
                cálculo geram retrabalho; e rupturas de estoque costumam ser percebidas tarde.
              </p>
            </article>
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#67e8f9' }}>A proposta</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                Orçamento em minutos, integrado ao estoque real: o sistema só promete o que tem,
                organiza a entrega e sugere a reposição antes de faltar.
              </p>
            </article>
          </div>

          <h3 className="mt-12 text-2xl font-extrabold tracking-tight">Os módulos da solução</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['Catálogo', 'Produtos, marcas e especificações organizados para consulta instantânea.'],
              ['IA que interpreta o pedido', 'Entende a lista em texto ou foto e estrutura itens, quantidades e unidades.'],
              ['Estoque', 'Conferência de disponibilidade antes de prometer qualquer prazo.'],
              ['Orçamentos', 'Proposta calculada e gerada automaticamente, pronta para o cliente aprovar.'],
              ['Compras', 'Sugestão de reposição e comparação de fornecedores antes de faltar.'],
              ['Entregas e BI', 'Entrega organizada por rota e painel com margem, vendas e produtos mais procurados.'],
            ].map(([titulo, descricao]) => (
              <article
                key={titulo}
                className="rounded-2xl border p-6"
                style={{ borderColor: 'rgba(34,211,238,.45)', background: 'rgba(6,182,212,.08)' }}
              >
                <h4 className="font-extrabold text-text-primary">{titulo}</h4>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{descricao}</p>
                <p
                  className="mt-4 inline-block rounded-full px-3 py-1 text-[11px] font-bold"
                  style={{ background: 'rgba(34,197,94,.12)', color: '#86efac' }}
                >
                  Na demo única
                </p>
              </article>
            ))}
          </div>

          <h3 className="mt-14 text-2xl font-extrabold tracking-tight">
            Demonstração única — da lista à entrega
          </h3>
          <p className="mt-3 mb-8 max-w-3xl text-sm leading-6 text-text-secondary">
            Uma animação só: a lista chega no WhatsApp, a IA interpreta, o estoque é conferido, o
            orçamento sai em minutos, o cliente aprova, a entrega é organizada e a reposição já
            fica sugerida.
          </p>
          <DemoErrorBoundary><MaterialConstrucaoDemo /></DemoErrorBoundary>
        </section>
      )}

      {mercado === 'clinicas' && (
        <section className="mx-auto max-w-6xl px-5 pb-20" aria-label="Solução para clínicas e consultórios">
          <p className="section-tag">Clínicas e consultórios</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Gestão Inteligente de Atendimento e Agenda
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-text-secondary">
            O paciente agenda pelo WhatsApp a qualquer hora, recebe confirmação e lembrete
            automáticos, e quando alguém cancela, a vaga é oferecida à lista de espera. A
            recepção ganha tempo para o atendimento presencial.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#fca5a5' }}>O desafio</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                Faltas em consultas, horários vagos, recepção com muitas demandas simultâneas de
                telefone e WhatsApp, e retornos que nem sempre são programados.
              </p>
            </article>
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#fcd34d' }}>O impacto</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                Horários vagos representam capacidade ociosa; mensagens fora do horário comercial
                aguardam resposta; e retornos não programados reduzem a continuidade do
                cuidado.
              </p>
            </article>
            <article
              className="rounded-2xl border p-6"
              style={{ borderColor: 'rgba(148,163,184,.16)', background: 'rgba(15,23,42,.55)' }}
            >
              <h3 className="font-extrabold text-lg" style={{ color: '#67e8f9' }}>A proposta</h3>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                Atendimento automático integrado à agenda real: agendamento, confirmação,
                reaproveitamento de vagas e retorno programado — só com dados administrativos,
                em conformidade com a LGPD.
              </p>
            </article>
          </div>

          <h3 className="mt-12 text-2xl font-extrabold tracking-tight">Os módulos da solução</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['Atendimento no WhatsApp', 'Agendamento a qualquer hora, com horários reais da agenda e caminho humano sempre visível.'],
              ['Agenda inteligente', 'Profissionais, horários e conflitos sob controle, sem digitação manual.'],
              ['Confirmação automática', 'Lembrete na véspera com confirmação em um toque — e remarcação sem telefonema.'],
              ['Reagendamento e lista de espera', 'Cancelou, a vaga é oferecida a quem espera. Horário vazio vira consulta.'],
              ['Retenção e retorno', 'Retorno programado pela clínica com lembrete automático na data certa.'],
              ['Financeiro e BI', 'Pagamentos, faltas, ocupação e receita por profissional em um painel só.'],
            ].map(([titulo, descricao]) => (
              <article
                key={titulo}
                className="rounded-2xl border p-6"
                style={{ borderColor: 'rgba(34,211,238,.45)', background: 'rgba(6,182,212,.08)' }}
              >
                <h4 className="font-extrabold text-text-primary">{titulo}</h4>
                <p className="mt-2 text-sm leading-6 text-text-secondary">{descricao}</p>
                <p
                  className="mt-4 inline-block rounded-full px-3 py-1 text-[11px] font-bold"
                  style={{ background: 'rgba(34,197,94,.12)', color: '#86efac' }}
                >
                  Na demo única
                </p>
              </article>
            ))}
          </div>

          <h3 className="mt-14 text-2xl font-extrabold tracking-tight">
            Demonstração única — do agendamento ao retorno
          </h3>
          <p className="mt-3 mb-8 max-w-3xl text-sm leading-6 text-text-secondary">
            Uma animação só: a paciente agenda fora do horário, confirma na véspera, uma vaga
            cancelada é reaproveitada pela lista de espera e o retorno já fica programado.
          </p>
          <DemoErrorBoundary><ClinicasDemo /></DemoErrorBoundary>
        </section>
      )}

      {mercado === 'motos' && (
        <section className="pb-4" aria-label="Solução para motos e veículos">
          <DemoErrorBoundary><MotoCaseDemo /></DemoErrorBoundary>
          <div className="mx-auto max-w-3xl px-5 pb-16 text-center">
            <p className="text-base leading-8 text-text-secondary">
              Sua loja vende no cartão, sem financiamento? Veja a demonstração da simulação em 21x
              por bandeira, com o lembrete do dia seguinte carregando a parcela.
            </p>
            <a
              href="/portfolio/demo/simulacao-cartao/"
              className="mt-4 inline-block rounded-lg border border-border px-5 py-3 font-semibold text-text-primary transition hover:border-accent"
            >
              Ver a demonstração da simulação no cartão
            </a>
          </div>
        </section>
      )}

      {mercado === 'outros' && (
        <section className="mx-auto max-w-6xl px-5 pb-20" aria-label="Outras áreas de atuação">
          <p className="section-tag">Outras áreas</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            O mesmo método, aplicado ao seu mercado
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-text-secondary">
            Nem toda área precisa de uma demonstração pronta: a solução certa nasce do seu
            processo. Abaixo, um resumo breve do que pode ser construído em cada mercado — o
            diagnóstico gratuito identifica o gargalo da sua empresa e desenha a solução sob
            medida.
          </p>

          <div
            className="mt-8 rounded-3xl border px-6 py-2 md:px-8"
            style={{ borderColor: 'rgba(96,165,250,.20)', background: 'rgba(15,23,42,.55)' }}
          >
            {OUTRAS_AREAS.map((item, index) => (
              <article
                key={item.area}
                className={`grid gap-1 py-5 md:grid-cols-[220px_1fr] md:gap-6 ${index > 0 ? 'border-t' : ''}`}
                style={index > 0 ? { borderColor: 'rgba(148,163,184,.12)' } : undefined}
              >
                <div>
                  <h3 className="font-extrabold text-text-primary">{item.area}</h3>
                  <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[.1em]" style={{ color: '#67e8f9' }}>
                    {item.solucao}
                  </p>
                </div>
                <p className="text-sm leading-6 text-text-secondary">{item.descricao}</p>
              </article>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-6 text-text-secondary">
            Não viu o seu mercado aqui? O método é o mesmo: identificar onde o atendimento pode
            melhorar, automatizar esse ponto e medir o resultado. É isso que o diagnóstico gratuito faz,
            sem custo e sem compromisso.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-full px-6 py-3.5 text-sm font-black text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            style={{ background: 'linear-gradient(135deg,#3b82f6,#06b6d4)' }}
          >
            Solicitar diagnóstico gratuito
          </a>
        </section>
      )}
    </main>
  )
}
