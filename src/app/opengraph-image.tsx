import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Ridgemain: plumbing, heating, cooling and roofing'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const [font, mark] = await Promise.all([
    readFile(path.join(process.cwd(), 'src/assets/archivo-800.ttf')),
    readFile(path.join(process.cwd(), 'public/brand/mark-512.png'), 'base64'),
  ])
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#0b5b3e', color: '#fff', fontFamily: 'Archivo' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22, fontSize: 52, letterSpacing: -2 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${mark}`} width={84} height={84} alt="" style={{ borderRadius: 18, border: '3px solid rgba(255,255,255,.5)' }} />Ridgemain
      </div>
      <div style={{ display: 'flex', fontSize: 86, lineHeight: 1, letterSpacing: -4, maxWidth: 1000 }}>From the roof ridge to the water main</div>
      <div style={{ display: 'flex', fontSize: 34, color: '#bfe3f2' }}>Plumbing, heating, cooling and roofing</div>
    </div>,
    { ...size, fonts: [{ name: 'Archivo', data: font, weight: 800 }] },
  )
}
