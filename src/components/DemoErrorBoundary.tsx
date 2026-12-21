import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  falhou: boolean
}

export class DemoErrorBoundary extends Component<Props, State> {
  state: State = { falhou: false }

  static getDerivedStateFromError(): State {
    return { falhou: true }
  }

  componentDidCatch(error: Error) {
    console.error('Erro na demonstração:', error)
  }

  render() {
    if (this.state.falhou) {
      return (
        <div
          className="rounded-3xl border p-6 text-center"
          style={{ borderColor: 'rgba(251,191,36,.45)', background: 'rgba(251,191,36,.07)' }}
        >
          <p className="font-extrabold text-text-primary">
            A demonstração não carregou neste aparelho.
          </p>
          <p className="mt-2 text-sm leading-6 text-text-secondary">
            Recarregue a página para tentar de novo. Se continuar, me chame no WhatsApp que eu
            mostro a solução ao vivo.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ falhou: false })}
            className="mt-4 rounded-full px-4 py-2.5 text-[13px] font-black text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            style={{ background: 'linear-gradient(135deg,#3b82f6,#06b6d4)' }}
          >
            Tentar de novo
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
