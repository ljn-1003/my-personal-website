'use client'

import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub, FiShare2 } from 'react-icons/fi'

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.a
      href={project.link}
      target={project.link !== '#' ? '_blank' : '_self'}
      rel="noopener noreferrer"
      className="block bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl p-6 hover:border-[#ff6b9d]/30 transition-colors duration-300 group h-full"
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{project.icon}</span>
        {project.github ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#2a2a2a] bg-[#1f1f1f] text-[#999] text-xs transition-all duration-200 hover:text-[#ff6b9d] hover:border-[#ff6b9d]/50 hover:bg-[#ff6b9d]/10 hover:-translate-y-0.5">
            <span className="font-medium">具体详情</span>
            <FiGithub className="text-sm" />
            <FiShare2 className="text-sm" />
          </span>
        ) : (
          <FiArrowUpRight className="text-[#555] group-hover:text-[#ff6b9d] transition-colors text-lg opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 group-hover:translate-x-1 transition-all duration-200" />
        )}
      </div>

      {/* Name & Description */}
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#ff6b9d] transition-colors line-clamp-2">
        {project.name}
      </h3>
      <p className="text-sm text-[#999] leading-relaxed mb-4 line-clamp-2">
        {project.description}
      </p>

      {/* Highlights */}
      {project.highlights && project.highlights.length > 0 && (
        <ul className="mb-4 space-y-1">
          {project.highlights.slice(0, 2).map((h, i) => (
            <li key={i} className="text-xs text-[#777] flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#ff6b9d]/60" />
              {h}
            </li>
          ))}
        </ul>
      )}

      {/* Tech Stack Tags */}
      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 text-[11px] rounded-full bg-[#ff6b9d]/10 text-[#ff9ec1] border border-[#ff6b9d]/20"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.a>
  )
}
