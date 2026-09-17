import './globals.css'

export const metadata = {
  title: '刘佳楠 | AI 实践者',
  description: '刘佳楠的个人作品集 — AI 实践者 · Building things with AI',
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
