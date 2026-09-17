'use client'

import { use, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { FiArrowLeft, FiClock } from 'react-icons/fi'
import Sidebar from '@/components/Sidebar'
import MarkdownRenderer from '@/components/MarkdownRenderer'

export default function ProjectDetailPage({ params }) {
  const router = useRouter()
  const { slug } = use(params)
  const filename = (slug.includes('%') ? decodeURIComponent(slug) : slug) + '.md'

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/projects/' + encodeURIComponent(filename))
      .then((res) => {
        if (!res.ok) throw new Error('not found')
        return res.text()
      })
      .then((raw) => {
        if (!active) return
        const text = raw.replace(/\r\n/g, '\n')
        const m = text.match(/^#\s+(.+)$/m)
        setTitle(m ? m[1].trim() : filename.replace(/\.md$/i, ''))
        // 去掉首行标题
        const body = text.replace(/^#\s+[^\n]*\n?/, '')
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
      <Sidebar activePage="projects" onNavigate={(key) => router.push('/?page=' + key)} />

      <main className="ml-72 flex-1 px-12 py-10 max-w-[1100px] min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <button
            onClick={() => router.push('/?page=projects')}
            className="mb-8 inline-flex items-center gap-2 text-sm text-[#888] hover:text-[#ff6b9d] transition-colors"
          >
            <FiArrowLeft />
            返回项目列表
          </button>

          {loading ? (
            <div className="py-24 text-center text-[#666]">加载中...</div>
          ) : error ? (
            <div className="py-24 text-center text-[#666]">
              <p className="text-lg mb-2">内容加载失败</p>
              <p className="text-sm">请返回项目列表重试</p>
            </div>
          ) : (
            <article className="max-w-[760px]">
              <header className="mb-10">
                <p className="text-xs uppercase tracking-[0.3em] text-[#ff6b9d] mb-4">Project</p>
                <h1 className="text-3xl md:text-4xl font-black leading-tight bg-gradient-to-r from-[#c2477c] to-[#e0557f] bg-clip-text text-transparent">
                  {title}
                </h1>
                <div className="mt-4 flex items-center gap-2 text-xs">
                  <FiClock className="text-[#f59e0b]/70" />
                  <span className="text-[#fbbf24]">产品构思 · 进行中</span>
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
