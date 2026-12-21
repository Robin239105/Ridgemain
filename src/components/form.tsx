'use client'
import { useEffect, useRef, useState, useTransition, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import type { FormState } from '@/app/actions'
import { Dropdown } from './Dropdown'

/** Runs a server action from a form, keeps what was typed, and moves focus to the first problem. */
export function useForm<T>(action: (form: FormData) => Promise<FormState<T>>, onDone?: (result: { ok: true } & T) => void) {
  const [pending, start] = useTransition()
  const [state, setState] = useState<FormState<T> | null>(null)
  const ref = useRef<HTMLFormElement>(null)
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    start(async () => {
      let result: FormState<T>
      try { result = await action(data) } catch { result = { ok: false, message: 'We couldn’t reach the server. Check your connection and try again.', errors: {} } }
      setState(result)
      if (result.ok) onDone?.(result)
    })
  }
  useEffect(() => {
    if (!state || state.ok) return
    const find = (selector: string) => ref.current?.querySelector<HTMLElement>(selector)
    ;(find('[aria-invalid="true"], [data-invalid="true"] input') ?? find('[role="alert"]'))?.focus()
  }, [state])
  const errors: Record<string, string> = state && !state.ok ? state.errors : {}
  return { ref, onSubmit, pending, state, errors }
}

type FieldProps = { name: string; label: string; error?: string; hint?: string; optional?: boolean; children?: ReactNode; className?: string }
  & Omit<React.ComponentProps<'input'>, 'children'>

export function Field({ name, label, error, hint, optional, className = '', ...input }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block font-semibold">{label}{optional && <span className="font-normal text-muted"> (optional)</span>}</label>
      <input id={name} name={name} className="field" required={!optional} aria-invalid={Boolean(error)} aria-describedby={error || hint ? `${name}-note` : undefined} {...input} />
      <Note id={`${name}-note`} error={error} hint={hint} />
    </div>
  )
}
export function TextArea({ name, label, error, hint, optional, className = '', maxLength = 1500 }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block font-semibold">{label}{optional && <span className="font-normal text-muted"> (optional)</span>}</label>
      <textarea id={name} name={name} rows={4} maxLength={maxLength} className="field" required={!optional} aria-invalid={Boolean(error)} aria-describedby={error || hint ? `${name}-note` : undefined} />
      <Note id={`${name}-note`} error={error} hint={hint} />
    </div>
  )
}
export function Select({ name, label, error, className = '', ...dropdown }: { name: string; label: string; error?: string; className?: string } & Pick<ComponentProps<typeof Dropdown>, 'options' | 'value' | 'onValueChange' | 'placeholder'>) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block font-semibold">{label}</label>
      <Dropdown id={name} name={name} invalid={Boolean(error)} describedBy={error ? `${name}-note` : undefined} {...dropdown} />
      <Note id={`${name}-note`} error={error} />
    </div>
  )
}
export function Note({ id, error, hint }: { id: string; error?: string; hint?: string }) {
  if (!error && !hint) return null
  return <p id={id} className={`mt-1.5 text-[0.95rem] ${error ? 'font-semibold text-alarm' : 'text-muted'}`}>{error ?? hint}</p>
}
export function Group({ legend, error, name, children, className = '' }: { legend: ReactNode; error?: string; name: string; children: ReactNode; className?: string }) {
  return (
    <fieldset data-invalid={Boolean(error)} aria-describedby={error ? `${name}-note` : undefined} className={className}>
      <legend className="mb-3 text-xl font-bold tracking-tight">{legend}</legend>
      {children}
      <Note id={`${name}-note`} error={error} />
    </fieldset>
  )
}
export function FormMessage({ state }: { state: FormState<unknown> | null }) {
  return <div role="alert" tabIndex={-1} className={state && !state.ok ? 'rounded-[10px] bg-[#fdecea] px-4 py-3 font-semibold text-alarm-deep' : ''}>{state && !state.ok ? state.message : null}</div>
}
/** Bots fill this in. People never see it. */
export const Trap = () => (
  <div aria-hidden className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
)
export function ContactFields({ errors }: { errors: Record<string, string> }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <Field name="name" label="Name" autoComplete="name" error={errors.name} className="sm:col-span-2" />
      <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <Field name="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone} />
    </div>
  )
}
export const PrivacyNote = () => (
  <p className="text-[0.95rem] text-muted">We use these details to deal with your request. <a className="link" href="/legal/privacy">Privacy policy</a></p>
)
