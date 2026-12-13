import { useState } from 'react'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'

interface Comparativo {
  id: string
  rotulo: string
  titulo: string
  convencional: string
  proposta: string
}

const comparativos: Comparativo[] = [
  {
    id: 'plataformas',
    rotulo: 'Plataformas prontas',
    titulo: 'A ferramenta, sem a operação',
    convencional:
      'Plataformas prontas disponibilizam a ferramenta, mas a configuração dos fluxos, a atualização do catálogo e a integração com a tabela de preços permanecem sob responsabilidade da empresa. Em caso de problema, o suporte é feito por chamados, à distância.',
    proposta:
      'O sistema é entregue em funcionamento, configurado com a sua tabela, as suas regras e a sua equipe treinada. O acompanhamento é contínuo, com monitoramento e relatório mensal de resultados.',
  },
  {
    id: 'divulgacao',
    rotulo: 'Divulgação sem atendimento',
    titulo: 'O anúncio atrai; o atendimento converte',
    convencional:
      'Campanhas de divulgação geram contatos, mas, sem um atendimento ágil, parte desses clientes se perde antes da conversa com o vendedor — e raramente esse número é medido.',
    proposta:
      'Cada contato recebe resposta em segundos, com preço, simulação e agendamento na mesma conversa, e um resumo organizado para o vendedor. O relatório mensal mostra quantos contatos avançaram em cada etapa.',
  },
  {
    id: 'padronizados',
    rotulo: 'Sistemas padronizados',
    titulo: 'Desenvolvidos para o país inteiro',
    convencional:
      'Sistemas padronizados atendem bem operações genéricas, mas não contemplam particularidades locais — como a sazonalidade de Saquarema — nem o processo comercial de cada empresa. Nesse modelo, a empresa se adapta ao sistema.',
    proposta:
      'O sistema é desenvolvido para a sua operação: suas regras, seus horários e seu processo de venda. A tecnologia se adapta à empresa, e não o contrário.',
  },
  {
    id: 'avulsos',
    rotulo: 'Serviços avulsos',
    titulo: 'Entrega sem acompanhamento',
    convencional:
      'Serviços pontuais de automação costumam terminar na entrega. Mudanças nas regras da Meta ou na tabela de preços podem interromper o atendimento até que alguém perceba.',
    proposta:
      'O trabalho é formalizado em contrato, com suporte em horário comercial e monitoramento contínuo. Você conta com um responsável conhecido, aqui em Saquarema, para qualquer ajuste.',
  },
  {
    id: 'manual',
    rotulo: 'Atendimento manual',
    titulo: 'O limite do atendimento tradicional',
    convencional:
      'No atendimento manual, a velocidade da resposta depende da disponibilidade da equipe. Fora do horário comercial e nos momentos de maior movimento, parte dos contatos aguarda — e alguns não retornam.',
    proposta:
      'O diagnóstico gratuito mede, com os dados da sua empresa, o tempo médio de resposta e quantos contatos ficam sem retorno. A partir daí, decidimos juntos se faz sentido automatizar — sem compromisso.',
  },
]

export function PorQueEu() {
  const [headerRef, isHeaderVisible] = useReveal<HTMLDivElement>()
  const [panelRef, isPanelVisible] = useReveal<HTMLDivElement>()
  const [ativo, setAtivo] = useState(0)
  const item = comparativos[ativo] ?? comparativos[0]!

  const whatsappHref = `https://wa.me/${siteContent.contato.whatsappNumber}?text=${encodeURIComponent(
    'Oi Gabriel, quero o diagnóstico gratuito para minha empresa.',
  )}`

  return (
    <section id="porque-eu" className="py-20" style={{ background: '#070d1d' }}>
      <div className="max-w-7xl mx-auto px-6">
        <header
          ref={headerRef}
          className={`text-center mb-12 reveal ${isHeaderVisible ? 'visible' : ''}`}
        >
          <span className="section-tag">Por que comigo</span>
          <h2 className="section-title">
            Tecnologia há muitas.{' '}
            <span className="gradient-text">
              Responsabilidade pelo resultado, nem sempre.
            </span>
          </h2>
          <p className="section-subtitle mx-auto">
            Sou de Saquarema e atendo pessoalmente as empresas da região. Antes
            de propor qualquer solução, estudo o atendimento da sua empresa como
            cliente e apresento, com dados, onde estão as oportunidades de
            melhoria. Depois, construo o sistema com as suas informações e
            acompanho os resultados mês a mês.
          </p>
        </header>

        <div ref={panelRef} className={`reveal ${isPanelVisible ? 'visible' : ''}`}>
          <div
            className="flex flex-wrap justify-center gap-2 mb-8"
            role="tablist"
            aria-label="Comparar alternativas"
          >
            {comparativos.map((comparativo, index) => {
              const selecionado = index === ativo
              return (
                <button
                  key={comparativo.id}
                  type="button"
                  role="tab"
                  aria-selected={selecionado}
                  onClick={() => setAtivo(index)}
                  className="rounded-full border px-4 py-2.5 text-[13px] font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  style={{
                    borderColor: selecionado
                      ? 'rgba(34,211,238,.6)'
                      : 'rgba(148,163,184,.18)',
                    background: selecionado
                      ? 'linear-gradient(145deg, rgba(59,130,246,.25), rgba(6,182,212,.12))'
                      : 'rgba(15,23,42,.55)',
                    color: selecionado ? '#e0f2fe' : '#94a3b8',
                  }}
                >
                  {comparativo.rotulo}
                </button>
              )
            })}
          </div>

          <div
            className="rounded-3xl border p-6 sm:p-8"
            style={{
              borderColor: 'rgba(148,163,184,.16)',
              background:
                'linear-gradient(160deg, rgba(15,23,42,.85), rgba(3,7,18,.9))',
            }}
          >
            <h3 className="text-xl sm:text-2xl font-extrabold text-text-primary mb-6 text-center">
              {item.titulo}
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              <div
                className="rounded-2xl border p-5 min-h-[168px]"
                style={{
                  borderColor: 'rgba(148,163,184,.18)',
                  background: 'rgba(148,163,184,.04)',
                }}
              >
                <p
                  className="font-mono text-[11px] uppercase tracking-[.18em] mb-3"
                  style={{ color: '#94a3b8' }}
                >
                  No modelo convencional
                </p>
                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {item.convencional}
                </p>
              </div>

              <div
                className="rounded-2xl border p-5 min-h-[168px]"
                style={{
                  borderColor: 'rgba(34,211,238,.35)',
                  background:
                    'linear-gradient(150deg, rgba(59,130,246,.14), rgba(6,182,212,.07))',
                }}
              >
                <p
                  className="font-mono text-[11px] uppercase tracking-[.18em] mb-3"
                  style={{ color: '#22d3ee' }}
                >
                  ✓ Na minha proposta
                </p>
                <p className="text-[15px] leading-relaxed text-text-primary">
                  {item.proposta}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center max-w-3xl mx-auto">
            <p className="text-lg sm:text-xl leading-relaxed text-text-secondary">
              Não represento uma grande estrutura, e considero isso uma
              vantagem: cada cliente é atendido diretamente por mim, do
              diagnóstico ao acompanhamento mensal.{' '}
              <span className="text-text-primary font-semibold">
                Meu compromisso é com resultados mensuráveis. Se algo não
                funcionar como esperado, ajusto até funcionar — porque a
                responsabilidade pelo trabalho é minha, e a minha reputação em
                Saquarema depende disso.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild magnetic>
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  Solicitar diagnóstico gratuito
                </a>
              </Button>
              <Button asChild variant="outline" magnetic>
                <a href="#processo">Ver como funciona</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
