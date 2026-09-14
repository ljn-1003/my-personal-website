'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiDownload, FiMaximize2 } from 'react-icons/fi'

export default function FilePreview({ file, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEsc)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const handleOpenNew = () => {
    window.open(file.url, '_blank')
  }

  const isImage = file.type === 'image'

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-[90vw] h-[90vh] bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden flex flex-col"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a] shrink-0">
            <div className="min-w-0">
              <h3 className="text-white font-medium truncate">{file.name}</h3>
              <p className="text-xs text-[#666] mt-0.5">{file.date}</p>
            </div>
            <div className="flex items-center gap-2 ml-4">
              {/* 下载按钮已隐藏
              <a
                href={file.url}
                download={file.name}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#aaa] hover:text-white bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg transition-colors"
              >
                <FiDownload className="text-sm" />
                下载
              </a>
              */}
              <button
                onClick={handleOpenNew}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#aaa] hover:text-white bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg transition-colors"
              >
                <FiMaximize2 className="text-sm" />
                新窗口
              </button>
              <button
                onClick={onClose}
                className="p-1.5 text-[#888] hover:text-white hover:bg-[#2a2a2a] rounded-lg transition-colors"
              >
                <FiX className="text-lg" />
              </button>
            </div>
          </div>

          {/* Content */}
          {isImage ? (
            <div className="flex-1 flex items-center justify-center p-4 bg-[#0d0d0d]">
              <img
                src={file.url}
                alt={file.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ) : (
            <iframe
              src={file.url}
              className="flex-1 w-full border-0"
              title={file.name}
            />
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
