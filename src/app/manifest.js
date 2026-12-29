export default function manifest() {
  return {
    name: 'Toloba, les langues du Congo',
    short_name: 'Toloba',
    description: 'Apprendre le lingala, le kiswahili, le kikongo ya leta et le tshiluba, même sans connexion.',
    start_url: '/moi',
    scope: '/',
    display: 'standalone',
    background_color: '#FAF5EC',
    theme_color: '#0C2A3A',
    lang: 'fr',
    icons: [
      { src: '/icones/icone-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icones/icone-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icones/icone-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
