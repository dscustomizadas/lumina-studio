import { useRef, useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import Button from '../../../../components/ui/Button'
import Card from '../../../../components/ui/Card'
import Container from '../../../../components/ui/Container'

type ContactField = 'name' | 'email' | 'subject' | 'message'

type ContactFormValues = Record<ContactField, string>
type ContactFormErrors = Partial<Record<ContactField, string>>

const emptyFormValues: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function getFieldError(field: ContactField, value: string) {
  const normalizedValue = value.trim()

  if (field === 'name' && !normalizedValue) {
    return 'Informe seu nome.'
  }

  if (field === 'email') {
    if (!normalizedValue) return 'Informe seu e-mail.'
    if (!emailPattern.test(normalizedValue)) {
      return 'Digite um e-mail válido.'
    }
  }

  if (field === 'message' && !normalizedValue) {
    return 'Escreva uma mensagem.'
  }

  return undefined
}

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}

  for (const field of ['name', 'email', 'message'] as const) {
    const error = getFieldError(field, values[field])
    if (error) errors[field] = error
  }

  return errors
}

function Contact() {
  const [values, setValues] = useState<ContactFormValues>(emptyFormValues)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [isConfirmed, setIsConfirmed] = useState(false)
  const nameInputRef = useRef<HTMLInputElement>(null)
  const emailInputRef = useRef<HTMLInputElement>(null)
  const messageInputRef = useRef<HTMLTextAreaElement>(null)

  function updateField(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current

      const nextErrors = { ...current }
      const error = getFieldError(field, value)

      if (error) {
        nextErrors[field] = error
      } else {
        delete nextErrors[field]
      }

      return nextErrors
    })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameInputRef.current?.focus()
      else if (nextErrors.email) emailInputRef.current?.focus()
      else if (nextErrors.message) messageInputRef.current?.focus()
      return
    }

    setValues({ ...emptyFormValues })
    setIsConfirmed(true)
  }

  function handleStartOver() {
    setValues({ ...emptyFormValues })
    setErrors({})
    setIsConfirmed(false)
    requestAnimationFrame(() => nameInputRef.current?.focus())
  }

  const inputClassName = (field: ContactField) =>
    `mt-2 min-h-12 w-full rounded-lg border bg-[#F5F1E9] px-4 py-3 text-base text-[#191919] placeholder:text-[#191919]/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B55D9] motion-reduce:transition-none ${
      errors[field] ? 'border-[#191919]' : 'border-[#191919]/30'
    }`

  return (
    <section
      id="contato"
      aria-labelledby="contact-heading"
      className="bg-[#F5F1E9] py-20 font-sans text-[#191919] sm:py-28 lg:py-32"
    >
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-semibold tracking-[0.14em] text-[#4B55D9]">
            CONTATO
          </p>
          <h2
            id="contact-heading"
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-[#191919] sm:text-5xl lg:text-6xl"
          >
            Sua próxima ideia começa com uma conversa.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#191919]">
            Conte um pouco sobre o que você está imaginando. Vamos explorar
            possibilidades e encontrar um caminho criativo para tirar a ideia
            do papel.
          </p>
        </div>

        <Card className="!bg-[#191919] !text-[#F5F1E9]">
          {isConfirmed ? (
            <div className="space-y-6">
              <p
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 text-lg font-semibold leading-relaxed text-[#F5F1E9]"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-[#D7E879]"
                />
                <span>
                  Mensagem validada. Este formulário é uma demonstração e não
                  envia dados.
                </span>
              </p>
              <Button
                type="button"
                onClick={handleStartOver}
                className="min-h-12 focus-visible:!outline-[#F5F1E9]"
              >
                Limpar e preencher novamente
              </Button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit} className="space-y-5">
              <p className="text-sm text-[#F5F1E9]">
                Campos marcados com * são obrigatórios.
              </p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-medium text-[#F5F1E9]"
                  >
                    Nome <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputClassName('name')}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-2 flex items-start gap-2 text-sm font-semibold text-[#FF5B4D]"
                    >
                      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-medium text-[#F5F1E9]"
                  >
                    E-mail <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={values.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={inputClassName('email')}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-2 flex items-start gap-2 text-sm font-semibold text-[#FF5B4D]"
                    >
                      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-subject"
                    className="font-medium text-[#F5F1E9]"
                  >
                    Assunto <span className="font-normal">(opcional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(event) => updateField('subject', event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className={inputClassName('subject')}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-2 flex items-start gap-2 text-sm font-semibold text-[#FF5B4D]"
                    >
                      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="font-medium text-[#F5F1E9]"
                  >
                    Mensagem <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    ref={messageInputRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(event) =>
                      updateField('message', event.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`${inputClassName('message')} resize-y`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-2 flex items-start gap-2 text-sm font-semibold text-[#FF5B4D]"
                    >
                      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>
              </div>

              <Button type="submit" className="min-h-12">
                Validar mensagem
              </Button>
            </form>
          )}
        </Card>
      </Container>
    </section>
  )
}

export default Contact
