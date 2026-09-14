'use client'

import { motion } from 'framer-motion'
import { FiHome, FiFolder, FiBookOpen, FiUser, FiFilm } from 'react-icons/fi'
import { FiGithub } from 'react-icons/fi'
import { HiOutlineMail } from 'react-icons/hi'
import { siteConfig, navLinks } from '@/constants/data'

const iconMap = {
  Home: FiHome,
  Projects: FiFolder,
  Media: FiFilm,
  Knowledge: FiBookOpen,
  About: FiUser,
}

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 bg-[#0f0f0f] border-r border-[#222] flex flex-col z-50">
      {/* Avatar + Name */}
      <div className="flex flex-col items-center pt-10 pb-8">
        <motion.div
          className="w-24 h-24 rounded-full overflow-hidden ring-2 ring-[#ff6b9d]/40 p-0.5"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <img
            src={siteConfig.avatar}
            alt={siteConfig.name}
            className="w-full h-full rounded-full object-cover"
          />
        </motion.div>
        <h2 className="mt-4 text-xl font-bold text-white tracking-wide">
          {siteConfig.name}
        </h2>
        <p className="text-sm text-[#888] mt-1">{siteConfig.role}</p>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-6">
        <ul className="space-y-1">
          {navLinks.map((link) => {
            const Icon = iconMap[link.icon]
            const isActive = activePage === link.key

            return (
              <li key={link.key}>
                <button
                  onClick={() => onNavigate(link.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 relative group ${
                    isActive
                      ? 'text-white bg-[#ff6b9d]/15'
                      : 'text-[#888] hover:text-[#ddd] hover:bg-[#1a1a1a]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-[#ff6b9d] rounded-r-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon
                    className={`text-lg ${
                      isActive ? 'text-[#ff6b9d]' : 'text-[#666] group-hover:text-[#999]'
                    } transition-colors`}
                  />
                  <span>{link.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Social Icons */}
      <div className="px-6 pb-8 flex items-center gap-4">
        <motion.a
          href={siteConfig.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#666] hover:text-[#ff6b9d] transition-colors"
          whileHover={{ scale: 1.2 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <FiGithub className="text-xl" />
        </motion.a>
        <motion.a
          href={`mailto:${siteConfig.email}`}
          className="text-[#666] hover:text-[#ff6b9d] transition-colors"
          whileHover={{ scale: 1.2 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <HiOutlineMail className="text-xl" />
        </motion.a>
      </div>
    </aside>
  )
}
