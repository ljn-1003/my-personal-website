'use client'

import { motion } from 'framer-motion'
import { FiDownload } from 'react-icons/fi'
import { aboutData } from '@/constants/data'

export default function AboutPage() {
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
      </section>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left — Resume */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-8">
            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ff6b9d]" />
              在线简历
            </h3>
            <div className="text-sm text-[#aaa] leading-relaxed whitespace-pre-line">
              {aboutData.bio}
            </div>

            {/* Download Button */}
            <motion.a
              href={aboutData.resumePdf}
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#ff6b9d]/10 border border-[#ff6b9d]/30 rounded-xl text-sm font-medium text-[#ff6b9d] hover:bg-[#ff6b9d]/20 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FiDownload />
              下载 PDF 简历
            </motion.a>
          </div>
        </motion.div>

        {/* Right — Agent Chat */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl overflow-hidden h-full flex flex-col">
            <div className="px-6 py-4 border-b border-[#2a2a2a] bg-[#141414]">
              <p className="text-xs text-[#888] mb-1">想了解我？可以问我</p>
              <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6b9d] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff6b9d]" />
                </span>
                AI Assistant
              </h3>
            </div>
            <div className="flex-1 min-h-[400px] bg-[#111] p-4">
              <iframe
                src={aboutData.agentUrl}
                className="w-full h-full rounded-xl border border-[#2a2a2a]"
                title="AI Chat Assistant"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
