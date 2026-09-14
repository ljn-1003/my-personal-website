'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { FiDownload, FiUpload, FiEye } from 'react-icons/fi'
import { knowledgeData, fileTypeConfig, previewableTypes } from '@/constants/data'
import FilePreview from './PDFPreview'

export default function KnowledgePage() {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [previewFile, setPreviewFile] = useState(null)

  const fetchFiles = useCallback(async () => {
    try {
      const res = await fetch('/api/knowledge')
      if (res.ok) {
        const data = await res.json()
        setUploadedFiles(data)
      }
    } catch {}
  }, [])

  useEffect(() => {
    fetchFiles()
  }, [fetchFiles])

  const mergedFiles = [
    ...uploadedFiles,
    ...knowledgeData.filter(
      (f) => !uploadedFiles.some((u) => u.name === f.name)
    ),
  ]

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      if (res.ok) {
        await fetchFiles()
      } else {
        const data = await res.json()
        alert(data.error || '上传失败')
      }
    } catch {
      alert('上传失败，请重试')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleClick = (file) => {
    if (previewableTypes.includes(file.type) && file.url && file.url !== '#') {
      setPreviewFile(file)
    } else if (file.url && file.url !== '#') {
      window.open(file.url, '_blank')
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
      <section className="mb-8 pt-4">
        <motion.p
          className="text-sm uppercase tracking-[0.3em] text-[#ff6b9d] mb-4"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          Knowledge Base
        </motion.p>
        <div className="flex items-center justify-between gap-4">
          <div>
            <motion.h2
              className="text-4xl font-black text-white mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              知识库
            </motion.h2>
            <motion.p
              className="text-base text-[#888] max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              沉淀我的学习笔记、产品思考与设计输出。涵盖 AI 产品方法论、用户研究、交互设计、
              Prompt Engineering 等领域，持续更新中。
            </motion.p>
          </div>

          {/* Upload Button */}
          <motion.label
            className="shrink-0 flex items-center gap-2 px-4 py-2.5 bg-[#ff6b9d]/10 border border-[#ff6b9d]/30 rounded-xl text-[#ff6b9d] text-sm cursor-pointer hover:bg-[#ff6b9d]/20 transition-colors"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 }}
          >
            <FiUpload className={uploading ? 'animate-pulse' : ''} />
            {uploading ? '上传中...' : '上传文件'}
            <input
              type="file"
              className="hidden"
              onChange={handleUpload}
              disabled={uploading}
            />
          </motion.label>
        </div>
      </section>

      {/* File List */}
      <div className="space-y-2">
        {mergedFiles.map((file, index) => {
          const config = fileTypeConfig[file.type] || fileTypeConfig.pdf
          const isPreviewable = previewableTypes.includes(file.type) && file.url && file.url !== '#'

          return (
            <motion.div
              key={file.filename || file.name}
              className="flex items-center gap-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-5 py-4 hover:border-[#ff6b9d]/20 transition-all duration-200 group cursor-pointer"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + index * 0.05 }}
              whileHover={{ x: 4 }}
              onClick={() => handleClick(file)}
            >
              {/* Icon */}
              <span className="text-2xl">{config.icon}</span>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-white group-hover:text-[#ff6b9d] transition-colors truncate">
                  {file.name}
                </h4>
                <p className="text-xs text-[#666] mt-0.5">{file.date}</p>
              </div>

              {/* Type Tag */}
              <span
                className="px-2.5 py-1 text-[11px] rounded-full font-medium"
                style={{
                  color: config.color,
                  backgroundColor: config.bgColor,
                }}
              >
                {file.type.toUpperCase()}
              </span>

              {/* Action Icons */}
              <span className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                {isPreviewable && (
                  <FiEye className="text-[#888] hover:text-[#ff6b9d] text-sm" />
                )}
                {/* 下载按钮已隐藏
                {file.url && file.url !== '#' && (
                  <a
                    href={file.url}
                    download={file.name}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FiDownload className="text-[#888] hover:text-[#ff6b9d] text-sm" />
                  </a>
                )}
                */}
              </span>
            </motion.div>
          )
        })}
      </div>

      {/* Empty State */}
      {mergedFiles.length === 0 && (
        <div className="text-center py-20 text-[#666]">
          <p className="text-lg mb-2">知识库为空</p>
          <p className="text-sm">点击右上角「上传文件」开始添加内容</p>
        </div>
      )}

      {/* Preview Modal */}
      {previewFile && (
        <FilePreview
          file={previewFile}
          onClose={() => setPreviewFile(null)}
        />
      )}
    </motion.div>
  )
}
