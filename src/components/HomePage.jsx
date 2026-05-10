'use client'

import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { homeData, projectsData } from '@/constants/data'

export default function HomePage() {
  const featuredProjects = projectsData.filter((p) =>
    homeData.featuredProjectIds.includes(p.id)
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero Section */}
      <section className="mb-16 pt-4">
        <motion.p
          className="text-sm uppercase tracking-[0.3em] text-[#ff6b9d] mb-4"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          AI Product Manager
        </motion.p>
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          {homeData.title.split('×').map((part, i) => (
            <span key={i}>
              {i > 0 && (
                <span className="text-[#ff6b9d] bg-gradient-to-r from-[#ff6b9d] to-[#ff9ec1] bg-clip-text">
                  ×
                </span>
              )}
              {part}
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

      {/* Featured Projects */}
      <section>
        <p className="text-xs uppercase tracking-[0.2em] text-[#666] mb-6">
          精选项目
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  )
}
