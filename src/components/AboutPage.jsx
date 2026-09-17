'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  FiEdit2,
  FiSave,
  FiTrash2,
  FiImage,
  FiX,
  FiAlignLeft,
  FiAlignCenter,
  FiAlignRight,
  FiPlus,
} from 'react-icons/fi'

const isProduction = process.env.NODE_ENV === 'production'

const MIN_W = 120
const MAX_W = 900

const genId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`

const justifyMap = { left: 'justify-start', center: 'justify-center', right: 'justify-end' }

function AlignPicker({ value, onChange }) {
  const options = [
    { key: 'left', Icon: FiAlignLeft },
    { key: 'center', Icon: FiAlignCenter },
    { key: 'right', Icon: FiAlignRight },
  ]
  return (
    <div className="flex items-center gap-1">
      {options.map(({ key, Icon }) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          className={`p-1.5 rounded-md transition-colors ${
            value === key
              ? 'text-[#ff6b9d] bg-[#ff6b9d]/15'
              : 'text-[#666] hover:text-[#ccc] hover:bg-[#1f1f1f]'
          }`}
        >
          <Icon className="text-sm" />
        </button>
      ))}
    </div>
  )
}

export default function AboutPage() {
  const [blocks, setBlocks] = useState([])
  const [draft, setDraft] = useState([])
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [dragTarget, setDragTarget] = useState(null)

  const fileInputRef = useRef(null)
  const resizeRef = useRef(null)
  const pendingImageBlock = useRef(null)
  const dragCounter = useRef(0)

  const normalizeBlock = (b) => ({
    ...b,
    title: typeof b.title === 'string' ? b.title : '',
    images: Array.isArray(b.images) ? b.images : b.image ? [b.image] : [],
  })

  const fetchBlocks = useCallback(async () => {
    try {
      const res = await fetch('/api/about')
      if (res.ok) {
        const data = await res.json()
        setBlocks((data.blocks || []).map(normalizeBlock))
      }
    } catch {
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchBlocks()
  }, [fetchBlocks])

  const startEditing = () => {
    setDraft(blocks.map((b) => normalizeBlock(b)))
    setEditing(true)
  }

  const cancelEditing = () => {
    setDraft([])
    setEditing(false)
  }

  const updateBlock = (id, patch) => {
    setDraft((d) => d.map((b) => (b.id === id ? { ...b, ...patch } : b)))
  }

  const removeBlock = (id) => {
    setDraft((d) => d.filter((b) => b.id !== id))
  }

  const addBlock = () => {
    setDraft((d) => [
      ...d,
      { id: genId('b'), title: '', text: '', textAlign: 'left', images: [], imageAlign: 'left' },
    ])
  }

  const appendImages = (id, newImages) => {
    setDraft((d) =>
      d.map((b) => (b.id === id ? { ...b, images: [...b.images, ...newImages] } : b))
    )
  }

  const removeImage = (id, index) => {
    setDraft((d) =>
      d.map((b) => (b.id === id ? { ...b, images: b.images.filter((_, i) => i !== index) } : b))
    )
  }

  const triggerImageUpload = (blockId) => {
    pendingImageBlock.current = blockId
    fileInputRef.current?.click()
  }

  const uploadImages = async (blockId, fileList) => {
    const files = Array.from(fileList || []).filter(
      (f) => f.type?.startsWith('image/') || /\.(png|jpe?g|gif|webp)$/i.test(f.name)
    )
    if (files.length === 0) return

    setUploading(true)
    const fd = new FormData()
    files.forEach((f) => fd.append('files', f))

    try {
      const res = await fetch('/api/about/upload', { method: 'POST', body: fd })
      if (res.ok) {
        const data = await res.json()
        const newImages = (data.saved || []).map((s) => ({ url: s.url, width: 400 }))
        if (newImages.length) appendImages(blockId, newImages)
      } else {
        const data = await res.json()
        alert(data.error || '上传失败')
      }
    } catch {
      alert('上传失败，请重试')
    } finally {
      setUploading(false)
    }
  }

  const handleFileInput = (e) => {
    const blockId = pendingImageBlock.current
    const files = e.target.files
    e.target.value = ''
    if (blockId) uploadImages(blockId, files)
  }

  // 拖拽上传
  const handleDragOver = (e) => e.preventDefault()

  const handleDragEnter = (e, blockId) => {
    e.preventDefault()
    dragCounter.current++
    setDragTarget(blockId)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    dragCounter.current--
    if (dragCounter.current <= 0) {
      dragCounter.current = 0
      setDragTarget(null)
    }
  }

  const handleDrop = (e, blockId) => {
    e.preventDefault()
    dragCounter.current = 0
    setDragTarget(null)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      uploadImages(blockId, e.dataTransfer.files)
    }
  }

  const save = async () => {
    setSaving(true)
    try {
      const res = await fetch('/api/about', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blocks: draft }),
      })
      if (res.ok) {
        setBlocks(draft)
        setEditing(false)
        setDraft([])
      } else {
        const data = await res.json()
        alert(data.error || '保存失败')
      }
    } catch {
      alert('保存失败，请重试')
    } finally {
      setSaving(false)
    }
  }

  // 图片拖拽缩放（仅编辑态）
  const onResizeMove = useCallback((e) => {
    const r = resizeRef.current
    if (!r) return
    const width = Math.min(MAX_W, Math.max(MIN_W, r.startWidth + (e.clientX - r.startX)))
    setDraft((d) =>
      d.map((b) =>
        b.id === r.blockId
          ? { ...b, images: b.images.map((img, i) => (i === r.index ? { ...img, width } : img)) }
          : b
      )
    )
  }, [])

  const onResizeEnd = useCallback(() => {
    resizeRef.current = null
    document.removeEventListener('mousemove', onResizeMove)
    document.removeEventListener('mouseup', onResizeEnd)
  }, [onResizeMove])

  const startResize = (e, block, index) => {
    e.preventDefault()
    resizeRef.current = {
      blockId: block.id,
      index,
      startX: e.clientX,
      startWidth: block.images[index].width,
    }
    document.addEventListener('mousemove', onResizeMove)
    document.addEventListener('mouseup', onResizeEnd)
  }

  const currentBlocks = editing ? draft : blocks

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <section className="mb-8 pt-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <motion.p
              className="text-sm uppercase tracking-[0.3em] text-[#ff6b9d] mb-4"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              About Me
            </motion.p>
            <motion.h2
              className="text-4xl font-black text-white mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              关于我
            </motion.h2>
          </div>

          {!isProduction && (
            <div className="flex items-center gap-2 shrink-0">
              {editing ? (
                <button
                  onClick={cancelEditing}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-[#888] border border-[#333] hover:text-white hover:border-[#555] transition-colors"
                >
                  <FiX />
                  取消
                </button>
              ) : (
                <button
                  onClick={startEditing}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#ff6b9d]/10 border border-[#ff6b9d]/30 text-[#ff6b9d] hover:bg-[#ff6b9d]/20 transition-colors"
                >
                  <FiEdit2 />
                  编辑
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 能力时间线 */}
      <div className="relative pb-6">
        {/* 纵向连接线 */}
        <span className="absolute left-[6px] top-4 bottom-6 w-px bg-gradient-to-b from-[#ff6b9d]/25 via-[#2a2a2a] to-transparent" />

        {loading ? (
          <div className="py-24 text-center text-[#666]">加载中...</div>
        ) : currentBlocks.length === 0 ? (
          <div className="py-24 text-center text-[#666]">
            <p className="text-lg mb-2">暂无内容</p>
            <p className="text-sm">点击右上角「编辑」开始添加能力</p>
          </div>
        ) : (
          <div className="space-y-6">
            {currentBlocks.map((block, i) => (
              <div key={block.id} className="relative pl-12">
                {/* 节点圆点 */}
                <span className="absolute left-0 top-2 w-[13px] h-[13px] rounded-full bg-[#ff6b9d] shadow-[0_0_16px_rgba(255,107,157,0.7)] ring-4 ring-[#ff6b9d]/10" />
                {/* 序号 */}
                <span className="absolute left-6 top-1 text-[10px] font-mono tracking-widest text-[#ff6b9d]/40">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* 能力卡片 */}
                <div
                  className={`rounded-2xl border bg-[#141414] p-6 transition-all duration-300 ${
                    editing
                      ? 'border-[#ff6b9d]/25'
                      : 'border-[#232323] hover:border-[#ff6b9d]/30 hover:shadow-[0_0_36px_rgba(255,107,157,0.08)]'
                  }`}
                >
                  {editing ? (
                    <>
                      {/* 标题输入 */}
                      <div className="flex items-start gap-3 mb-4">
                        <input
                          value={block.title}
                          onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                          placeholder="能力标题"
                          className="flex-1 bg-transparent text-lg font-bold text-[#ff6b9d] placeholder:text-[#ff6b9d]/30 outline-none border-b border-transparent focus:border-[#ff6b9d]/30 transition-colors pb-1.5"
                        />
                        <button
                          onClick={() => removeBlock(block.id)}
                          aria-label="删除能力"
                          className="shrink-0 p-2 text-[#888] hover:text-[#ff6b9d] hover:bg-[#ff6b9d]/10 rounded-lg transition-colors"
                        >
                          <FiTrash2 className="text-base" />
                        </button>
                      </div>

                      {/* 文字 */}
                      <div className="space-y-2">
                        <textarea
                          value={block.text}
                          onChange={(e) => updateBlock(block.id, { text: e.target.value })}
                          rows={Math.max(3, block.text.split('\n').length)}
                          placeholder="输入内容..."
                          style={{ textAlign: block.textAlign }}
                          className="w-full bg-[#0f0f0f] text-white text-base leading-relaxed resize-none outline-none border border-[#2a2a2a] rounded-xl px-4 py-3 focus:border-[#ff6b9d]/50 placeholder:text-[#555] transition-colors"
                        />
                        <AlignPicker
                          value={block.textAlign}
                          onChange={(a) => updateBlock(block.id, { textAlign: a })}
                        />
                      </div>

                      {/* 图片区 */}
                      <div
                        onDragEnter={(e) => handleDragEnter(e, block.id)}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={(e) => handleDrop(e, block.id)}
                        className={`mt-4 rounded-xl border border-dashed p-3 transition-colors ${
                          dragTarget === block.id
                            ? 'border-[#ff6b9d] bg-[#ff6b9d]/5'
                            : 'border-[#2a2a2a]'
                        }`}
                      >
                        {block.images.length > 0 && (
                          <div className={`flex flex-wrap gap-3 items-start ${justifyMap[block.imageAlign]}`}>
                            {block.images.map((img, idx) => (
                              <div key={idx} className="relative inline-block">
                                <img
                                  src={img.url}
                                  alt=""
                                  style={{ width: img.width, maxWidth: '100%' }}
                                  className="rounded-lg border border-[#2a2a2a]"
                                />
                                <div
                                  onMouseDown={(e) => startResize(e, block, idx)}
                                  className="absolute bottom-0 right-0 w-5 h-5 cursor-nwse-resize"
                                  title="拖拽调整大小"
                                >
                                  <div className="absolute bottom-1 right-1 w-3 h-3 border-b-2 border-r-2 border-[#ff6b9d] rounded-br" />
                                </div>
                                <button
                                  onClick={() => removeImage(block.id, idx)}
                                  aria-label="删除图片"
                                  className="absolute -top-2 -right-2 p-1 rounded-full bg-[#333] text-[#ccc] hover:text-[#ff6b9d] hover:bg-[#3a3a3a] transition-colors"
                                >
                                  <FiX className="text-xs" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className={`mt-3 flex items-center gap-3 ${justifyMap[block.imageAlign]}`}>
                          <button
                            onClick={() => triggerImageUpload(block.id)}
                            disabled={uploading}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#ff6b9d]/10 border border-[#ff6b9d]/30 text-[#ff6b9d] text-sm hover:bg-[#ff6b9d]/20 transition-colors disabled:opacity-50"
                          >
                            <FiImage className={uploading ? 'animate-pulse' : ''} />
                            {uploading ? '上传中...' : '添加图片'}
                          </button>
                          <span className="text-xs text-[#555]">或拖拽图片到此处（可多张）</span>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <span className="text-xs text-[#666]">图片对齐</span>
                          <AlignPicker
                            value={block.imageAlign}
                            onChange={(a) => updateBlock(block.id, { imageAlign: a })}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {block.title && (
                        <h3 className="text-lg font-bold mb-3 bg-gradient-to-r from-[#ff6b9d] to-[#ff9ec1] bg-clip-text text-transparent">
                          {block.title}
                        </h3>
                      )}
                      {block.text && (
                        <p
                          className="text-[#b0b0b0] text-base leading-relaxed whitespace-pre-line"
                          style={{ textAlign: block.textAlign }}
                        >
                          {block.text}
                        </p>
                      )}
                      {block.images.length > 0 && (
                        <div className={`mt-4 flex flex-wrap gap-3 items-start ${justifyMap[block.imageAlign]}`}>
                          {block.images.map((img, idx) => (
                            <img
                              key={idx}
                              src={img.url}
                              alt=""
                              style={{ width: img.width, maxWidth: '100%' }}
                              className="rounded-xl border border-[#2a2a2a]"
                            />
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 编辑态底部工具条 */}
      {editing && (
        <div className="fixed bottom-6 right-8 z-50 flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl px-3 py-2 shadow-2xl">
          <button
            onClick={addBlock}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-[#ccc] hover:text-[#ff6b9d] hover:bg-[#ff6b9d]/10 transition-colors"
          >
            <FiPlus />
            添加能力
          </button>
          <span className="w-px h-5 bg-[#2a2a2a]" />
          <button
            onClick={save}
            disabled={saving}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium bg-[#ff6b9d]/10 border border-[#ff6b9d]/30 text-[#ff6b9d] hover:bg-[#ff6b9d]/20 transition-colors disabled:opacity-50"
          >
            <FiSave />
            {saving ? '保存中...' : '保存'}
          </button>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileInput}
      />
    </motion.div>
  )
}
