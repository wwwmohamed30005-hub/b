export const metadata = {
  title: 'B2B Dashboard',
  description: 'AI Styled B2B Dashboard',
}

import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}