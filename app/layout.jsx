import './globals.css'

export const metadata = {
  title: 'Avora Ventures | From Idea to Impact',
  description: 'A family-office-style incubator building high-performance AI ventures.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}