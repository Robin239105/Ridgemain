import 'server-only'
import { cms, getSettings } from './data'

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/** Sends an email. The record is already saved by now, so a mail failure is logged and never shown as a failed form. */
export async function notify(to: string | 'office', subject: string, lines: string[]) {
  const payload = await cms()
  try {
    const address = to === 'office' ? (await getSettings()).notifyEmail : to
    if (!address) return
    await payload.sendEmail({ to: address, subject, text: lines.join('\n\n'), html: lines.map((l) => `<p>${escape(l)}</p>`).join('') })
  } catch (err) {
    payload.logger.error({ err, msg: `Could not send "${subject}"` })
  }
}
