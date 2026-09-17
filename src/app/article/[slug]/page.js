'use client'

import { use, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { FiArrowLeft, FiFileText } from 'react-icons/fi'
import Sidebar from '@/components/Sidebar'
import MarkdownRenderer from '@/components/MarkdownRenderer'

export default function ArticlePage({ params }) {
  const router = useRouter()
  const { slug } = use(params)
  const filename = slug.includes('%') ? decodeURIComponent(slug) : slug

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/knowledge/' + encodeURIComponent(filename))
      .then((res) => {
        if (!res.ok) throw new Error('not found')
        return res.text()
      })
      .then((raw) => {
        if (!active) return
        const text = raw.replace(/\r\n/g, '\n')
        const m = text.match(/^#\s+(.+)$/m)
        setTitle(m ? m[1].trim() : filename.replace(/\.md$/i, '').replace(/_/g, ' '))
        // 去掉首行标题，再去掉「来源」引用行（及其后的空引用行）
        const body = text
          .replace(/^#\s+[^\n]*\n?/, '')
          .replace(/^\s*>\s*来源[：:][^\n]*\n(?:\s*>\s*\n)?/m, '')
        setContent(body)
        setLoading(false)
      })
      .catch(() => {
        if (active) {
          setError(true)
          setLoading(false)
        }
      })
    return () => {
      active = false
    }
  }, [filename])

  return (
    <div className="flex min-h-screen">
      <Sidebar activePage="knowledge" onNavigate={(key) => router.push('/?page=' + key)} />

      <main className="ml-72 flex-1 px-12 py-10 max-w-[1100px] min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button
            onClick={() => router.push('/?page=knowledge')}
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#888] hover:text-[#ff6b9d] transition-colors"
          >
            <FiArrowLeft />
            返回文章列表
          </button>

          {loading ? (
            <div className="py-24 text-center text-[#666]">加载中...</div>
          ) : error ? (
            <div className="py-24 text-center text-[#666]">
              <p className="text-lg mb-2">文章加载失败</p>
              <p className="text-sm">请返回文章列表重试</p>
            </div>
          ) : (
            <article className="max-w-[760px]">
              <header className="mb-10">
                <p className="text-xs uppercase tracking-[0.3em] text-[#ff6b9d] mb-4">Article</p>
                <h1 className="text-3xl md:text-4xl font-black leading-tight bg-gradient-to-r from-[#c2477c] to-[#e0557f] bg-clip-text text-transparent">
                  {title}
                </h1>
                <div className="mt-4 flex items-center gap-2 text-xs text-[#666]">
                  <FiFileText className="text-[#ff6b9d]/60" />
                  <span>AI 产品学习笔记</span>
                </div>
              </header>

              <MarkdownRenderer content={content} />
            </article>
          )}
        </motion.div>
      </main>
    </div>
  )
}
