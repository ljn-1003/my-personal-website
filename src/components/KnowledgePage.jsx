'use client'

import { motion } from 'framer-motion'
import { FiDownload, FiExternalLink } from 'react-icons/fi'
import { knowledgeData, fileTypeConfig } from '@/constants/data'

export default function KnowledgePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <section className="mb-12 pt-4">
        <motion.p
          className="text-sm uppercase tracking-[0.3em] text-[#ff6b9d] mb-4"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          Knowledge Base
        </motion.p>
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
      </section>

      {/* File List */}
      <div className="space-y-2">
        {knowledgeData.map((file, index) => {
          const config = fileTypeConfig[file.type] || fileTypeConfig.pdf
          return (
            <motion.a
              key={index}
              href={file.link}
              target={file.link !== '#' ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-5 py-4 hover:border-[#ff6b9d]/20 transition-all duration-200 group"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + index * 0.05 }}
              whileHover={{ x: 4 }}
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
                <FiDownload className="text-[#666] hover:text-[#ff6b9d] text-sm" />
                <FiExternalLink className="text-[#666] hover:text-[#ff6b9d] text-sm" />
              </span>
            </motion.a>
          )
        })}
      </div>
    </motion.div>
  )
}
