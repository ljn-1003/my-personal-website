'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { FiUpload } from 'react-icons/fi'
import MediaCarousel from './MediaCarousel'

const SECTIONS = [
  {
    key: 'horizontal',
    title: '横屏 AI 漫剧',
    english: 'Horizontal AI Drama',
    aspect: 'video', // 16:9
    hint: '横屏漫剧 · 分镜到成片均由 AI 参与',
  },
  {
    key: 'vertical',
    title: '竖屏 AI 女装带货',
    english: 'Vertical AI Fashion',
    aspect: 'portrait', // 9:16
    hint: '竖屏女装带货 · 视频与图片',
  },
]

export default function MediaPage() {
  const [media, setMedia] = useState({ horizontal: [], vertical: [] })
  const [uploading, setUploading] = useState(null)

  const fetchMedia = useCallback(async () => {
    try {
      const res = await fetch('/api/media')
      if (res.ok) {
        const data = await res.json()
        setMedia(data)
      }
    } catch {}
  }, [])

  useEffect(() => {
    fetchMedia()
  }, [fetchMedia])

  const uploadFiles = async (category, fileList) => {
    const files = Array.from(fileList || [])
    if (files.length === 0) return

    setUploading(category)
    const formData = new FormData()
    formData.append('category', category)
    for (const file of files) {
      formData.append('files', file)
    }

    try {
      const res = await fetch('/api/media', { method: 'POST', body: formData })
      if (res.ok) {
        await fetchMedia()
      } else {
        const data = await res.json()
        alert(data.error || '上传失败')
      }
    } catch {
      alert('上传失败，请重试')
    } finally {
      setUploading(null)
    }
  }

  const handleUpload = (category, e) => {
    const files = e.target.files
    e.target.value = ''
    uploadFiles(category, files)
  }

  const handleDelete = async (category, item) => {
    if (!window.confirm(`确定删除「${item.name}」吗？`)) return

    try {
      const res = await fetch('/api/media', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, filename: item.filename }),
      })
      if (res.ok) {
        await fetchMedia()
      } else {
        const data = await res.json()
        alert(data.error || '删除失败')
      }
    } catch {
      alert('删除失败，请重试')
    }
  }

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
          AI Media
        </motion.p>
        <motion.h2
          className="text-4xl font-black text-white mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          AI影像
        </motion.h2>
        <motion.p
          className="text-base text-[#888] max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          这里收录了我用 AI 生成的影像作品，包括横屏 AI 漫剧和竖屏 AI 女装带货视频。
          从分镜、画面到成片，均由 AI 参与完成，持续更新中。
        </motion.p>
      </section>

      {/* Sections */}
      <div className="space-y-12 pb-8">
        {SECTIONS.map((section, si) => {
          const items = media[section.key] || []
          const isUploading = uploading === section.key

          return (
            <motion.section
              key={section.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + si * 0.1 }}
            >
              {/* Section header */}
              <div className="flex items-end justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#ff6b9d]/70 mb-1.5">
                    {section.english}
                  </p>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                    {section.title}
                    <span className="px-2 py-0.5 text-[11px] font-normal rounded-full bg-[#ff6b9d]/10 text-[#ff9ec1] border border-[#ff6b9d]/20">
                      {items.length} 件
                    </span>
                  </h3>
                  <p className="text-xs text-[#666] mt-1.5">{section.hint}</p>
                </div>

                <motion.label
                  className="shrink-0 flex items-center gap-2 px-4 py-2.5 bg-[#ff6b9d]/10 border border-[#ff6b9d]/30 rounded-xl text-[#ff6b9d] text-sm cursor-pointer hover:bg-[#ff6b9d]/20 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FiUpload className={isUploading ? 'animate-pulse' : ''} />
                  {isUploading ? '上传中...' : '上传视频/图片'}
                  <input
                    type="file"
                    className="hidden"
                    accept="video/*,image/*"
                    multiple
                    onChange={(e) => handleUpload(section.key, e)}
                    disabled={isUploading}
                  />
                </motion.label>
              </div>

              <MediaCarousel
                items={items}
                aspect={section.aspect}
                onDelete={(item) => handleDelete(section.key, item)}
                onDropFiles={(files) => uploadFiles(section.key, files)}
              />
            </motion.section>
          )
        })}
      </div>
    </motion.div>
  )
}
