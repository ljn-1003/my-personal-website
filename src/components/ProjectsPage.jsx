'use client'

import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projectsData } from '@/constants/data'

export default function ProjectsPage() {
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
          Projects
        </motion.p>
        <motion.h2
          className="text-4xl font-black text-white mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          项目作品
        </motion.h2>
        <motion.p
          className="text-base text-[#888] max-w-2xl leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          涵盖 AI 应用、数据平台、设计系统等领域，我关注的是技术如何真正解决用户问题。
          每个项目都经历了从需求调研、方案设计到落地上线的完整流程。
        </motion.p>
      </section>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {projectsData.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + index * 0.08 }}
          >
            <ProjectCard project={project} index={index} />
          </motion.div>
        ))}
      </div>

      {/* View More */}
      <motion.div
        className="text-center pb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <button className="px-8 py-3 rounded-full border border-[#333] text-[#888] text-sm hover:text-[#ff6b9d] hover:border-[#ff6b9d]/40 transition-all duration-200">
          查看更多项目
        </button>
      </motion.div>
    </motion.div>
  )
}
