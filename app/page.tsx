'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const projects = [
  {
    title: 'Courtyard House',
    description:
      'A light-filled residence shaped by passive cooling, layered thresholds, and quiet material restraint.',
    image: '/images/pexels-mahmoud-zakariya-2154822140-35707772.jpg',
  },
  {
    title: 'Civic Studio',
    description:
      'An urban workspace with a disciplined structural grid, textured concrete, and generous public frontage.',
    image: '/images/pexels-brett-sayles-13173863.jpg',
  },
  {
    title: 'Urban Canopy',
    description:
      'A mixed-use concept balancing density and openness through shaded terraces, planted roofs, and clear circulation.',
    image: '/images/pexels-thomas-plets-1139798-5403840.jpg',
  },
  {
    title: 'Gallery Pavilion',
    description:
      'A calm cultural space using filtered daylight, axial movement, and a pared-back monochrome palette.',
    image: '/images/pexels-mohamed-b-2151113020-31592973-1.jpg',
  },
] as const

const revealViewport = { once: true, amount: 0.2 }

const revealTransition = {
  duration: 0.9,
  ease: 'easeOut' as const,
}

type SectionHeadingProps = {
  label: string
  title: string
  description?: string
}

function SectionHeading({ label, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-5">
      <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-zinc-500">
        {label}
      </p>
      <h2 className="max-w-3xl text-3xl font-light tracking-[-0.05em] text-zinc-950 sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-sm leading-8 text-zinc-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}

type ProjectCardProps = {
  title: string
  description: string
  image: string
  index: number
  reduceMotion: boolean
}

function ProjectCard({
  title,
  description,
  image,
  index,
  reduceMotion,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={{ ...revealTransition, delay: reduceMotion ? 0 : index * 0.15 }}
      className="group overflow-hidden border border-zinc-200/80 bg-white"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
        <motion.div
          whileHover={reduceMotion ? undefined : { scale: 1.08 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full w-full transition duration-500 ease-out group-hover:brightness-105"
        >
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent opacity-80" />
        <div className="absolute left-5 top-5 border border-white/40 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[0.35em] text-white backdrop-blur-sm">
          0{index + 1}
        </div>
      </div>
      <div className="space-y-3 p-6 sm:p-8">
        <h3 className="text-2xl font-light tracking-[-0.04em] text-zinc-950">
          {title}
        </h3>
        <p className="max-w-md text-sm leading-7 text-zinc-600 sm:text-base">
          {description}
        </p>
      </div>
    </motion.article>
  )
}

export default function Home() {
  const reduceMotion = useReducedMotion()
  const heroRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 120])

  return (
    <main className="min-h-screen overflow-x-hidden bg-stone-50 text-zinc-950 selection:bg-zinc-900 selection:text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-[42rem] bg-[radial-gradient(circle_at_top,rgba(24,24,27,0.08),transparent_58%)]" />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 sm:px-8 lg:px-12">
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">
          Architecture Portfolio
        </p>
        <nav className="hidden items-center gap-7 text-sm text-zinc-600 md:flex">
          <a className="transition-colors hover:text-zinc-950" href="#projects">
            Projects
          </a>
          <a className="transition-colors hover:text-zinc-950" href="#about">
            About
          </a>
          <a className="transition-colors hover:text-zinc-950" href="#contact">
            Contact
          </a>
        </nav>
      </header>

      <motion.section
        ref={heroRef}
        initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealViewport}
        transition={revealTransition}
        className="mx-auto w-full max-w-7xl px-6 pb-24 pt-4 sm:px-8 sm:pb-28 lg:px-12 lg:pb-36"
      >
        <div className="relative min-h-[calc(100vh-7rem)] overflow-hidden rounded-[2rem] border border-zinc-200/70 bg-white">
          <motion.div style={{ y: heroY }} className="absolute inset-0 will-change-transform">
            <video
              className="h-full w-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            >
              <source src="/videos/hero-background.mp4" type="video/mp4" />
            </video>
          </motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(250,250,249,0.92)_5%,rgba(250,250,249,0.72)_40%,rgba(250,250,249,0.22)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.55),transparent_48%)]" />

          <div className="relative z-10 grid min-h-[calc(100vh-7rem)] items-end gap-14 px-7 py-10 sm:px-10 sm:py-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(18rem,0.65fr)] lg:px-14 lg:py-14">
            <div className="space-y-8 self-center">
              <motion.p
                initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={revealTransition}
                className="text-[11px] font-medium uppercase tracking-[0.45em] text-zinc-500"
              >
                Ishika Kapoor
              </motion.p>
              <div className="space-y-6">
                <motion.h1
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={revealTransition}
                  className="max-w-5xl text-5xl font-light uppercase leading-[0.9] tracking-[-0.08em] text-zinc-950 sm:text-7xl md:text-8xl lg:text-[8rem]"
                >
                  Architecture for calm, context, and clarity.
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.3 }}
                  className="max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg"
                >
                  Architect | Sustainable Design | Urban Thinking
                </motion.p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ ...revealTransition, delay: reduceMotion ? 0 : 0.2 }}
              className="grid gap-6 border-t border-zinc-300/70 pt-8 text-sm text-zinc-700 sm:grid-cols-2 lg:grid-cols-1 lg:self-end lg:pl-10"
            >
              <p className="max-w-xs leading-7">
                Minimal spaces, rigorous systems, and material honesty define a
                practice focused on enduring environments.
              </p>
              <a
                href="#projects"
                className="inline-flex w-fit items-center gap-3 border-b border-zinc-900 pb-2 uppercase tracking-[0.28em] text-zinc-950 transition-opacity hover:opacity-70"
              >
                Explore Selected Work
              </a>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <motion.section
        id="projects"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealViewport}
        transition={revealTransition}
        className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
      >
        <div className="space-y-14">
          <SectionHeading
            label="Projects"
            title="Selected spaces shaped by discipline, light, and urban sensitivity."
            description="A focused collection of residential, civic, and cultural work composed through proportion, restraint, and environmental awareness."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                index={index}
                reduceMotion={!!reduceMotion}
                {...project}
              />
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        id="about"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealViewport}
        transition={revealTransition}
        className="mx-auto w-full max-w-7xl px-6 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
      >
        <div className="grid gap-12 border-t border-zinc-200 pt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionHeading
            label="About"
            title="Designing with precision, atmosphere, and long-term relevance."
          />
          <p className="max-w-2xl text-lg font-light leading-9 text-zinc-700 sm:text-xl">
            My approach is rooted in the belief that architecture should feel
            inevitable: responsive to climate, generous to people, and exact in
            its relationship to site. Each project begins with the grid, the
            light, and the life it needs to hold, then is refined until the
            experience feels quiet, useful, and deeply resolved.
          </p>
        </div>
      </motion.section>

      <motion.section
        id="contact"
        initial={{ opacity: 0, y: reduceMotion ? 0 : 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealViewport}
        transition={revealTransition}
        className="mx-auto w-full max-w-7xl px-6 pb-24 pt-24 sm:px-8 sm:pb-28 sm:pt-28 lg:px-12 lg:pb-36 lg:pt-36"
      >
        <div className="grid gap-12 border-t border-zinc-200 pt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionHeading
            label="Contact"
            title="Available for residential, public, and research-led collaborations."
          />
          <div className="space-y-6">
            <a
              href="mailto:hello@ishikakapoor.com"
              className="inline-block text-2xl font-light tracking-[-0.04em] text-zinc-950 transition-opacity hover:opacity-60 sm:text-4xl"
            >
              hello@ishikakapoor.com
            </a>
            <p className="max-w-lg text-sm leading-8 text-zinc-600 sm:text-base">
              Based in India, working across architecture, interiors, and urban
              research with a focus on thoughtful, enduring design.
            </p>
          </div>
        </div>
      </motion.section>
    </main>
  )
}
