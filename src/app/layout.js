import './globals.css'

export const metadata = {
  title: '刘佳楠 | AI Product Manager',
  description: 'Personal portfolio of 刘佳楠 — AI Product Manager',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="bg-[#0d0d0d] text-[#f5f5f5] antialiased">
        {children}
      </body>
    </html>
  )
}
