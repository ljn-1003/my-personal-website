'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiArrowUpRight, FiFileText } from 'react-icons/fi'

export default function KnowledgePage() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchArticles = useCallback(async () => {
    try {
      const res = await fetch('/api/knowledge')
      if (res.ok) {
        const data = await res.json()
        setArticles(
          (data || [])
            .filter((f) => f.type === 'md')
            .map((f) => ({
              ...f,
              title: (f.name || '').replace(/\.md$/i, '').replace(/_/g, ' ').trim(),
            }))
        )
      }
    } catch {
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchArticles()
  }, [fetchArticles])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <section className="mb-10 pt-4">
        <motion.p
          className="text-sm uppercase tracking-[0.3em] text-[#ff6b9d] mb-4"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          Articles
        </motion.p>
        <motion.h2
          className="text-4xl font-black text-white mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          文章
        </motion.h2>
        <motion.p
          className="text-base text-[#888] max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          AI 产品学习笔记与思考沉淀，涵盖大模型、Agent、工作流、RAG 等领域，持续更新中。
        </motion.p>
      </section>

      {/* Article List */}
      <div className="space-y-3 pb-8">
        {loading ? (
          <div className="py-24 text-center text-[#666]">加载中...</div>
        ) : articles.length === 0 ? (
          <div className="py-24 text-center text-[#666]">
            <p className="text-lg mb-2">暂无文章</p>
            <p className="text-sm">向 public/knowledge 目录添加 .md 文件即可</p>
          </div>
        ) : (
          articles.map((article, index) => (
            <motion.div
              key={article.filename}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + index * 0.05 }}
            >
              <Link
                href={`/article/${encodeURIComponent(article.filename)}`}
                className="group flex items-center gap-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-6 py-5 hover:border-[#ff6b9d]/40 transition-colors duration-300"
              >
                <span className="shrink-0 w-10 h-10 rounded-xl bg-[#ff6b9d]/10 border border-[#ff6b9d]/20 flex items-center justify-center text-[#ff6b9d]">
                  <FiFileText className="text-lg" />
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-[#e0557f] group-hover:text-[#ff6b9d] transition-colors truncate">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#666] mt-1">学习笔记</p>
                </div>
                <FiArrowUpRight className="shrink-0 text-[#555] group-hover:text-[#ff6b9d] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all duration-200 text-lg" />
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  )
}
