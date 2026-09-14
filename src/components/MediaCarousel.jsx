'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiVideo, FiImage, FiAlertCircle, FiTrash2, FiUploadCloud } from 'react-icons/fi'

// 同一时间只允许一个视频播放：某个视频开始播放时，暂停其它所有视频
function pauseOtherVideos(current) {
  document.querySelectorAll('video').forEach((v) => {
    if (v !== current && !v.paused) v.pause()
  })
}

// 单个视频/图片：内容 + 类型标签 + 删除按钮 + 编码错误提示
function MediaItem({ item, onDelete }) {
  const [error, setError] = useState(false)
  const isVideo = item.type === 'video'

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {isVideo ? (
        error ? (
          <div className="flex flex-col items-center gap-2 text-[#888] px-6 text-center">
            <FiAlertCircle className="text-2xl text-[#ff6b9d]" />
            <p className="text-sm">视频无法播放，可能是 H.265/HEVC 编码</p>
            <p className="text-xs text-[#666]">请转成 H.264 (MP4) 后重新上传</p>
          </div>
        ) : (
          <video
            src={item.url}
            controls
            playsInline
            preload="metadata"
            onError={() => setError(true)}
            onPlay={(e) => pauseOtherVideos(e.currentTarget)}
            className="w-full h-full object-contain"
          />
        )
      ) : (
        <img src={item.url} alt={item.name} className="w-full h-full object-contain" />
      )}

      {/* Type badge */}
      <span className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur text-[#ff9ec1] text-[11px] border border-[#ff6b9d]/20">
        {isVideo ? <FiVideo /> : <FiImage />}
        {isVideo ? '视频' : '图片'}
      </span>

      {/* Delete */}
      {onDelete && (
        <button
          onClick={() => onDelete(item)}
          aria-label="删除"
          className="absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur border border-white/10 text-[#999] text-[11px] hover:text-[#ff6b9d] hover:border-[#ff6b9d]/50 hover:bg-[#ff6b9d]/10 transition-colors"
        >
          <FiTrash2 className="text-sm" />
          删除
        </button>
      )}
    </div>
  )
}

export default function MediaCarousel({ items = [], aspect = 'video', onDelete, onDropFiles }) {
  const [index, setIndex] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const dragCounter = useRef(0)
  const scrollRef = useRef(null)

  const count = items.length
  const isPortrait = aspect === 'portrait'

  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count])
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count])

  useEffect(() => {
    if (index >= count) setIndex(0)
  }, [count, index])

  // 拖拽上传：用计数器避免进出子元素时闪烁
  const handleDragOver = (e) => e.preventDefault()

  const handleDragEnter = (e) => {
    e.preventDefault()
    dragCounter.current++
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    dragCounter.current--
    if (dragCounter.current <= 0) {
      dragCounter.current = 0
      setIsDragging(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    dragCounter.current = 0
    setIsDragging(false)
    if (onDropFiles && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onDropFiles(e.dataTransfer.files)
    }
  }

  const dragProps = {
    onDragEnter: handleDragEnter,
    onDragLeave: handleDragLeave,
    onDragOver: handleDragOver,
    onDrop: handleDrop,
  }

  const scrollBy = (dir) => {
    const el = scrollRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  // 空态
  if (count === 0) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 rounded-2xl text-[#666] transition-colors ${
          isPortrait ? 'w-full h-[300px]' : 'w-full aspect-video'
        } ${
          isDragging
            ? 'bg-[#ff6b9d]/10 border-2 border-dashed border-[#ff6b9d]'
            : 'bg-[#141414] border border-dashed border-[#2a2a2a]'
        }`}
        {...dragProps}
      >
        <FiVideo className="text-2xl" />
        <p className="text-sm">暂无内容，拖拽或点击右上角上传</p>
      </div>
    )
  }

  // 竖屏：横向排列，可左右滚动
  if (isPortrait) {
    return (
      <div className="relative group">
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-2 no-scrollbar"
          {...dragProps}
        >
          {items.map((item) => (
            <div
              key={item.filename}
              className="relative w-52 shrink-0 aspect-[9/16] bg-[#0d0d0d] border border-[#2a2a2a] rounded-2xl overflow-hidden"
            >
              <MediaItem item={item} onDelete={onDelete} />
            </div>
          ))}
        </div>

        {items.length > 1 && (
          <>
            <button
              onClick={() => scrollBy(-1)}
              aria-label="向左滚动"
              className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-[#ff6b9d]/30 hover:border-[#ff6b9d]/50 transition-all duration-200"
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="向右滚动"
              className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-[#ff6b9d]/30 hover:border-[#ff6b9d]/50 transition-all duration-200"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </>
        )}

        {isDragging && (
          <div className="absolute inset-0 z-20 bg-[#ff6b9d]/10 border-2 border-dashed border-[#ff6b9d] rounded-2xl flex items-center justify-center pointer-events-none">
            <p className="text-[#ff6b9d] font-medium flex items-center gap-2">
              <FiUploadCloud className="text-xl" />
              松开即可上传视频/图片
            </p>
          </div>
        )}
      </div>
    )
  }

  // 横屏：单张轮播
  const item = items[index]

  return (
    <div className="w-full">
      <div
        className={`w-full aspect-video relative overflow-hidden bg-[#0d0d0d] border rounded-2xl group transition-colors ${
          isDragging ? 'border-[#ff6b9d]' : 'border-[#2a2a2a]'
        }`}
        {...dragProps}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={item.filename || index}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
          >
            <MediaItem item={item} onDelete={onDelete} />
          </motion.div>
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="上一个"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-[#ff6b9d]/30 hover:border-[#ff6b9d]/50 transition-all duration-200"
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <button
              onClick={next}
              aria-label="下一个"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-[#ff6b9d]/30 hover:border-[#ff6b9d]/50 transition-all duration-200"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </>
        )}

        {isDragging && (
          <div className="absolute inset-0 z-20 bg-[#ff6b9d]/10 border-2 border-dashed border-[#ff6b9d] rounded-2xl flex items-center justify-center pointer-events-none">
            <p className="text-[#ff6b9d] font-medium flex items-center gap-2">
              <FiUploadCloud className="text-xl" />
              松开即可上传视频/图片
            </p>
          </div>
        )}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-between mt-3">
          <p className="text-xs text-[#666] truncate max-w-[60%]">{item.name}</p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`第 ${i + 1} 个`}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    i === index ? 'w-5 bg-[#ff6b9d]' : 'w-1.5 bg-[#333] hover:bg-[#555]'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-[#888] tabular-nums">
              {index + 1} / {count}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
