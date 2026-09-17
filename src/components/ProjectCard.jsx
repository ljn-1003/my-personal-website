'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FiArrowUpRight, FiGithub, FiShare2 } from 'react-icons/fi'

const MotionLink = motion(Link)

export default function ProjectCard({ project }) {
  const isInternal = typeof project.link === 'string' && project.link.startsWith('/')
  const isIdea = !!project.inProgress

  const cardClass =
    'block bg-[#1a1a1a] rounded-2xl p-6 transition-colors duration-300 group h-full border ' +
    (isIdea
      ? 'border-dashed border-[#f59e0b]/40 hover:border-[#f59e0b]/80'
      : 'border-solid border-[#2a2a2a] hover:border-[#ff6b9d]/30')

  // 构思中的卡片：带呼吸感的光晕动画，与其它卡片的纯 hover 上浮区分开
  const motionProps = isIdea
    ? {
        animate: {
          boxShadow: [
            '0 0 0px rgba(245,158,11,0)',
            '0 0 26px rgba(245,158,11,0.16)',
            '0 0 0px rgba(245,158,11,0)',
          ],
          transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
        },
        whileHover: { y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } },
      }
    : {
        whileHover: { y: -4 },
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }

  const inner = (
    <>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <span className="text-3xl">{project.icon}</span>
        {isIdea ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#f59e0b]/40 bg-[#f59e0b]/10 text-[#fbbf24] text-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f59e0b] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f59e0b]" />
            </span>
            <span className="font-medium">进行中...</span>
          </span>
        ) : project.github ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#2a2a2a] bg-[#1f1f1f] text-[#999] text-xs transition-all duration-200 group-hover:text-[#ff6b9d] group-hover:border-[#ff6b9d]/50 group-hover:bg-[#ff6b9d]/10 group-hover:-translate-y-0.5">
            <span className="font-medium">具体详情</span>
            <FiGithub className="text-sm" />
            <FiShare2 className="text-sm" />
          </span>
        ) : (
          <FiArrowUpRight className="text-[#555] group-hover:text-[#ff6b9d] transition-colors text-lg opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 group-hover:translate-x-1 transition-all duration-200" />
        )}
      </div>

      {/* Name & Description */}
      <h3
        className={`text-lg font-bold text-white mb-2 transition-colors line-clamp-2 ${
          isIdea ? 'group-hover:text-[#fbbf24]' : 'group-hover:text-[#ff6b9d]'
        }`}
      >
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
              <span
                className="w-1 h-1 rounded-full"
                style={{
                  backgroundColor: isIdea
                    ? 'rgba(245,158,11,0.6)'
                    : 'rgba(255,107,157,0.6)',
                }}
              />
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
            className={
              'px-2.5 py-1 text-[11px] rounded-full border ' +
              (isIdea
                ? 'bg-[#f59e0b]/10 text-[#fbbf24] border-[#f59e0b]/20'
                : 'bg-[#ff6b9d]/10 text-[#ff9ec1] border-[#ff6b9d]/20')
            }
          >
            {tech}
          </span>
        ))}
      </div>
    </>
  )

  if (isInternal) {
    return (
      <MotionLink href={project.link} className={cardClass} {...motionProps}>
        {inner}
      </MotionLink>
    )
  }

  return (
    <motion.a
      href={project.link}
      target={project.link !== '#' ? '_blank' : '_self'}
      rel="noopener noreferrer"
      className={cardClass}
      {...motionProps}
    >
      {inner}
    </motion.a>
  )
}
