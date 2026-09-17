'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiArrowRight, FiArrowUpRight, FiCode, FiZap, FiFilm, FiFileText } from 'react-icons/fi'
import { homeData, projectsData } from '@/constants/data'

function SectionHeader({ english, label, onMore, moreText }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        <p className="text-sm uppercase tracking-[0.25em] text-[#ff6b9d]/80 mb-2">{english}</p>
        <h2 className="text-2xl font-bold text-white">{label}</h2>
      </div>
      {onMore && (
        <button
          onClick={onMore}
          className="shrink-0 flex items-center gap-1.5 text-sm text-[#888] hover:text-[#ff6b9d] transition-colors"
        >
          {moreText}
          <FiArrowRight />
        </button>
      )}
    </div>
  )
}

export default function HomePage({ onNavigate = () => {} }) {
  const [articles, setArticles] = useState([])
  const featured = projectsData.filter((p) => homeData.featuredProjectIds.includes(p.id))

  const capabilities = [
    { Icon: FiCode, title: '技术能力', desc: '能读能写代码，熟练使用 Claude Code、Codex，掌握 Prompt / Workflow / Agent / RAG' },
    { Icon: FiZap, title: 'AI 实践', desc: '尝试 AI 漫剧制作 · 女装带货视频/图片 · 文案标题生成 · AI 辅助毕设论文' },
    { Icon: FiFilm, title: '自媒体', desc: '得物运营 · 女装带货出单 · 辅助标题文案生成 · 多个小爆款' },
  ]

  useEffect(() => {
    fetch('/api/knowledge')
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        setArticles(
          (data || [])
            .filter((f) => f.type === 'md')
            .slice(0, 3)
            .map((f) => ({
              filename: f.filename,
              title: (f.name || '').replace(/\.md$/i, '').replace(/_/g, ' ').trim(),
            }))
        )
      })
      .catch(() => {})
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="mb-16 pt-4">
        <motion.p
          className="text-sm uppercase tracking-[0.3em] text-[#ff6b9d] mb-4"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          AI Practitioner
        </motion.p>
        <motion.h1
          className="text-4xl font-black leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {homeData.title.split(' ').map((word, i) => (
            <span key={i}>
              {i > 0 && ' '}
              {i === 0 ? (
                <span className="bg-gradient-to-r from-[#ff6b9d] to-[#ff9ec1] bg-clip-text text-transparent">
                  {word}
                </span>
              ) : (
                <span className="text-white">{word}</span>
              )}
            </span>
          ))}
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-[#aaa] font-light mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {homeData.subtitle}
        </motion.p>
        <motion.p
          className="text-base text-[#777] max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          {homeData.description}
        </motion.p>
      </section>

      {/* 能力概览 */}
      <section className="mb-16">
        <SectionHeader
          english="Capabilities"
          label="能力概览"
          onMore={() => onNavigate('about')}
          moreText="查看全部"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {capabilities.map((c, i) => (
            <motion.button
              key={c.title}
              onClick={() => onNavigate('about')}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className="group text-left bg-[#141414] border border-[#232323] rounded-2xl p-7 hover:border-[#ff6b9d]/30 hover:shadow-[0_0_36px_rgba(255,107,157,0.08)] transition-all duration-300"
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#ff6b9d]/10 border border-[#ff6b9d]/20 text-[#ff6b9d] mb-5">
                <c.Icon className="text-2xl" />
              </span>
              <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-[#ff6b9d] transition-colors">
                {c.title}
              </h3>
              <p className="text-base text-[#888] leading-relaxed">{c.desc}</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 精选项目 */}
      <section className="mb-16">
        <SectionHeader
          english="Featured"
          label="精选项目"
          onMore={() => onNavigate('projects')}
          moreText="全部项目"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featured.map((p, i) => (
            <motion.a
              key={p.id}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="group flex items-center gap-5 bg-[#141414] border border-[#232323] rounded-2xl p-7 hover:border-[#ff6b9d]/30 hover:shadow-[0_0_36px_rgba(255,107,157,0.08)] transition-all duration-300"
            >
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#ff6b9d] transition-colors truncate">
                  {p.name}
                </h3>
                <p className="text-base text-[#888] leading-relaxed line-clamp-2">{p.description}</p>
              </div>
              <FiArrowUpRight className="shrink-0 text-[#555] group-hover:text-[#ff6b9d] transition-colors text-2xl" />
            </motion.a>
          ))}
        </div>
      </section>

      {/* AI 影像 */}
      <section className="mb-16">
        <SectionHeader
          english="AI Media"
          label="AI 影像"
          onMore={() => onNavigate('media')}
          moreText="进入"
        />
        <motion.button
          onClick={() => onNavigate('media')}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="group w-full flex items-center gap-6 bg-[#141414] border border-[#232323] rounded-2xl p-7 hover:border-[#ff6b9d]/30 hover:shadow-[0_0_36px_rgba(255,107,157,0.08)] transition-all duration-300 text-left"
        >
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#ff6b9d]/10 border border-[#ff6b9d]/20 text-[#ff6b9d]">
            <FiFilm className="text-2xl" />
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-[#ff6b9d] transition-colors">
              横屏 AI 漫剧 · 竖屏 AI 女装带货
            </h3>
            <p className="text-base text-[#888]">从分镜、画面到成片，均由 AI 参与完成，持续更新中</p>
          </div>
          <FiArrowUpRight className="shrink-0 text-[#555] group-hover:text-[#ff6b9d] transition-colors text-2xl" />
        </motion.button>
      </section>

      {/* 最新文章 */}
      <section className="mb-8">
        <SectionHeader
          english="Articles"
          label="最新文章"
          onMore={() => onNavigate('knowledge')}
          moreText="全部文章"
        />
        <div className="space-y-2.5">
          {articles.length === 0 ? (
            <p className="text-sm text-[#666]">暂无文章</p>
          ) : (
            articles.map((a, i) => (
              <motion.div
                key={a.filename}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 + i * 0.05 }}
              >
                <Link
                  href={`/article/${encodeURIComponent(a.filename)}`}
                  className="group flex items-center gap-4 bg-[#141414] border border-[#232323] rounded-xl px-6 py-4 hover:border-[#ff6b9d]/30 transition-colors duration-300"
                >
                  <FiFileText className="shrink-0 text-[#ff6b9d]/60 text-lg" />
                  <span className="flex-1 min-w-0 text-base text-[#ccc] group-hover:text-[#ff6b9d] transition-colors truncate">
                    {a.title}
                  </span>
                  <FiArrowUpRight className="shrink-0 text-[#555] group-hover:text-[#ff6b9d] transition-colors" />
                </Link>
              </motion.div>
            ))
          )}
        </div>
      </section>
    </motion.div>
  )
}
