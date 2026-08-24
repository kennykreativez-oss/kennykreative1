import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Globe,
  TrendingUp,
  Palette,
  Smartphone,
  Search,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'
import { Preloader } from '@/components/Preloader'
import { CustomCursor } from '@/components/CustomCursor'
import { LiquidSculpture } from '@/components/LiquidSculpture'
import { TiltCard } from '@/components/TiltCard'
import { MagneticButton } from '@/components/MagneticButton'
import { Reveal } from '@/components/Reveal'
import { useCountUp } from '@/lib/useScrollFx'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const NAV_LINKS = [
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#studio' },
  { label: 'Process', href: '#process' },
]

const SERVICES = [
  {
    icon: Globe,
    title: 'Website Development',
    copy: 'Powerful digital experiences that represent your brand and convert visitors into customers.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    copy: 'Strategic campaigns engineered to put your brand in front of the right audience, every time.',
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    copy: 'Bold visual systems that make your brand impossible to scroll past.',
  },
  {
    icon: Smartphone,
    title: 'Social Media',
    copy: 'Content and rollout strategy built to grow an engaged, loyal online presence.',
  },
  {
    icon: Search,
    title: 'SEO & Growth',
    copy: 'Technical and content SEO that compounds — helping your brand get found and stay found.',
  },
]

const PROJECTS = [
  {
    name: 'Verdant Roastery',
    category: 'E-commerce · Brand',
    device: 'laptop' as const,
    from: '#8b5cf6',
    to: '#3f2a63',
  },
  {
    name: 'Nomad Supply Co.',
    category: 'Mobile App',
    device: 'phone' as const,
    from: '#ff7a3d',
    to: '#7a3a1f',
  },
  {
    name: 'Hearth Analytics',
    category: 'SaaS Dashboard',
    device: 'laptop' as const,
    from: '#f0abfc',
    to: '#4c1d95',
  },
  {
    name: 'Fable & Frame Studio',
    category: 'Portfolio Site',
    device: 'phone' as const,
    from: '#8b5cf6',
    to: '#ff7a3d',
  },
]

const PROCESS_STEPS = [
  { n: '01', title: 'Discover', copy: 'Understanding your brand, goals and vision from the inside out.' },
  { n: '02', title: 'Strategize', copy: 'Mapping the right direction and priorities for your project.' },
  { n: '03', title: 'Create', copy: 'Turning ideas into powerful, considered creative solutions.' },
  { n: '04', title: 'Grow', copy: 'Launching, measuring and optimizing your digital presence.' },
]

function HomePage() {
  return (
    <div className="relative">
      <Preloader />
      <CustomCursor />
      <div className="kk-grain" />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Portfolio />
        <About />
        <Stats />
        <Marquee reverse />
        <Process />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <a href="#top" data-cursor="TOP" className="font-display text-lg font-semibold tracking-tight">
          KENNY<span style={{ color: 'var(--kk-orange)' }}>.</span>KREATIVE
        </a>
        <nav className="hidden md:flex items-center gap-9 text-sm text-[color:var(--kk-ink-dim)]">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} data-cursor="GO" className="hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#cta"
          data-cursor="LET'S TALK"
          className="hidden md:inline-flex items-center gap-2 kk-glass px-5 py-2.5 text-sm font-medium"
        >
          Start a project <ArrowUpRight size={15} />
        </a>
        <button
          className="md:hidden text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden mx-4 mb-3 kk-glass px-6 py-6 flex flex-col gap-4 text-sm">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#cta" onClick={() => setOpen(false)} className="font-medium" style={{ color: 'var(--kk-orange)' }}>
            Start a project →
          </a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="top" className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden">
      <div
        className="kk-glow"
        style={{
          width: 600,
          height: 600,
          top: '-10%',
          left: '-10%',
          background: 'radial-gradient(circle, rgba(91,33,182,0.45), transparent 70%)',
          transform: `translateY(${scrollY * 0.08}px)`,
        }}
      />
      <div
        className="kk-glow"
        style={{
          width: 500,
          height: 500,
          bottom: '-14%',
          right: '0%',
          background: 'radial-gradient(circle, rgba(255,122,61,0.32), transparent 70%)',
          transform: `translateY(${scrollY * -0.05}px)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 items-center w-full">
        <div style={{ transform: `translateY(${scrollY * 0.06}px)` }}>
          <Reveal>
            <p className="text-xs tracking-[0.3em] uppercase text-[color:var(--kk-ink-dim)] mb-6">
              Creative &amp; Digital Solutions Studio
            </p>
          </Reveal>
          <h1 className="font-display font-bold leading-[0.98] text-[clamp(2.6rem,7vw,5.4rem)]">
            <Reveal delay={1}>
              <span className="block">WE HELP</span>
            </Reveal>
            <Reveal delay={2}>
              <span
                className="block"
                style={{
                  backgroundImage: 'linear-gradient(95deg, #efe6ff, var(--kk-purple) 45%, var(--kk-orange) 90%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                }}
              >
                BRANDS BUILD,
              </span>
            </Reveal>
            <Reveal delay={3}>
              <span className="block">GROW &amp; STAND OUT.</span>
            </Reveal>
          </h1>
          <Reveal delay={4}>
            <p className="mt-7 max-w-md text-[color:var(--kk-ink-dim)] text-lg leading-relaxed">
              A studio for brands who refuse to blend in — blending design, technology and
              strategy into digital experiences people remember.
            </p>
            <div className="mt-9 flex items-center gap-5">
              <MagneticButton className="rounded-full px-7 py-4 font-semibold text-[#17101f]" >
                <span
                  className="block rounded-full px-1"
                  style={{ background: 'linear-gradient(120deg, #ffd9b0, var(--kk-orange))' }}
                >
                  Start a project ↗
                </span>
              </MagneticButton>
              <a href="#work" data-cursor="SCROLL" className="text-sm text-[color:var(--kk-ink-dim)] underline-offset-4 hover:underline">
                See selected work
              </a>
            </div>
          </Reveal>
        </div>

        <div className="relative h-[420px] md:h-[560px]" style={{ transform: `translateY(${scrollY * -0.03}px)` }}>
          <LiquidSculpture />
        </div>
      </div>
    </section>
  )
}

function Marquee({ reverse = false }: { reverse?: boolean }) {
  const words = ['CREATE.', 'BUILD.', 'GROW.', 'INNOVATE.']
  const items = [...words, ...words]

  return (
    <div className="relative py-8 border-y border-white/5 overflow-hidden">
      <div
        className="kk-marquee-track font-display font-bold text-[clamp(2rem,6vw,4.5rem)] gap-16"
        style={{ animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {[...items, ...items].map((word, i) => (
          <span
            key={i}
            className="mr-16 shrink-0"
            style={{
              color: i % 2 === 0 ? 'var(--kk-ink)' : 'transparent',
              WebkitTextStroke: i % 2 === 0 ? undefined : '1.5px rgba(255,255,255,0.5)',
              opacity: 0.9,
            }}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}

function Services() {
  return (
    <section id="expertise" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-[color:var(--kk-ink-dim)] mb-4">What we do</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.6rem)] max-w-2xl leading-[1.02]">
            Our Expertise
          </h2>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <Reveal key={service.title} delay={((i % 4) as 0 | 1 | 2 | 3)}>
                <TiltCard className={`p-8 h-full ${i === 0 ? 'lg:col-span-2' : ''}`}>
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
                    style={{ background: 'linear-gradient(135deg, rgba(139,92,246,0.25), rgba(255,122,61,0.25))' }}
                  >
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">{service.title}</h3>
                  <p className="text-[color:var(--kk-ink-dim)] leading-relaxed">{service.copy}</p>
                </TiltCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function DeviceFrame({
  device,
  from,
  to,
  name,
}: {
  device: 'laptop' | 'phone'
  from: string
  to: string
  name: string
}) {
  const ref = useRef<HTMLDivElement | null>(null)

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    node.style.transform = `perspective(1000px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg)`
  }
  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
  }

  const screen = (
    <div
      className="w-full h-full rounded-[6px] overflow-hidden relative"
      style={{ background: `linear-gradient(155deg, ${from}, ${to})` }}
    >
      <div className="absolute top-0 inset-x-0 h-6 flex items-center gap-1.5 px-3 bg-black/20">
        <span className="w-2 h-2 rounded-full bg-white/40" />
        <span className="w-2 h-2 rounded-full bg-white/25" />
        <span className="w-2 h-2 rounded-full bg-white/25" />
      </div>
      <div className="absolute inset-0 pt-8 px-4 flex flex-col gap-2">
        <div className="h-3 w-2/3 rounded-full bg-white/25" />
        <div className="h-3 w-1/2 rounded-full bg-white/15" />
        <div className="mt-3 flex-1 rounded-xl bg-white/10" />
      </div>
    </div>
  )

  if (device === 'phone') {
    return (
      <div
        ref={ref}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="kk-laptop mx-auto"
        style={{ width: 190, height: 390 }}
      >
        <div className="w-full h-full rounded-[28px] border-[6px] border-[#1c1622] bg-[#0d0a13] p-1.5 shadow-2xl">
          {screen}
        </div>
      </div>
    )
  }

  return (
    <div ref={ref} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave} className="kk-laptop mx-auto w-full max-w-[360px]">
      <div className="rounded-t-xl border-[6px] border-b-0 border-[#1c1622] bg-[#0d0a13] p-1.5 aspect-[16/10]">
        {screen}
      </div>
      <div className="h-3 rounded-b-xl bg-[#1c1622] relative">
        <div className="absolute inset-x-[35%] top-0 h-full rounded-b-md bg-[#241c2c]" />
      </div>
      <p className="sr-only">{name} preview</p>
    </div>
  )
}

function Portfolio() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <Reveal>
              <p className="text-xs tracking-[0.3em] uppercase text-[color:var(--kk-ink-dim)] mb-4">Selected work</p>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.6rem)] leading-[1.02]">
                Projects we're proud of
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.name} delay={((i % 4) as 0 | 1 | 2 | 3)}>
              <TiltCard className="p-8 md:p-10 group" maxTilt={5}>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="font-display text-2xl font-semibold">{project.name}</h3>
                    <p className="text-sm text-[color:var(--kk-ink-dim)] mt-1">{project.category}</p>
                  </div>
                  <span
                    data-cursor="EXPLORE"
                    className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center transition-transform duration-500 group-hover:rotate-45"
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <DeviceFrame device={project.device} from={project.from} to={project.to} name={project.name} />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="studio" className="relative py-32 md:py-44 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 30%, rgba(139,92,246,0.22), transparent 55%), radial-gradient(circle at 80% 70%, rgba(255,122,61,0.18), transparent 55%)',
          animation: 'kk-drift 14s ease-in-out infinite',
        }}
      />
      <div className="relative max-w-5xl mx-auto px-6 md:px-10 text-center">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-[color:var(--kk-ink-dim)] mb-6">
            Creativity + Technology + Growth
          </p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display font-bold text-[clamp(2.2rem,6vw,4.2rem)] leading-[1.05]">
            Creativity meets strategy.
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="mt-8 text-lg md:text-xl text-[color:var(--kk-ink-dim)] leading-relaxed max-w-2xl mx-auto">
            Kenny Kreative is a creative and digital solutions studio helping businesses turn ideas
            into powerful digital experiences. We combine creativity, technology and strategy to
            build brands that stand out and solutions that deliver results.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function Stats() {
  const projects = useCountUp(20)
  const services = useCountUp(5)
  const commitment = useCountUp(100)

  const items = [
    { ...projects, suffix: '+', label: 'Projects completed' },
    { ...services, suffix: '+', label: 'Digital services' },
    { ...commitment, suffix: '%', label: 'Creative commitment' },
  ]

  return (
    <section className="relative py-24 md:py-32 border-y border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        {items.map((item) => (
          <div key={item.label} ref={item.ref}>
            <div className="font-display font-bold text-[clamp(3rem,7vw,5rem)] kk-stat-num">
              {item.value}
              {item.suffix}
            </div>
            <p className="mt-3 text-sm tracking-[0.2em] uppercase text-[color:var(--kk-ink-dim)]">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Process() {
  const { ref, visible } = ProcessObserver()

  return (
    <section id="process" className="relative py-28 md:py-36">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="text-xs tracking-[0.3em] uppercase text-[color:var(--kk-ink-dim)] mb-4">Our approach</p>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.6rem)] mb-16">How we create</h2>
        </Reveal>

        <div ref={ref} className="relative pl-[70px]">
          <div className="kk-process-line">
            <div className="kk-process-line-fill" style={{ transform: visible ? 'scaleY(1)' : 'scaleY(0)' }} />
          </div>
          <div className="flex flex-col gap-14">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.n} delay={((i % 4) as 0 | 1 | 2 | 3)} className="relative">
                <span
                  className="absolute -left-[70px] top-0 w-14 h-14 rounded-full flex items-center justify-center font-display font-semibold text-sm kk-glass"
                >
                  {step.n}
                </span>
                <h3 className="font-display text-2xl font-semibold mb-2">{step.title}</h3>
                <p className="text-[color:var(--kk-ink-dim)] leading-relaxed max-w-md">{step.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ProcessObserver() {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

function FinalCta() {
  return (
    <section id="cta" className="relative py-32 md:py-48 overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 'min(900px, 140vw)',
          height: 'min(900px, 140vw)',
          background:
            'radial-gradient(circle, rgba(139,92,246,0.45), rgba(255,122,61,0.25) 45%, transparent 72%)',
          filter: 'blur(60px)',
          animation: 'kk-pulse-glow 8s ease-in-out infinite',
        }}
      />
      <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
        <Reveal>
          <h2 className="font-display font-bold leading-[1.02] text-[clamp(2.4rem,7vw,5rem)]">
            <span className="block">Have an idea?</span>
            <span
              className="block"
              style={{
                backgroundImage: 'linear-gradient(95deg, #efe6ff, var(--kk-purple) 45%, var(--kk-orange) 90%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Let's make it
            </span>
            <span className="block">something amazing.</span>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <div className="mt-12 flex justify-center">
            <MagneticButton className="rounded-full px-9 py-5 font-display font-semibold text-lg text-[#17101f]">
              <span
                className="block rounded-full"
                style={{ background: 'linear-gradient(120deg, #ffd9b0, var(--kk-orange))' }}
              >
                Start a project ↗
              </span>
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-14">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[color:var(--kk-ink-dim)]">
        <span className="font-display text-white font-semibold">KENNY KREATIVE</span>
        <p>Smooth. Creative. Bold. Interactive. Futuristic.</p>
        <p>© 2026 Kenny Kreative Studio</p>
      </div>
    </footer>
  )
}
