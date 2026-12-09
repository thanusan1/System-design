'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const saved = localStorage.getItem('sda-theme')
    const next = saved === 'dark'
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
  }, [])
  const toggle = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('sda-theme', next ? 'dark' : 'light')
  }
  return (
    <button onClick={toggle} className="grid size-10 place-items-center rounded-md border bg-[var(--surface)] text-[var(--muted)]" aria-label={`Use ${dark ? 'light' : 'dark'} mode`}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
