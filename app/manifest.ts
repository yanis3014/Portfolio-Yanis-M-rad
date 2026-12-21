import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yanis M'Rad | Portfolio Développeur",
    short_name: "Yanis M'Rad",
    description: "Développeur web et logiciel à Nice.",
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#dcc7a0',
    icons: [{ src: '/icon.png', sizes: 'any', type: 'image/png' }],
  }
}
