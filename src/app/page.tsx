'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  ChevronDown, Code2, Database, Cloud, GitBranch, TestTube,
  Terminal, Cpu, Globe, Mail, Phone, Linkedin, Github,
  Sword, Shield, Zap, Flame, Eye, BookOpen, GraduationCap,
  Briefcase, Award, Star, ExternalLink, Menu, X, FolderGit2,
  Brain
} from 'lucide-react'

const GITHUB_BASE = 'https://github.com/rahmanmohd1108-lab'

// ─── SAFE IMAGE COMPONENT (never shows broken alt text) ───
function SafeImg({ src, alt, className, style, width, height, loading, fetchPriority, onError: onErrorProp }: {
  src: string
  alt: string
  className?: string
  style?: React.CSSProperties
  width?: number
  height?: number
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  onError?: () => void
}) {
  const [failed, setFailed] = useState(false)
  const [retryCount, setRetryCount] = useState(0)

  const handleError = useCallback(() => {
    if (retryCount < 2) {
      // Retry with cache-bust
      setRetryCount(prev => prev + 1)
    } else {
      setFailed(true)
    }
    onErrorProp?.()
  }, [retryCount, onErrorProp])

  if (failed) {
    return (
      <div
        className={className}
        style={{
          ...style,
          background: 'linear-gradient(135deg, #1a0533 0%, #0a0520 50%, #150a30 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <div className="flex flex-col items-center gap-1 opacity-40">
          <Eye className="w-6 h-6 text-purple-400" />
          <span className="text-[9px] text-purple-300 font-mono text-center px-2">{alt}</span>
        </div>
      </div>
    )
  }

  const srcWithRetry = retryCount > 0 ? `${src}${src.includes('?') ? '&' : '?'}_r=${retryCount}` : src

  return (
    <img
      src={srcWithRetry}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      className={className}
      style={style}
      onError={handleError}
      suppressHydrationWarning
    />
  )
}

// ─── NAVBAR ───────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const sections = ['Hero', 'About', 'Skills', 'Projects', 'Education', 'Experience', 'Contact']

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-purple-900/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollTo('hero')}
          >
            <SafeImg
              src="/images/logo.jpg"
              alt="MRB Logo"
              className="w-9 h-9 rounded-lg shadow-[0_0_15px_rgba(124,58,237,0.5)]"
            />
            <div className="flex flex-col">
              <span className="text-gradient-anime font-bold text-lg leading-tight">MRB</span>
              <span className="text-purple-500 text-[10px] font-mono leading-tight">{'// DEV'}</span>
            </div>
          </motion.div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {sections.map((s) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                className="px-3 py-2 text-sm text-gray-300 hover:text-purple-400 transition-colors relative group"
              >
                {s}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-purple-500 transition-all group-hover:w-full" />
              </button>
            ))}
            <a
              href={GITHUB_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-gray-300" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-purple-900/50"
          >
            {sections.map((s) => (
              <button
                key={s}
                onClick={() => scrollTo(s)}
                className="block w-full text-left px-6 py-3 text-gray-300 hover:text-purple-400 hover:bg-purple-900/20 transition-colors"
              >
                {s}
              </button>
            ))}
            <a
              href={GITHUB_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 text-gray-300 hover:text-purple-400 hover:bg-purple-900/20 transition-colors"
            >
              <Github className="w-5 h-5" /> GitHub Profile
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

// Deterministic pseudo-random to avoid hydration mismatch
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

// Pre-computed particle data (deterministic, no Math.random at render time)
// Reduced from 35 to 18 for performance - still looks great
const PARTICLE_DATA = Array.from({ length: 18 }, (_, i) => {
  const depth = 0.5 + seededRandom(i * 7 + 1) * 1.5
  return {
    left: 5 + seededRandom(i * 13 + 2) * 90,
    top: 5 + seededRandom(i * 17 + 3) * 90,
    size: 1.5 + seededRandom(i * 23 + 4) * 3 * depth,
    depth,
    color: i % 4 === 0 ? '#ef4444' : i % 4 === 1 ? '#f59e0b' : i % 4 === 2 ? '#3b82f6' : '#a78bfa',
    blur: depth > 1 ? 0 : 1,
    yTravel: -(30 * depth),
    xTravel: (seededRandom(i * 31 + 5) - 0.5) * 20,
    duration: 4 + seededRandom(i * 37 + 6) * 5,
    delay: seededRandom(i * 41 + 7) * 3,
    maxOpacity: 0.5 * depth,
  }
})

// ─── HERO SECTION (Lookism Characters Theme - 3D) ────────
function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const [hoveredChar, setHoveredChar] = useState<number | null>(null)

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    const cardFace = e.currentTarget.querySelector('.card-face') as HTMLElement
    if (cardFace) {
      cardFace.style.setProperty('--mouse-x', `${x}%`)
      cardFace.style.setProperty('--mouse-y', `${y}%`)
      // Interactive 3D tilt
      const rotateY = ((x - 50) / 50) * 15
      const rotateX = -((y - 50) / 50) * 10
      cardFace.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.05) translateZ(20px)`
    }
  }

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const cardFace = e.currentTarget.querySelector('.card-face') as HTMLElement
    if (cardFace) {
      cardFace.style.transform = ''
    }
  }

  const lookismCharacters = [
    {
      name: 'Gun Park',
      title: 'The Unbreakable',
      image: '/images/gun-park.jpg',
      imgPosition: 'center top',
      aura: 'char-aura-red',
      color: 'from-red-500 to-orange-600',
      borderColor: 'border-red-500/50',
      dialogue: 'I don\'t need a reason to fight. I just need someone to hit.',
      dialogueFull: 'I don\'t need a reason to fight. I just need someone to hit. That\'s what it means to be the strongest — you fight because you can, and you win because there\'s no other option.',
      stat: { label: 'Power', value: '∞', desc: 'Absolute Strength' },
    },
    {
      name: 'Daniel Park',
      title: 'The Transcendent',
      image: '/images/daniel-park.jpg',
      imgPosition: 'center top',
      aura: 'char-aura-blue',
      color: 'from-blue-500 to-cyan-600',
      borderColor: 'border-blue-500/50',
      dialogue: 'The weak have no right to choose how they die. But the strong forge their own destiny.',
      dialogueFull: 'The weak have no right to choose how they die. But the strong? The strong forge their own destiny with their fists. That\'s the law of this world. Two bodies, one soul — I\'ll surpass every limit.',
      stat: { label: 'Will', value: 'MAX', desc: 'Dual Identity' },
    },
    {
      name: 'Shingen Yamazaki',
      title: 'The Legend',
      image: '/images/shingen-yamazaki.jpg',
      imgPosition: 'center top',
      aura: 'char-aura-gold',
      color: 'from-yellow-500 to-amber-600',
      borderColor: 'border-yellow-500/50',
      dialogue: 'True strength isn\'t about defeating others. It\'s about conquering the weakness within yourself.',
      dialogueFull: 'True strength isn\'t about defeating others. It\'s about conquering the weakness within yourself. I\'ve lived a hundred years of battle, and every fight taught me the same lesson — the last enemy you face is always yourself.',
      stat: { label: 'Wisdom', value: '100', desc: 'Eternal Master' },
    },
    {
      name: 'Kim Gapriyong',
      title: 'The King of Seoul',
      image: '/images/kim-gapriyong.jpg',
      imgPosition: 'center top',
      aura: 'char-aura-purple',
      color: 'from-purple-500 to-violet-600',
      borderColor: 'border-purple-500/50',
      dialogue: 'This city is mine. Every street, every alley — they all bow to my will.',
      dialogueFull: 'This city is mine. Every street, every alley — they all bow to my will. You think power comes from fists alone? No. Real power is when your name alone makes the ground tremble. That\'s what it means to be king.',
      stat: { label: 'Domain', value: 'ALL', desc: 'Absolute Rule' },
    },
  ]

  return (
    <section id="hero" ref={ref} className="relative min-h-screen overflow-hidden particle-bg speed-lines-bg">
      {/* Parallax Background — Lookism Crew */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/lookism-crew.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/70 to-[#0a0520]" />
        {/* Impact flash overlay */}
        <div className="impact-flash" />
      </motion.div>

      {/* Animated energy rings */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {[30, 50, 70].map((size, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-500/10"
            style={{ width: `${size}%`, paddingBottom: `${size}%` }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.25, 0.1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Floating particles with depth (deterministic - no hydration mismatch) */}
      <div className="absolute inset-0 z-[2] overflow-hidden">
        {PARTICLE_DATA.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              filter: `blur(${p.blur}px)`,
            }}
            animate={{
              y: [0, p.yTravel, 0],
              x: [0, p.xTravel, 0],
              opacity: [0.1, p.maxOpacity, 0.1],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div style={{ opacity }} className="relative z-10 px-4 max-w-7xl mx-auto pt-24 sm:pt-32 pb-16">
        {/* Top: Profile intro */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="mb-6 inline-block"
          >
            <div className="relative inline-block">
              {/* Rotating aura ring around avatar */}
              <div className="absolute inset-0 rounded-full animate-rune-spin" style={{ margin: '-8px' }}>
                <div className="w-full h-full rounded-full border-2 border-dashed border-purple-500/40" />
              </div>
              <SafeImg
                src="/images/avatar.jpg"
                alt="Mohammed Rahiman Basha"
                width={144}
                height={144}
                fetchPriority="high"
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-purple-500/50 shadow-[0_0_30px_rgba(124,58,237,0.5)] object-cover animate-power-up"
              />
              <div className="absolute -bottom-2 -right-2 level-badge">S-Rank</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <p className="text-purple-400 font-mono text-sm mb-2 tracking-widest uppercase">
              {'< Software Engineer />'}
            </p>
          </motion.div>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-4"
          >
            <span className="text-gradient-fire">Mohammed</span>{' '}
            <span className="text-white">Rahiman</span>{' '}
            <span className="text-gradient-anime">Basha</span>
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-4"
          >
            Full-Stack Developer | Cloud Engineer | Open Source Contributor
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.8 }}
            className="flex flex-wrap gap-3 justify-center mb-6"
          >
            {['10+ GitHub Repos', '200+ DSA Problems', 'AWS Certified', '8.7 CGPA'].map((tag, i) => (
              <span key={i} className="px-3 py-1 text-xs font-mono bg-purple-900/30 border border-purple-800/40 rounded-full text-purple-300">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Lookism Character Cards — Enhanced 3D Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10"
        >
          {lookismCharacters.map((char, i) => (
            <motion.div
              key={char.name}
              initial={{ opacity: 0, y: 60, rotateX: -15 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 1 + i * 0.2, duration: 0.7, type: 'spring' }}
              className="lookism-char-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={(e) => {
                handleCardMouseLeave(e)
                setHoveredChar(null)
              }}
              onMouseEnter={() => setHoveredChar(i)}
            >
              <div className={`card-face relative rounded-2xl overflow-hidden ${char.aura} border-2 ${char.borderColor} bg-black/60 backdrop-blur-md`}>
                {/* Character image with shimmer - taller for better portrait crop */}
                <div className="relative h-60 sm:h-72 overflow-hidden char-image-shimmer">
                  <SafeImg
                    src={char.image}
                    alt={char.name}
                    width={600}
                    height={800}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : undefined}
                    className="w-full h-full object-cover transition-all duration-700 hover:scale-110 char-img-3d"
                    style={{ objectPosition: char.imgPosition }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

                  {/* Crack overlay on hover */}
                  <div className="lookism-crack-overlay" />

                  {/* Character name overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 z-[6]">
                    <div className="flex items-end justify-between">
                      <div>
                        <p className={`text-xs font-mono bg-gradient-to-r ${char.color} bg-clip-text text-transparent`}>
                          {char.title}
                        </p>
                        <p className="text-white font-bold text-sm sm:text-base drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{char.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-400">{char.stat.label}</p>
                        <p className={`text-sm font-bold bg-gradient-to-r ${char.color} bg-clip-text text-transparent`}>
                          {char.stat.value}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Hover energy burst rings */}
                  {hoveredChar === i && (
                    <>
                      <motion.div
                        initial={{ scale: 0.3, opacity: 0.9 }}
                        animate={{ scale: 2.5, opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full border-2 border-white/40 energy-burst-ring"
                      />
                      <motion.div
                        initial={{ scale: 0.2, opacity: 0.7 }}
                        animate={{ scale: 3, opacity: 0 }}
                        transition={{ duration: 1, delay: 0.15 }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-white/30 energy-burst-ring"
                      />
                    </>
                  )}
                </div>

                {/* Dialogue section */}
                <div className="p-3 sm:p-4 bg-gradient-to-b from-black/80 to-black/60">
                  <div className="relative pl-3 border-l-2 border-purple-500/50">
                    <p className="text-gray-300 text-[11px] sm:text-xs leading-relaxed italic">
                      &ldquo;{hoveredChar === i ? char.dialogueFull : char.dialogue}&rdquo;
                    </p>
                  </div>
                  <p className={`text-[10px] mt-2 font-mono bg-gradient-to-r ${char.color} bg-clip-text text-transparent`}>
                    — {char.name}, Lookism
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Crew banner image with Enhanced 3D parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="crew-banner-3d relative rounded-2xl overflow-hidden mb-10 shadow-[0_0_60px_rgba(124,58,237,0.3)]"
        >
          <div className="crew-banner-3d-inner relative h-56 sm:h-72 md:h-96">
            <SafeImg
              src="/images/lookism-crew.jpg"
              alt="Lookism Crew - Legendary Fighters"
              width={900}
              height={514}
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 via-transparent to-purple-900/20" />

            {/* Crew title overlay */}
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-red-400 text-xs font-mono tracking-widest uppercase">Legendary Fighters Assembled</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                <span className="text-gradient-fire">The Crew</span>{' '}
                <span className="text-white">That Rules Seoul</span>
              </h3>
              <p className="text-gray-300 text-sm max-w-xl">
                Gun Park. Daniel Park. Shingen Yamazaki. Kim Gapriyong. Four names that define the absolute hierarchy of power. When they move, the city trembles.
              </p>
            </div>

            {/* Animated energy lines overlay */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/60 to-transparent"
                animate={{ y: [0, 300, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0 }}
              />
              <motion.div
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent"
                animate={{ y: [0, 300, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              />
              <motion.div
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/60 to-transparent"
                animate={{ y: [0, 300, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 2 }}
              />
              {/* Purple diagonal energy slash */}
              <motion.div
                className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-purple-500/10 to-transparent"
                animate={{ opacity: [0, 0.4, 0], rotate: [45, 45, 45] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
              />
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 rounded-lg font-semibold hover:from-red-500 hover:via-purple-500 hover:to-blue-500 transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] flex items-center gap-2"
          >
            <FolderGit2 className="w-4 h-4" /> View My Grimoire
          </button>
          <a
            href={GITHUB_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-purple-500/50 rounded-lg font-semibold text-purple-300 hover:bg-purple-500/10 transition-all flex items-center gap-2"
          >
            <Github className="w-4 h-4" /> GitHub Profile
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="text-purple-400 w-8 h-8" />
      </motion.div>
    </section>
  )
}

// ─── ABOUT / STATS SECTION (Solo Leveling + Fighting) ────
function AboutSection() {
  const stats = [
    { label: 'Level', value: 'S-Rank', icon: Star, color: 'from-purple-500 to-violet-600' },
    { label: 'GitHub Repos', value: '10+', icon: Sword, color: 'from-cyan-500 to-blue-600' },
    { label: 'DSA Solved', value: '200+', icon: Zap, color: 'from-yellow-500 to-orange-600' },
    { label: 'CGPA', value: '8.7/10', icon: Shield, color: 'from-emerald-500 to-green-600' },
  ]

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0520] via-[#0d0830] to-[#0a0520]" />

      {/* Background image with overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/solo-leveling-fight.jpg)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 font-mono text-sm tracking-widest mb-2">SYSTEM WINDOW</p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-shadow">Arise.</span>{' '}
            <span className="text-white">Player Profile</span>
          </h2>
          <div className="anime-divider max-w-xs mx-auto" />
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="anime-card bg-black/40 backdrop-blur-sm border border-purple-900/30 rounded-xl p-6 text-center"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} mb-3`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* About text with Solo Leveling fight image */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="text-gradient-shadow">Shadow Monarch</span> of Code
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Software Engineer with strong full-stack development expertise and a solid grounding in data structures and algorithms, cloud computing (AWS), RESTful API design, and software testing. Experienced in building scalable applications with Node.js and React.js, managing relational and NoSQL databases, and applying clean Git workflows in Agile environments.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              I actively build and ship real-world projects — from LLM-powered code intelligence platforms to online compilers and mock exam systems. My GitHub showcases 10+ production-grade repositories with clean architecture and thorough documentation. I believe in writing code that not only works but scales, tests, and maintains itself.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              Adept at translating complex requirements into robust, well-tested solutions and continuously expanding technical depth across modern engineering practices. Every challenge is another dungeon to conquer, every bug another monster to slay.
            </p>

            <div className="anime-dialogue">
              <p className="text-purple-200 text-sm">
                &ldquo;I alone leveled up. While everyone else was sleeping, I was grinding. While they doubted, I was climbing. This power wasn&rsquo;t given — it was earned, one line of code at a time.&rdquo;
              </p>
              <p className="text-purple-500 text-xs mt-2 font-mono">— Sung Jin-Woo, Solo Leveling</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-xl overflow-hidden shadow-[0_0_40px_rgba(124,58,237,0.3)] h-[400px] sm:h-[500px]">
              <SafeImg
                src="/images/solo-leveling-fight.jpg"
                alt="Solo Leveling Shadow Monarch combat"
                width={600}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Level up overlay */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 border border-purple-500/30">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-purple-400 text-xs font-mono">PLAYER STATUS</span>
                    <span className="level-badge">LV. 97</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div>
                      <div className="text-xs text-gray-400">STR</div>
                      <div className="text-sm font-bold text-red-400">185</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">INT</div>
                      <div className="text-sm font-bold text-blue-400">210</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">AGI</div>
                      <div className="text-sm font-bold text-green-400">175</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">SEN</div>
                      <div className="text-sm font-bold text-purple-400">198</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── SKILLS SECTION (Solo Leveling Skill Tree) ───────────
function SkillsSection() {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Terminal,
      color: 'from-red-500 to-orange-500',
      skills: ['Python', 'Java', 'JavaScript', 'C', 'C++', 'SQL', 'HTML/CSS'],
      levels: [90, 85, 92, 75, 72, 88, 85],
    },
    {
      title: 'Frameworks & Libraries',
      icon: Code2,
      color: 'from-purple-500 to-violet-500',
      skills: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'WebSockets'],
      levels: [88, 90, 85, 92, 80],
    },
    {
      title: 'Databases',
      icon: Database,
      color: 'from-cyan-500 to-blue-500',
      skills: ['MongoDB', 'MySQL', 'PostgreSQL', 'Indexing', 'Schema Design'],
      levels: [87, 82, 80, 85, 83],
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      color: 'from-emerald-500 to-teal-500',
      skills: ['AWS EC2', 'AWS S3', 'AWS Lambda', 'AWS RDS', 'Git', 'GitHub'],
      levels: [85, 88, 82, 80, 90, 92],
    },
    {
      title: 'DSA & Testing',
      icon: Cpu,
      color: 'from-yellow-500 to-amber-500',
      skills: ['Arrays & Trees', 'Graphs & DP', 'Jest/PyTest', 'TDD', 'Sorting & Search'],
      levels: [88, 82, 85, 78, 90],
    },
    {
      title: 'AI & Tools',
      icon: Brain,
      color: 'from-pink-500 to-rose-500',
      skills: ['LLM Integration', 'OpenAPI/Swagger', 'VS Code', 'Agile/Scrum', 'Jupyter'],
      levels: [82, 80, 92, 88, 85],
    },
  ]

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0520] via-[#100835] to-[#0a0520]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 font-mono text-sm tracking-widest mb-2">SKILL TREE</p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-ice">Shadow</span>{' '}
            <span className="text-white">Arsenal</span>
          </h2>
          <div className="anime-divider max-w-xs mx-auto mb-6" />
          <div className="anime-dialogue max-w-lg mx-auto">
            <p className="text-purple-200 text-sm">
              &ldquo;Rise. Every skill I&rsquo;ve acquired, every technique I&rsquo;ve mastered — they are my shadow soldiers, ready to be summoned at will.&rdquo;
            </p>
            <p className="text-purple-500 text-xs mt-2 font-mono">— Sung Jin-Woo, Solo Leveling</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="anime-card bg-black/40 backdrop-blur-sm border border-purple-900/30 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r ${cat.color}`}>
                  <cat.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white">{cat.title}</h3>
              </div>

              <div className="space-y-3">
                {cat.skills.map((skill, j) => (
                  <div key={skill}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-300">{skill}</span>
                      <span className="text-purple-400 font-mono">{cat.levels[j]}%</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${cat.levels[j]}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + j * 0.1 }}
                        className={`h-full rounded-full bg-gradient-to-r ${cat.color} skill-bar`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PROJECTS SECTION (Black Clover Theme + Fight Images) ─
function ProjectsSection() {
  const projects = [
    {
      title: 'LLM-Powered Code Intelligence Platform',
      repo: 'LLM-Powered-Code-Intelligence-Platform',
      description:
        'An intelligent code analysis platform powered by Large Language Models that provides real-time code suggestions, vulnerability detection, and automated documentation generation. Built with a microservices architecture for scalability and integrates multiple LLM providers for comprehensive code understanding.',
      tech: ['Python', 'React.js', 'LLM APIs', 'FastAPI', 'Docker'],
      highlights: [
        'Real-time code analysis with LLM-powered suggestions',
        'Automated vulnerability detection and security scanning',
        'Microservices architecture with containerized deployments',
        'Multi-provider LLM integration for diverse code intelligence',
      ],
      color: 'from-violet-600 to-purple-700',
      grimoire: 'Grimoire of Intelligence',
      image: '/images/black-clover-fight.jpg',
    },
    {
      title: 'Code Master Pro',
      repo: 'Code_Master_Pro',
      description:
        'A comprehensive competitive coding platform featuring algorithmic challenges, real-time code execution, performance benchmarking, and detailed editorial solutions. Supports multiple programming languages with an integrated development environment and progress tracking dashboard.',
      tech: ['JavaScript', 'Node.js', 'React.js', 'MongoDB', 'Docker'],
      highlights: [
        'Multi-language real-time code execution engine',
        'Algorithmic challenges with detailed editorials',
        'Performance benchmarking and analytics dashboard',
        'Progress tracking with skill-based recommendations',
      ],
      color: 'from-orange-600 to-red-700',
      grimoire: 'Grimoire of Mastery',
      image: '/images/naruto-fight.jpg',
    },
    {
      title: 'AI Resume Generator',
      repo: 'Ai-Resume-Generator',
      description:
        'An AI-powered resume building application that analyzes job descriptions and generates tailored, ATS-optimized resumes. Features intelligent keyword extraction, professional template selection, and real-time content suggestions powered by natural language processing models.',
      tech: ['Python', 'NLP', 'React.js', 'Flask', 'OpenAI API'],
      highlights: [
        'AI-powered content generation tailored to job descriptions',
        'ATS-optimized resume formatting and keyword matching',
        'Multiple professional templates with live preview',
        'Intelligent skill extraction and gap analysis',
      ],
      color: 'from-cyan-600 to-blue-700',
      grimoire: 'Grimoire of Creation',
      image: '/images/solo-leveling-fight.jpg',
    },
    {
      title: 'Mock Exams Platform',
      repo: 'Mock-Exams-Platform',
      description:
        'A full-featured online examination platform supporting TCS NQT mock tests, competitive exam preparation, and adaptive testing. Includes timed assessments, instant score evaluation, detailed analytics, and performance comparison with peer benchmarks.',
      tech: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'React.js'],
      highlights: [
        'Timed mock exams with adaptive difficulty scaling',
        'Instant score evaluation with detailed analytics',
        'Peer benchmarking and performance tracking',
        'Question bank management with category tagging',
      ],
      color: 'from-emerald-600 to-teal-700',
      grimoire: 'Grimoire of Trials',
      image: '/images/lookism-fight.jpg',
    },
    {
      title: 'Online Compiler',
      repo: 'Online-compiler',
      description:
        'A web-based multi-language code compiler supporting real-time code execution with secure sandboxing. Features syntax highlighting, auto-completion, input/output handling, and execution time tracking. Supports C, C++, Java, Python, and JavaScript.',
      tech: ['Node.js', 'Docker', 'React.js', 'WebSockets', 'Redis'],
      highlights: [
        'Secure sandboxed execution for multiple languages',
        'Real-time output streaming via WebSockets',
        'Syntax highlighting and intelligent auto-completion',
        'Execution time and memory usage tracking',
      ],
      color: 'from-pink-600 to-rose-700',
      grimoire: 'Grimoire of Execution',
      image: '/images/cote-showdown.jpg',
    },
    {
      title: 'TCS NQT Mock Prep',
      repo: 'tcs-nqt-mock-prep',
      description:
        'A dedicated TCS National Qualifier Test preparation platform with topic-wise practice questions, previous year papers, sectional mock tests, and detailed performance analytics. Designed to help candidates systematically prepare for TCS NQT with structured study paths.',
      tech: ['JavaScript', 'React.js', 'Node.js', 'MongoDB', 'Chart.js'],
      highlights: [
        'Topic-wise practice with previous year TCS NQT papers',
        'Sectional mock tests with timed simulations',
        'Detailed performance analytics with weak area identification',
        'Structured study paths and progress tracking',
      ],
      color: 'from-indigo-600 to-blue-700',
      grimoire: 'Grimoire of Preparation',
      image: '/images/education-cote.jpg',
    },
    {
      title: 'Learntool',
      repo: 'Learntool',
      description:
        'An educational technology platform providing interactive learning tools, collaborative study features, and resource management for students and educators. Includes flashcard systems, spaced repetition, note-taking, and study group collaboration features.',
      tech: ['JavaScript', 'Node.js', 'React.js', 'PostgreSQL', 'WebSockets'],
      highlights: [
        'Interactive flashcards with spaced repetition algorithm',
        'Real-time collaborative study rooms via WebSockets',
        'Note-taking with rich text and code snippet support',
        'Study group management and resource sharing',
      ],
      color: 'from-amber-600 to-yellow-700',
      grimoire: 'Grimoire of Knowledge',
      image: '/images/projects-black-clover.jpg',
    },
    {
      title: 'TechViz',
      repo: 'techviz',
      description:
        'A technology visualization and analytics dashboard that renders interactive 3D data visualizations, technology trend analysis, and skill mapping. Features dynamic charts, real-time data feeds, and customizable widgets for tracking technology ecosystem trends.',
      tech: ['React.js', 'D3.js', 'Three.js', 'Node.js', 'Express.js'],
      highlights: [
        'Interactive 3D data visualization with Three.js',
        'Technology trend analysis with dynamic charting',
        'Real-time data feed integration and updates',
        'Customizable dashboard widgets and skill mapping',
      ],
      color: 'from-teal-600 to-cyan-700',
      grimoire: 'Grimoire of Vision',
      image: '/images/skills-solo-leveling.jpg',
    },
    {
      title: 'Portfolio',
      repo: 'Portfolio',
      description:
        'This very anime-themed portfolio website — a creative fusion of web development and manga aesthetics. Built with Next.js, TypeScript, and Tailwind CSS, featuring custom animations, AI-generated artwork, and immersive sections inspired by Lookism, Solo Leveling, Black Clover, COTE, and Naruto.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
      highlights: [
        'Anime-themed sections with iconic character dialogues',
        'AI-generated 3D artwork for each section',
        'Smooth Framer Motion scroll-triggered animations',
        'Fully responsive design with custom CSS effects',
      ],
      color: 'from-purple-600 to-violet-700',
      grimoire: 'Grimoire of Self',
      image: '/images/hero-lookism.jpg',
    },
    {
      title: 'Practice Coding Problems',
      repo: 'Practice-coding-Problems',
      description:
        'A curated collection of DSA practice problems covering arrays, linked lists, trees, graphs, dynamic programming, and binary search. Organized by difficulty and topic with detailed explanations, multiple solution approaches, and time/space complexity analysis for each problem.',
      tech: ['Python', 'Java', 'C++', 'Data Structures', 'Algorithms'],
      highlights: [
        'Curated problems organized by topic and difficulty',
        'Multiple solution approaches with complexity analysis',
        'Sliding window, two pointers, BFS/DFS patterns',
        'Dynamic programming and divide-and-conquer strategies',
      ],
      color: 'from-red-600 to-orange-700',
      grimoire: 'Grimoire of Logic',
      image: '/images/naruto-fight.jpg',
    },
  ]

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0520] via-[#0a1530] to-[#0a0520]" />

      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/black-clover-fight.jpg)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 font-mono text-sm tracking-widest mb-2">GRIMOIRE LIBRARY</p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-fire">Magic</span>{' '}
            <span className="text-white">Spells</span>
          </h2>
          <div className="anime-divider max-w-xs mx-auto mb-6" />
          <div className="anime-dialogue max-w-lg mx-auto">
            <p className="text-purple-200 text-sm">
              &ldquo;Surpass your limits! Right here, right now! That&rsquo;s what it means to be a Magic Knight! Never give up on your dreams, no matter how impossible they seem!&rdquo;
            </p>
            <p className="text-purple-500 text-xs mt-2 font-mono">— Asta, Black Clover</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.repo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="grimoire-card"
            >
              <div className="anime-card bg-black/40 backdrop-blur-sm border border-purple-900/30 rounded-xl overflow-hidden h-full flex flex-col">
                {/* Image header */}
                <div className="relative h-52 overflow-hidden">
                  <SafeImg
                    src={project.image}
                    alt={project.grimoire}
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <div className={`level-badge bg-gradient-to-r ${project.color}`}>
                      {project.grimoire}
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <a
                      href={`${GITHUB_BASE}/${project.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-sm rounded text-xs text-purple-300 hover:text-white hover:bg-purple-600/60 transition-colors"
                    >
                      <Github className="w-3 h-3" /> {project.repo}
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3 flex-1">
                    {project.description}
                  </p>

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-[11px] font-mono bg-purple-900/30 border border-purple-800/40 rounded text-purple-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-1.5">
                    {project.highlights.slice(0, 3).map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-xs text-gray-400">
                        <Flame className="w-3 h-3 text-orange-400 mt-0.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* GitHub link */}
                  <a
                    href={`${GITHUB_BASE}/${project.repo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center gap-2 text-sm text-purple-400 hover:text-purple-300 transition-colors font-mono"
                  >
                    <ExternalLink className="w-4 h-4" /> View on GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── EDUCATION SECTION (Classroom of the Elite Theme) ────
function EducationSection() {
  return (
    <section id="education" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0520] via-[#0d1035] to-[#0a0520]" />

      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/cote-showdown.jpg)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 font-mono text-sm tracking-widest mb-2">CLASSROOM RECORDS</p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-ice">Elite</span>{' '}
            <span className="text-white">Training</span>
          </h2>
          <div className="anime-divider max-w-xs mx-auto mb-6" />
          <div className="anime-dialogue max-w-lg mx-auto">
            <p className="text-purple-200 text-sm">
              &ldquo;In this world, it&rsquo;s the capable who survive. Those who can&rsquo;t adapt are eliminated. I simply chose to be on the side that survives.&rdquo;
            </p>
            <p className="text-purple-500 text-xs mt-2 font-mono">— Ayanokoji Kiyotaka, Classroom of the Elite</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* B.Tech */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="anime-card bg-black/40 backdrop-blur-sm border border-purple-900/30 rounded-xl overflow-hidden"
          >
            <div className="relative h-52 overflow-hidden">
              <SafeImg
                src="/images/cote-showdown.jpg"
                alt="Education - COTE Style"
                width={600}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute top-4 right-4 level-badge">Class A</div>
              <div className="absolute bottom-4 left-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-blue-400" />
                  <span className="text-blue-300 text-sm font-mono">BACHELOR OF TECHNOLOGY</span>
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-1">Computer Science & Engineering</h3>
              <p className="text-purple-400 text-sm mb-1">Vaagdevi College of Engineering, Warangal</p>
              <p className="text-gray-500 text-xs font-mono mb-4">Aug 2021 – May 2025</p>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">CGPA</span>
                    <span className="text-blue-400 font-bold">8.7 / 10.0</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '87%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 skill-bar"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Intermediate */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="anime-card bg-black/40 backdrop-blur-sm border border-purple-900/30 rounded-xl overflow-hidden"
          >
            <div className="relative h-52 overflow-hidden">
              <SafeImg
                src="/images/education-cote.jpg"
                alt="Education - Intermediate"
                width={900}
                height={514}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute top-4 right-4 level-badge bg-gradient-to-r from-blue-600 to-cyan-600">Class B</div>
              <div className="absolute bottom-4 left-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  <span className="text-cyan-300 text-sm font-mono">INTERMEDIATE (MPC)</span>
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-1">Mathematics, Physics & Chemistry</h3>
              <p className="text-purple-400 text-sm mb-1">T M Residential College, Warangal</p>
              <p className="text-gray-500 text-xs font-mono mb-4">July 2019 – April 2021</p>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Score</span>
                    <span className="text-cyan-400 font-bold">92%</span>
                  </div>
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '92%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2 }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 skill-bar"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-400" />
            Acquired Skills & Certifications
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'PCAP — Python', org: 'Cisco Network Academy', color: 'border-blue-500/50' },
              { name: 'Python Programming', org: 'GUVI', color: 'border-green-500/50' },
              { name: 'Data Analytics + Cloud', org: 'NextGen Employability', color: 'border-cyan-500/50' },
              { name: 'AWS Cloud Practitioner', org: 'In Progress (CLF-C02)', color: 'border-orange-500/50' },
            ].map((cert, i) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-black/30 border ${cert.color} rounded-lg p-4 hover:bg-black/50 transition-colors`}
              >
                <p className="text-white text-sm font-semibold">{cert.name}</p>
                <p className="text-gray-400 text-xs mt-1">{cert.org}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─── EXPERIENCE SECTION (Naruto Theme + Fight) ───────────
function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 overflow-hidden spiral-pattern">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0520] via-[#150a30] to-[#0a0520]" />

      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-10"
          style={{ backgroundImage: 'url(/images/naruto-fight.jpg)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 font-mono text-sm tracking-widest mb-2">NINJA CHRONICLES</p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-fire">Chunin</span>{' '}
            <span className="text-white">Missions</span>
          </h2>
          <div className="anime-divider max-w-xs mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, #f97316, #fbbf24, #f97316, transparent)' }} />
          <div className="anime-dialogue max-w-lg mx-auto" style={{ borderLeftColor: '#f97316' }}>
            <p className="text-orange-200 text-sm">
              &ldquo;I&rsquo;m not gonna run away, I never go back on my word! That&rsquo;s my nindo: my ninja way! Hard work is worthless for those that don&rsquo;t believe in themselves.&rdquo;
            </p>
            <p className="text-orange-500 text-xs mt-2 font-mono">— Naruto Uzumaki, Naruto</p>
          </div>
        </motion.div>

        {/* Experience card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="anime-card bg-black/40 backdrop-blur-sm border border-orange-900/30 rounded-xl overflow-hidden max-w-4xl mx-auto"
        >
          <div className="relative">
            <div className="h-60 sm:h-72 overflow-hidden">
              <SafeImg
                src="/images/naruto-fight.jpg"
                alt="Naruto fight - Experience"
                width={600}
                height={800}
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              <div className="absolute top-4 right-4">
                <div className="level-badge bg-gradient-to-r from-orange-500 to-red-500">Chunin Rank</div>
              </div>
              <div className="absolute bottom-4 left-6 right-6">
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase className="w-5 h-5 text-orange-400" />
                  <span className="text-orange-300 text-sm font-mono">S-RANK MISSION</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Software Development Engineer (Intern)</h3>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="text-orange-400 font-semibold">AICTE AWS Academy</span>
              <span className="text-gray-500">|</span>
              <span className="text-gray-400 text-sm font-mono">April 2024 – June 2024</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Cloud,
                  text: 'Designed and deployed cloud-native applications on AWS (EC2, S3, Lambda) with serverless architecture',
                  jutsu: 'Cloud Style: Serverless Formation',
                },
                {
                  icon: Cpu,
                  text: 'Developed ML pipelines using supervised and unsupervised learning algorithms for data analytics',
                  jutsu: 'Data Style: Algorithm Summoning',
                },
                {
                  icon: Globe,
                  text: 'Built RESTful APIs to integrate cloud services with API versioning and OpenAPI documentation',
                  jutsu: 'API Style: REST Binding',
                },
                {
                  icon: GitBranch,
                  text: 'Established Git workflows with feature branching, pull requests, and code reviews',
                  jutsu: 'Version Style: Branch Clone',
                },
                {
                  icon: TestTube,
                  text: 'Wrote unit and integration tests (PyTest) validating ML outputs and API endpoints',
                  jutsu: 'Test Style: Validation Seal',
                },
                {
                  icon: Zap,
                  text: 'Collaborated in Agile environment with sprint planning, stand-ups, and retrospectives',
                  jutsu: 'Team Style: Sprint Formation',
                },
              ].map((item, j) => (
                <motion.div
                  key={j}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: j * 0.1 }}
                  className="flex gap-3 p-3 rounded-lg bg-orange-950/20 border border-orange-900/20 hover:border-orange-800/40 transition-colors"
                >
                  <div className="shrink-0 w-8 h-8 rounded bg-orange-900/30 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-xs text-orange-500/80 font-mono mb-1">{item.jutsu}</p>
                    <p className="text-gray-300 text-sm">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─── CONTACT SECTION (Mixed Anime Theme) ─────────────────
function ContactSection() {
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0520] via-[#0d0830] to-[#050210]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-purple-400 font-mono text-sm tracking-widest mb-2">SUMMONING CIRCLE</p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient-anime">Let&rsquo;s</span>{' '}
            <span className="text-white">Connect</span>
          </h2>
          <div className="anime-divider max-w-xs mx-auto mb-8" />
        </motion.div>

        {/* Multi-anime dialogue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 gap-4 mb-12"
        >
          <div className="anime-dialogue text-left">
            <p className="text-purple-200 text-sm">
              &ldquo;When people are protecting something truly special to them, they truly can become... as strong as they can be.&rdquo;
            </p>
            <p className="text-purple-500 text-xs mt-2 font-mono">— Naruto Uzumaki, Naruto</p>
          </div>
          <div className="anime-dialogue text-left" style={{ borderLeftColor: '#06b6d4' }}>
            <p className="text-cyan-200 text-sm">
              &ldquo;The only ones who should kill are those who are prepared to be killed. I&rsquo;ll take on the world&rsquo;s hatred — that&rsquo;s my mission.&rdquo;
            </p>
            <p className="text-cyan-500 text-xs mt-2 font-mono">— Lelouch / COTE</p>
          </div>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {[
            { icon: Mail, label: 'Email', value: 'rahmanmohd1108@gmail.com', href: 'mailto:rahmanmohd1108@gmail.com', color: 'from-purple-500 to-violet-600' },
            { icon: Phone, label: 'Phone', value: '+91 96403 61108', href: 'tel:+919640361108', color: 'from-cyan-500 to-blue-600' },
            { icon: Linkedin, label: 'LinkedIn', value: 'LinkedIn Profile', href: '#', color: 'from-blue-500 to-indigo-600' },
            { icon: Github, label: 'GitHub', value: 'GitHub Profile', href: GITHUB_BASE, color: 'from-gray-500 to-gray-700' },
          ].map((contact, i) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="anime-card bg-black/40 backdrop-blur-sm border border-purple-900/30 rounded-xl p-6 text-center group cursor-pointer"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${contact.color} mb-3 group-hover:scale-110 transition-transform`}>
                <contact.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-white font-semibold text-sm mb-1">{contact.label}</p>
              <p className="text-gray-400 text-xs">{contact.value}</p>
            </motion.a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="anime-dialogue max-w-md mx-auto mb-8" style={{ borderLeftColor: '#f97316' }}>
            <p className="text-orange-200 text-sm">
              &ldquo;I don&rsquo;t care who I have to fight. If he rips my arms out, I&rsquo;ll kick him to death. If he rips my legs off, I&rsquo;ll bite him to death! I&rsquo;ll never give up!&rdquo;
            </p>
            <p className="text-orange-500 text-xs mt-2 font-mono">— Naruto Uzumaki</p>
          </div>

          <a
            href="mailto:rahmanmohd1108@gmail.com"
            className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 rounded-lg font-semibold text-white hover:from-purple-500 hover:via-violet-500 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_40px_rgba(124,58,237,0.6)]"
          >
            <Mail className="w-5 h-5" />
            Send a Raven
          </a>
        </motion.div>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────
function Footer() {
  return (
    <footer className="relative border-t border-purple-900/30 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SafeImg src="/images/logo.jpg" alt="MRB Logo" className="w-8 h-8 rounded-lg" />
            <p className="text-gray-400 text-sm">
              <span className="text-gradient-anime font-bold">MRB</span> — Crafted with the spirit of anime
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a href={GITHUB_BASE} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <div className="flex items-center gap-3 text-gray-500 text-xs">
              <span className="font-mono">Solo Leveling</span>
              <span>|</span>
              <span className="font-mono">Black Clover</span>
              <span>|</span>
              <span className="font-mono">Naruto</span>
              <span>|</span>
              <span className="font-mono">COTE</span>
              <span>|</span>
              <span className="font-mono">Lookism</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0520]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
