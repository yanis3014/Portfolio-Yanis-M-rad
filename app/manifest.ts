import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yanis M'Rad | Portfolio Développeur",
    short_name: "Yanis M'Rad",
    description: "Sites et logiciels pour tous les métiers, par Yanis M'rad.",
    start_url: '/',
    display: 'standalone',
    background_color: '#eef1f8',
    theme_color: '#1f2fe0',
    icons: [{ src: '/icon.png', sizes: 'any', type: 'image/png' }],
  }
}
