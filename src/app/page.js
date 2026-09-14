'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Sidebar from '@/components/Sidebar'
import HomePage from '@/components/HomePage'
import ProjectsPage from '@/components/ProjectsPage'
import MediaPage from '@/components/MediaPage'
import KnowledgePage from '@/components/KnowledgePage'
import AboutPage from '@/components/AboutPage'

const pages = {
  home: HomePage,
  projects: ProjectsPage,
  media: MediaPage,
  knowledge: KnowledgePage,
  about: AboutPage,
}

export default function Page() {
  const [activePage, setActivePage] = useState('home')

  const ActiveComponent = pages[activePage]

  return (
    <div className="flex min-h-screen">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />

      <main className="ml-72 flex-1 px-12 py-10 max-w-[1100px] min-h-screen">
        <AnimatePresence mode="wait">
          <ActiveComponent key={activePage} />
        </AnimatePresence>
      </main>
    </div>
  )
}
