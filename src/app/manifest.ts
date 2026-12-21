import type { MetadataRoute } from 'next'
export default function manifest(): MetadataRoute.Manifest {
  return { name: 'Ridgemain', short_name: 'Ridgemain', start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#0b5b3e',
    icons: [{ src: '/brand/mark.svg', type: 'image/svg+xml', sizes: 'any' }, { src: '/brand/mark-512.png', type: 'image/png', sizes: '512x512' }] }
}
