'use client'
import { Star } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { cancelVisit, sendMessage, submitReview } from '@/app/actions'
import type { ServiceOption } from '@/lib/data'
import { areaOptions, useArea } from './Area'
import { Field, FormMessage, Group, PrivacyNote, Select, TextArea, Trap, useForm } from './form'

export function ContactForm() {
  const form = useForm(sendMessage)
  if (form.state?.ok) return <div role="status"><h2 className="h-section">Message received</h2><p className="lead mt-3">We’ll reply by email. If it’s urgent, please call.</p></div>
  const e = form.errors
  return (
    <form ref={form.ref} onSubmit={form.onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Trap />
      <Field name="name" label="Name" autoComplete="name" error={e.name} className="sm:col-span-2" />
      <Field name="email" label="Email" type="email" autoComplete="email" error={e.email} />
      <Field name="phone" label="Phone" type="tel" autoComplete="tel" optional error={e.phone} />
      <Select name="topic" label="What’s it about?" placeholder="Choose a topic" error={e.topic} className="sm:col-span-2"
        options={['A question about a service', 'A care plan', 'An existing booking', 'An invoice', 'Something went wrong', 'Something else'].map((t) => ({ value: t, label: t }))} />
      <TextArea name="message" label="Message" maxLength={3000} error={e.message} className="sm:col-span-2" />
      <div className="grid gap-5 sm:col-span-2"><FormMessage state={form.state} />
        <button className="btn btn-main justify-self-start" disabled={form.pending}>{form.pending ? 'Sending…' : 'Send message'}</button><PrivacyNote /></div>
    </form>
  )
}

export function ReviewForm({ services }: { services: Pick<ServiceOption, 'id' | 'title'>[] }) {
  const { areas } = useArea()
  const [rating, setRating] = useState(0)
  const form = useForm(submitReview)
  if (form.state?.ok) return <div role="status"><h2 className="h-section">Thank you</h2><p className="lead mt-3">We read every review before it goes on the site.</p></div>
  const e = form.errors
  return (
    <form ref={form.ref} onSubmit={form.onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Trap />
      <Group legend="Your rating" name="rating" error={e.rating} className="sm:col-span-2">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="rounded-md p-1.5 has-focus-visible:outline-3 has-focus-visible:outline-ochre">
              <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="sr-only" />
              <Star aria-hidden className={`size-8 ${n <= rating ? 'fill-ochre text-ochre' : 'text-muted'}`} /><span className="sr-only">{n} out of 5</span>
            </label>
          ))}
        </div>
      </Group>
      <Select name="service" label="Service" placeholder="Choose a service" error={e.service} options={services.map((s) => ({ value: String(s.id), label: s.title }))} />
      <Select name="area" label="City" placeholder="Choose your city" error={e.area} options={areaOptions(areas)} />
      <TextArea name="text" label="How did it go?" error={e.text} className="sm:col-span-2" />
      <Field name="name" label="Name to show" autoComplete="given-name" error={e.name} className="sm:col-span-2" />
      <div className="grid gap-5 sm:col-span-2"><FormMessage state={form.state} />
        <button className="btn btn-main justify-self-start" disabled={form.pending}>{form.pending ? 'Sending…' : 'Send review'}</button></div>
    </form>
  )
}

export function CancelVisit({ token }: { token: string }) {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const form = useForm(cancelVisit, () => { dialog.current?.close(); router.refresh() })
  return (
    <>
      <button type="button" className="btn btn-line" onClick={() => dialog.current?.showModal()}>Cancel this visit</button>
      <dialog ref={dialog} aria-labelledby="cancel-title" className="m-auto max-w-md rounded-2xl p-7 text-ink backdrop:bg-ink/60">
        <form ref={form.ref} onSubmit={form.onSubmit} className="grid gap-5">
          <h2 id="cancel-title" className="text-2xl">Cancel this visit?</h2>
          <p>Your arrival time goes back in the diary for someone else. It’s free to cancel.</p>
          <input type="hidden" name="token" value={token} />
          <FormMessage state={form.state} />
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-alarm" disabled={form.pending}>{form.pending ? 'Cancelling…' : 'Cancel visit'}</button>
            <button type="button" className="btn btn-line" onClick={() => dialog.current?.close()}>Keep it</button>
          </div>
        </form>
      </dialog>
    </>
  )
}
