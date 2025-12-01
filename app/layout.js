export const metadata = {
  title: 'SGN Fast Track Immigration Services Guide',
  description: 'Comprehensive guide to fast-track immigration services at Tan Son Nhat Airport (SGN)',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
