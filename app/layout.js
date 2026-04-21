import './globals.css'

export const metadata = {
  title: 'Fatehpur Sadhori Weekend Cottages — Himachal Pradesh',
  description:
    'Exclusive weekend cottages nestled in the hills of Fatehpur Sadhori, Himachal Pradesh. 6 private plots, 2-bedroom cottages, club house, heated pool. Starting ₹2.40 Crore.',
  keywords: 'Himachal Pradesh cottages, weekend home Himachal, Fatehpur Sadhori property, hill station villa, buy cottage Himachal',
  openGraph: {
    title: 'Fatehpur Sadhori Weekend Cottages — Himachal Pradesh',
    description: 'Exclusive weekend cottages in the hills of Himachal Pradesh. Starting ₹2.40 Crore.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
