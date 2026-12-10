import { useEffect, useState, type MouseEvent } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { siteContent } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { Button } from './Button'

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe seu nome com pelo menos 2 caracteres.'),
  email: z
    .string()
    .trim()
    .min(1, 'Informe seu email.')
    .email('Informe um email válido.'),
  company: z.string().trim().optional(),
  message: z
    .string()
    .trim()
    .min(20, 'Conte um pouco mais: use pelo menos 20 caracteres.'),
})

type ContactFormData = z.infer<typeof contactSchema>

interface ToastState {
  type: 'success' | 'error'
  message: string
}

function formatWhatsAppMessage(data: ContactFormData) {
  const company = data.company || 'Não informado'
  return `Olá, me chamo ${data.name} (${data.email}). Empresa: ${company}. Mensagem: ${data.message}`
}

function formatEmailBody(data: ContactFormData) {
  const company = data.company || 'Não informado'
  return `Nome: ${data.name}\nEmail: ${data.email}\nEmpresa: ${company}\n\nMensagem:\n${data.message}`
}

export function Contact() {
  const [titleRef, isTitleVisible] = useReveal<HTMLHeadingElement>()
  const [subtitleRef, isSubtitleVisible] = useReveal<HTMLParagraphElement>()
  const [formRef, isFormVisible] = useReveal<HTMLFormElement>()
  const [toast, setToast] = useState<ToastState | null>(null)
  const { contato } = siteContent

  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  })

  useEffect(() => {
    if (!toast) return

    const timeoutId = window.setTimeout(() => setToast(null), 4000)
    return () => window.clearTimeout(timeoutId)
  }, [toast])

  const showErrorToast = () => {
    setToast({
      type: 'error',
      message: 'Revise os campos destacados e tente novamente.',
    })
  }

  const onSubmit = (data: ContactFormData) => {
    const message = encodeURIComponent(formatWhatsAppMessage(data))
    const url = `https://wa.me/${contato.whatsappNumber}?text=${message}`

    window.open(url, '_blank', 'noopener,noreferrer')
    setToast({
      type: 'success',
      message: 'Mensagem preparada. O WhatsApp foi aberto em outra aba.',
    })
    reset()
  }

  const openEmail = async (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const isValid = await trigger(['name', 'email', 'message'])

    if (!isValid) {
      showErrorToast()
      return
    }

    const data = getValues()
    const subject = encodeURIComponent('Contato Portfolio')
    const body = encodeURIComponent(formatEmailBody(data))
    setToast({
      type: 'success',
      message: 'Seu cliente de email será aberto com a mensagem preenchida.',
    })
    window.location.href = `mailto:${contato.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contato" className="section-cta py-20 border-t border-border bg-bg-base" aria-labelledby="contact-title">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2
          id="contact-title"
          ref={titleRef}
          data-delay="0"
          className={`cta-title reveal ${isTitleVisible ? 'visible' : ''}`}
        >
          Vamos conversar?
        </h2>
        <p
          ref={subtitleRef}
          data-delay="100"
          className={`cta-subtitle reveal ${isSubtitleVisible ? 'visible' : ''}`}
        >
          Me conta o problema. Se eu puder resolver, a gente faz juntos.
        </p>

        <form
          ref={formRef}
          data-delay="200"
          className={`cta-form reveal ${isFormVisible ? 'visible' : ''}`}
          onSubmit={handleSubmit(onSubmit, showErrorToast)}
          noValidate
        >
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="contact-name">Nome</label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Seu nome"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                {...register('name')}
              />
              {errors.name && (
                <span id="contact-name-error" className="form-error" role="alert">
                  {errors.name.message}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="seu@email.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                {...register('email')}
              />
              {errors.email && (
                <span id="contact-email-error" className="form-error" role="alert">
                  {errors.email.message}
                </span>
              )}
            </div>
          </div>

          <div className="form-group-full">
            <label htmlFor="contact-company">Empresa (opcional)</label>
            <input
              id="contact-company"
              type="text"
              placeholder="Nome da empresa"
              {...register('company')}
            />
          </div>

          <div className="form-group-full">
            <label htmlFor="contact-message">Mensagem</label>
            <textarea
              id="contact-message"
              rows={5}
              required
              placeholder="Me conta o problema..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              {...register('message')}
            />
            {errors.message && (
              <span id="contact-message-error" className="form-error" role="alert">
                {errors.message.message}
              </span>
            )}
          </div>

          <Button type="submit" variant="primary" fullWidth magnetic disabled={isSubmitting}>
            {isSubmitting ? 'Preparando mensagem...' : 'Enviar via WhatsApp'}
          </Button>
          <p className="form-note">
            Ou{' '}
            <a href={`mailto:${contato.email}`} onClick={openEmail}>
              envie por email
            </a>
          </p>
        </form>
      </div>

      {toast && (
        <div
          className={`contact-toast contact-toast-${toast.type}`}
          role={toast.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          <span aria-hidden="true">{toast.type === 'success' ? '✓' : '!'}</span>
          {toast.message}
          <button type="button" onClick={() => setToast(null)} aria-label="Fechar aviso">
            ×
          </button>
        </div>
      )}
    </section>
  )
}
