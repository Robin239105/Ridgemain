'use client'
import { Eye, EyeOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/** Adds a show/hide button to Payload's own password field on the login page. */
export function ShowPassword() {
  const [input, setInput] = useState<HTMLInputElement | null>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => setInput(document.querySelector<HTMLInputElement>('#field-password')), [])
  useEffect(() => {
    if (!input) return
    const type = shown ? 'text' : 'password'
    const apply = () => { if (input.type !== type) input.type = type }
    apply()
    // The form sets the type back whenever it redraws the field, for example on each key press.
    const observer = new MutationObserver(apply)
    observer.observe(input, { attributeFilter: ['type'] })
    return () => observer.disconnect()
  }, [input, shown])

  if (!input?.parentElement) return null
  const Icon = shown ? EyeOff : Eye
  return createPortal(
    <button type="button" className="rm-show-password" aria-label={shown ? 'Hide password' : 'Show password'} onClick={() => setShown(!shown)}><Icon size={20} aria-hidden /></button>,
    input.parentElement,
  )
}
