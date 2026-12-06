import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type WheelEvent as ReactWheelEvent,
} from "react"
import { Trans, useTranslation } from "react-i18next"
import { Link, NavLink, useLocation, useNavigate } from "react-router"
import {
  BookOpenText,
  House,
  Info,
  ShieldCheck,
  SquaresFour,
  TextAa,
  Translate,
  WifiSlash,
} from "@phosphor-icons/react"
import { Download, GitBranch, Languages, Menu, Star } from "lucide-react"
import {
  siCapacitor,
  siI18next,
  siReact,
  siReactrouter,
  siShadcnui,
  siTailwindcss,
  siTypescript,
  siVite,
} from "simple-icons"

import { Rao3Logo } from "@/components/Rao3Logo"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

const REPO_URL = "https://github.com/LuquinhasAMC/rao3-capacitor"
const RELEASES_URL = `${REPO_URL}/releases`
const LATEST_RELEASE_URL = `${REPO_URL}/releases/latest`
const ISSUES_URL = `${REPO_URL}/issues`
const REPO_API_URL = "https://api.github.com/repos/LuquinhasAMC/rao3-capacitor"
// Manter em sincronia com o version do package.json do rao3-capacitor.
const APP_VERSION = "1.0.2"

const NAV_PATHS = ["/", "/recursos", "/sobre", "/privacidade"]
// Mesma transição das telas do app: 320 ms, curva "emphasized", com blur e fade.
const SCREEN_EASE = "cubic-bezier(0.2, 0, 0, 1)"
const SCREEN_BLUR = 4
const SCREEN_FADE = 0.18

const AO3_URL = "https://archiveofourown.org/"
const OTW_URL = "https://www.transformativeworks.org/"
const OTW_DONATE_URL = "https://www.transformativeworks.org/donate"
const REACT_URL = "https://react.dev/"
const CAPACITOR_URL = "https://capacitorjs.com/"
const AUTHOR_URL = "https://github.com/LuquinhasAMC"

const LINK_CLASS =
  "text-foreground underline decoration-border underline-offset-2 transition-colors hover:decoration-foreground"

// Links usados dentro dos parágrafos traduzidos da tela Sobre.
const ABOUT_LINKS = {
  ao3: (
    <a
      href={AO3_URL}
      target="_blank"
      rel="noreferrer"
      className={LINK_CLASS}
    />
  ),
  otw: (
    <a
      href={OTW_URL}
      target="_blank"
      rel="noreferrer"
      className={LINK_CLASS}
    />
  ),
  donate: (
    <a
      href={OTW_DONATE_URL}
      target="_blank"
      rel="noreferrer"
      className={LINK_CLASS}
    />
  ),
  react: (
    <a
      href={REACT_URL}
      target="_blank"
      rel="noreferrer"
      className={LINK_CLASS}
    />
  ),
  capacitor: (
    <a
      href={CAPACITOR_URL}
      target="_blank"
      rel="noreferrer"
      className={LINK_CLASS}
    />
  ),
  author: (
    <a
      href={AUTHOR_URL}
      target="_blank"
      rel="noreferrer"
      className={LINK_CLASS}
    />
  ),
  repo: (
    <a
      href={REPO_URL}
      target="_blank"
      rel="noreferrer"
      className={LINK_CLASS}
    />
  ),
  issues: (
    <a
      href={ISSUES_URL}
      target="_blank"
      rel="noreferrer"
      className={LINK_CLASS}
    />
  ),
}

type RevealCardProps = {
  icon: ReactNode
  title: string
  body: string
  open: boolean
  onOpen: () => void
  onClose: () => void
  onToggle: () => void
  className?: string
}

// Mesmo cartão dos recursos: ícone recortado no canto, título central que sobe
// e encolhe, descrição aparecendo por baixo.
// Logotipos oficiais vindos do simple-icons (viewBox 24x24, monocromáticos).
function BrandIcon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false">
      <path d={path} fill="currentColor" />
    </svg>
  )
}

function RevealCard({
  icon,
  title,
  body,
  open,
  onOpen,
  onClose,
  onToggle,
  className,
}: RevealCardProps) {
  return (
    <div
      className={cn(
        "relative isolate flex min-h-[7rem] cursor-pointer flex-col items-center justify-center overflow-hidden p-5 text-center sm:min-h-[9.25rem] sm:p-8",
        className,
      )}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onOpen()
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") onClose()
      }}
      onClick={() => {
        if (!window.matchMedia("(hover: hover)").matches) onToggle()
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-3 -left-6 -z-10 rotate-6 text-foreground/[0.14] [&>svg:not([class*='size-'])]:size-32 sm:[&>svg:not([class*='size-'])]:size-36"
        style={{
          maskImage:
            "linear-gradient(to top right, black 35%, transparent 95%)",
        }}
      >
        {icon}
      </div>
      <h3
        className={cn(
          "absolute inset-x-4 top-1/2 mx-auto max-w-md origin-top -translate-y-1/2 text-center font-heading text-lg font-semibold tracking-tight transition-all duration-300 ease-out",
          open && "top-5 translate-y-0 scale-75",
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "max-w-md text-[13px] leading-relaxed text-muted-foreground transition-all duration-300 ease-out sm:text-sm",
          open ? "translate-y-6 opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        {body}
      </p>
    </div>
  )
}

export function LandingPage() {
  const { t, i18n } = useTranslation()
  const isEnglish = i18n.language.startsWith("en")
  const [stars, setStars] = useState<number | null>(null)
  const [openFeature, setOpenFeature] = useState<number | null>(null)
  const [openTechnology, setOpenTechnology] = useState<number | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isHome = pathname === "/"
  const screenIndex = Math.max(0, NAV_PATHS.indexOf(pathname))
  const viewportRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<Array<HTMLDivElement | null>>([])
  const offsetRef = useRef(screenIndex)
  const targetOffset = useRef(screenIndex)
  const smoothFrame = useRef(0)
  const lastFrameAt = useRef(0)
  const settleTimer = useRef(0)
  const wheelAccum = useRef(0)
  const wheelDir = useRef<1 | -1>(1)

  // Escreve a faixa direto no DOM: durante o gesto do mouse/dedo não há
  // re-render, como no arraste de abas do app.
  const applyOffset = useCallback((offset: number, animate: boolean) => {
    const strip = stripRef.current
    if (!strip) return
    strip.style.transition = animate
      ? `transform 320ms ${SCREEN_EASE}`
      : "none"
    strip.style.transform = `translate3d(0, ${(-offset * 100).toFixed(3)}%, 0)`
    panelRefs.current.forEach((panel, index) => {
      if (!panel) return
      panel.style.transition = animate
        ? `filter 320ms ${SCREEN_EASE}, opacity 320ms ${SCREEN_EASE}`
        : "none"
      const distance = Math.abs(offset - index)
      if (distance < 0.001 || distance > 0.999) {
        panel.style.filter = ""
        panel.style.opacity = ""
        return
      }
      const blur = Math.round(distance * SCREEN_BLUR * 2) / 2
      panel.style.filter = blur >= 0.5 ? `blur(${blur}px)` : ""
      panel.style.opacity = (1 - distance * SCREEN_FADE).toFixed(2)
    })
    offsetRef.current = offset
  }, [])

  // A roda do mouse entrega saltos discretos; perseguir o alvo quadro a quadro
  // deixa o gesto contínuo, como o dedo arrastando a faixa.
  const smoothTo = (target: number) => {
    targetOffset.current = target
    if (smoothFrame.current) return
    lastFrameAt.current = 0
    const step = (now: number) => {
      const current = offsetRef.current
      const goal = targetOffset.current
      const dt = lastFrameAt.current ? Math.min(64, now - lastFrameAt.current) : 16
      lastFrameAt.current = now
      const factor = 1 - Math.exp(-dt / 70)
      const next = current + (goal - current) * factor
      if (Math.abs(goal - next) < 0.002) {
        applyOffset(goal, false)
        smoothFrame.current = 0
        lastFrameAt.current = 0
        return
      }
      applyOffset(next, false)
      smoothFrame.current = requestAnimationFrame(step)
    }
    smoothFrame.current = requestAnimationFrame(step)
  }

  useEffect(() => {
    if (smoothFrame.current) {
      cancelAnimationFrame(smoothFrame.current)
      smoothFrame.current = 0
    }
    targetOffset.current = screenIndex
    applyOffset(screenIndex, true)
  }, [screenIndex, applyOffset])

  useEffect(() => {
    return () => {
      if (smoothFrame.current) cancelAnimationFrame(smoothFrame.current)
    }
  }, [])

  // A barra lateral só existe abaixo de md; ao alargar a janela, fecha.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)")
    const handle = () => {
      if (query.matches) setSidebarOpen(false)
    }
    handle()
    query.addEventListener("change", handle)
    return () => query.removeEventListener("change", handle)
  }, [])

  const canLeave = (dir: 1 | -1): boolean => {
    const panel = panelRefs.current[screenIndex]
    if (!panel) return true
    if (dir === 1) {
      return panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1
    }
    return panel.scrollTop <= 0
  }

  const settle = (dir: 1 | -1, progress: number) => {
    const target = screenIndex + dir
    if (progress > 0.3 && target >= 0 && target < NAV_PATHS.length) {
      navigate(NAV_PATHS[target])
      return
    }
    targetOffset.current = screenIndex
    applyOffset(screenIndex, true)
  }

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (sidebarOpen || Math.abs(event.deltaY) < 0.5) return
    const dir: 1 | -1 = event.deltaY > 0 ? 1 : -1
    const target = screenIndex + dir
    if (target < 0 || target >= NAV_PATHS.length || !canLeave(dir)) return
    if (wheelDir.current !== dir) {
      wheelDir.current = dir
      wheelAccum.current = 0
    }
    wheelAccum.current += Math.abs(event.deltaY)
    const height = event.currentTarget.clientHeight || 700
    const progress = Math.min(1, wheelAccum.current / (height * 0.6))
    smoothTo(screenIndex + dir * progress)
    window.clearTimeout(settleTimer.current)
    settleTimer.current = window.setTimeout(() => {
      wheelAccum.current = 0
      if (smoothFrame.current) {
        cancelAnimationFrame(smoothFrame.current)
        smoothFrame.current = 0
      }
      settle(dir, Math.abs(targetOffset.current - screenIndex))
    }, 160)
  }

  // O arraste vertical por toque precisa de listeners não-passivos: o React
  // registra touchmove como passivo e o navegador cancelaria o gesto assim que
  // começasse a rolar o painel. Aqui o gesto só é capturado quando o painel
  // já não pode rolar naquela direção; caso contrário, a rolagem nativa segue.
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    let startY = 0
    let progress = 0
    let tracking = false
    let active = false
    let dir: 1 | -1 = 1
    let panel: HTMLDivElement | null = null

    const canLeaveDirection = (direction: 1 | -1) => {
      const target = screenIndex + direction
      if (target < 0 || target >= NAV_PATHS.length) return false
      if (!panel) return true
      if (direction === 1) {
        return panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1
      }
      return panel.scrollTop <= 0
    }

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) {
        tracking = false
        return
      }
      startY = event.touches[0].clientY
      progress = 0
      tracking = true
      active = false
      panel = panelRefs.current[screenIndex] ?? null
    }

    const onTouchMove = (event: TouchEvent) => {
      if (!tracking || event.touches.length !== 1) return
      const dy = event.touches[0].clientY - startY
      if (!active) {
        if (Math.abs(dy) < 12) return
        dir = dy < 0 ? 1 : -1
        if (!canLeaveDirection(dir)) {
          tracking = false
          return
        }
        active = true
      }
      event.preventDefault()
      const height = viewport.clientHeight || 700
      progress = Math.min(1, Math.abs(dy) / (height * 0.9))
      applyOffset(screenIndex + dir * progress, false)
    }

    const onTouchEnd = () => {
      if (!tracking) return
      tracking = false
      if (!active) return
      active = false
      const target = screenIndex + dir
      if (progress > 0.28 && target >= 0 && target < NAV_PATHS.length) {
        navigate(NAV_PATHS[target])
        return
      }
      targetOffset.current = screenIndex
      applyOffset(screenIndex, true)
    }

    viewport.addEventListener("touchstart", onTouchStart, { passive: true })
    viewport.addEventListener("touchmove", onTouchMove, { passive: false })
    viewport.addEventListener("touchend", onTouchEnd, { passive: true })
    viewport.addEventListener("touchcancel", onTouchEnd, { passive: true })

    return () => {
      viewport.removeEventListener("touchstart", onTouchStart)
      viewport.removeEventListener("touchmove", onTouchMove)
      viewport.removeEventListener("touchend", onTouchEnd)
      viewport.removeEventListener("touchcancel", onTouchEnd)
    }
  }, [applyOffset, navigate, screenIndex])

  useEffect(() => {
    let alive = true
    fetch(REPO_API_URL, { headers: { Accept: "application/vnd.github+json" } })
      .then((response) => (response.ok ? response.json() : null))
      .then((repo: { stargazers_count?: number } | null) => {
        if (alive && typeof repo?.stargazers_count === "number") {
          setStars(repo.stargazers_count)
        }
      })
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [])

  const features = [
    {
      icon: WifiSlash,
      title: t("features.offline_title"),
      body: t("features.offline_body"),
    },
    {
      icon: Translate,
      title: t("features.translation_title"),
      body: t("features.translation_body"),
    },
    {
      icon: BookOpenText,
      title: t("features.library_title"),
      body: t("features.library_body"),
    },
    {
      icon: TextAa,
      title: t("features.reading_title"),
      body: t("features.reading_body"),
    },
  ]

  const technologies = [
    { icon: siReact.path, title: "React", body: t("about.tech.react") },
    {
      icon: siCapacitor.path,
      title: "Capacitor",
      body: t("about.tech.capacitor"),
    },
    {
      icon: siTypescript.path,
      title: "TypeScript",
      body: t("about.tech.typescript"),
    },
    { icon: siVite.path, title: "Vite", body: t("about.tech.vite") },
    {
      icon: siTailwindcss.path,
      title: "Tailwind CSS",
      body: t("about.tech.tailwind"),
    },
    {
      icon: siShadcnui.path,
      title: "shadcn/ui",
      body: t("about.tech.shadcn"),
    },
    {
      icon: siReactrouter.path,
      title: "React Router",
      body: t("about.tech.router"),
    },
    { icon: siI18next.path, title: "i18next", body: t("about.tech.i18n") },
  ]

  const credits = [
    {
      role: t("about.credits.design"),
      name: "LuquinhasAMC",
      href: AUTHOR_URL,
    },
    {
      role: t("about.credits.dev"),
      name: "LuquinhasAMC · IA",
      href: AUTHOR_URL,
    },
    {
      role: t("about.credits.content"),
      name: "Archive of Our Own",
      href: AO3_URL,
    },
    {
      role: t("about.credits.donations"),
      name: "Organization for Transformative Works",
      href: OTW_DONATE_URL,
    },
    { role: t("about.credits.framework"), name: "React", href: REACT_URL },
    {
      role: t("about.credits.native"),
      name: "Capacitor",
      href: CAPACITOR_URL,
    },
    { role: t("about.credits.build"), name: "Vite", href: "https://vite.dev/" },
    {
      role: t("about.credits.styles"),
      name: "Tailwind CSS",
      href: "https://tailwindcss.com/",
    },
    {
      role: t("about.credits.components"),
      name: "shadcn/ui",
      href: "https://ui.shadcn.com/",
    },
    {
      role: t("about.credits.icons"),
      name: "Lucide",
      href: "https://lucide.dev/",
    },
    {
      role: t("about.credits.state"),
      name: "Zustand",
      href: "https://zustand.docs.pmnd.rs/",
    },
    {
      role: t("about.credits.router"),
      name: "React Router",
      href: "https://reactrouter.com/",
    },
    {
      role: t("about.credits.i18n"),
      name: "i18next",
      href: "https://www.i18next.com/",
    },
    {
      role: t("about.credits.translate"),
      name: "Google ML Kit",
      href: "https://developers.google.com/ml-kit/language/translation",
    },
    {
      role: t("about.credits.parser"),
      name: "Cheerio",
      href: "https://cheerio.js.org/",
    },
    {
      role: t("about.credits.http"),
      name: "Axios",
      href: "https://axios-http.com/",
    },
    {
      role: t("about.credits.sanitize"),
      name: "DOMPurify",
      href: "https://github.com/cure53/DOMPurify",
    },
    {
      role: t("about.credits.font"),
      name: "Roboto",
      href: "https://fonts.google.com/specimen/Roboto",
    },
    {
      role: t("about.credits.tests"),
      name: "Vitest",
      href: "https://vitest.dev/",
    },
    {
      role: t("about.credits.toast"),
      name: "Sonner",
      href: "https://sonner.emilkowal.ski/",
    },
  ]

  const navItems = [
    { to: "/", label: t("nav.home"), icon: House },
    { to: "/recursos", label: t("nav.features"), icon: SquaresFour },
    { to: "/sobre", label: t("nav.about"), icon: Info },
    {
      to: "/privacidade",
      label: t("nav.privacy"),
      icon: ShieldCheck,
    },
  ]

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-muted p-2 dark:bg-background sm:p-3">
      {/* TopBar faz parte da interface, mas fica fora da cápsula. */}
      <header className="flex h-10 shrink-0 items-center px-1 sm:px-2">
        <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <span className="pointer-events-none absolute inset-x-0 text-center font-heading text-sm font-semibold tracking-tight md:hidden">
            {navItems[screenIndex]?.label}
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={t("nav.open_menu")}
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen((open) => !open)}
            >
              <Menu className="size-5" />
            </Button>
            <a href="/" className="flex shrink-0 items-center gap-2.5">
              <Rao3Logo size={34} />
              <span className="hidden font-heading text-lg font-semibold tracking-tight sm:inline">
                Read AO3
              </span>
            </a>
          </div>

          <nav className="hidden items-center gap-1 text-sm md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                aria-label={item.label}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 transition-colors sm:px-3",
                    isActive
                      ? "bg-foreground/10 font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )
                }
              >
                <item.icon aria-hidden weight="fill" className="size-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {isHome ? null : (
              <Button size="sm" asChild>
                <a
                  href={LATEST_RELEASE_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t("nav.download")}
                >
                  <Download />
                  <span className="hidden min-[460px]:inline">
                    {t("nav.download")}
                  </span>
                </a>
              </Button>
            )}
            <Select
              value={isEnglish ? "en" : "pt"}
              onValueChange={(value) => void i18n.changeLanguage(value)}
            >
              <SelectTrigger
                size="sm"
                aria-label={t("nav.switch_language")}
                className="gap-1.5 border-transparent bg-transparent px-2.5 hover:bg-muted [&>svg:last-child]:hidden"
              >
                <Languages className="size-4" />
                <SelectValue>{isEnglish ? "EN" : "PT"}</SelectValue>
              </SelectTrigger>
              <SelectContent position="popper" side="bottom" align="end" sideOffset={6}>
                <SelectItem value="pt">Português</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Cápsula fixa que preenche a interface; o conteúdo rola dentro dela. */}
      <div className="relative mt-2 flex-1 sm:mt-3">
        <aside
          className={cn(
            "absolute inset-y-0 -left-2 z-20 w-[55%] bg-muted pr-3 pl-4 transition-transform duration-300 ease-out md:hidden md:-left-3 dark:bg-background",
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-[calc(100%+1rem)]",
          )}
        >
          <nav className="flex h-full flex-col items-center justify-center gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex w-full items-center justify-start gap-2.5 rounded-xl px-5 py-3 text-left text-base transition-colors",
                    isActive
                      ? "bg-foreground/10 font-medium text-foreground"
                      : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
                  )
                }
              >
                <item.icon aria-hidden weight="fill" className="size-5" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <div
          className={cn(
            "relative h-full overflow-hidden transition-transform duration-300 ease-out",
            sidebarOpen && "translate-x-[55%] md:translate-x-0",
          )}
        >
          <div
            ref={viewportRef}
            onWheel={handleWheel}
            className="relative h-full touch-pan-y overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-sm [container-type:size] sm:rounded-[2.5rem]"
            inert={sidebarOpen ? true : undefined}
          >
            <div
              ref={stripRef}
              className="absolute inset-0 [will-change:transform]"
            >
              <div
                ref={(element) => {
                  panelRefs.current[0] = element
                }}
                className="absolute inset-x-0 h-full overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{ top: "0%" }}
                aria-hidden={screenIndex !== 0}
                inert={screenIndex !== 0 ? true : undefined}
              >
                <section className="relative isolate flex min-h-[100cqh] flex-col justify-center overflow-hidden px-6 py-16 sm:px-10 lg:py-24">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex justify-center"
              >
                <Rao3Logo
                  size={960}
                  viewBox="250 114 580 851"
                  className="aspect-[580/851] h-[118cqh]! w-auto! rotate-6 text-foreground/[0.12] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] translate-y-[15%]"
                />
              </div>
              <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
                <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance [text-shadow:0_1px_3px_rgb(0_0_0/0.15)] sm:text-5xl lg:text-6xl">
                  {t("hero.title")}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground [text-shadow:0_1px_2px_rgb(0_0_0/0.12)] sm:text-lg">
                  {t("hero.body")}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <Button size="lg" asChild className="h-auto min-w-[250px] gap-3 px-5 py-2.5">
                    <a href={LATEST_RELEASE_URL} target="_blank" rel="noreferrer">
                      <Download className="size-5" />
                      <span className="flex flex-col items-start leading-tight">
                        <span className="text-[15px] font-semibold">
                          {t("hero.download")}
                        </span>
                        <span className="mt-0.5 text-[11px] font-normal opacity-80">
                          {t("hero.version", { version: APP_VERSION })}
                        </span>
                      </span>
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="h-auto min-w-[250px] gap-3 px-5 py-2.5"
                  >
                    <a href={REPO_URL} target="_blank" rel="noreferrer">
                      <GitBranch className="size-5" />
                      <span className="flex flex-col items-start leading-tight">
                        <span className="text-[15px] font-semibold">
                          {t("hero.repo")}
                        </span>
                        <span className="mt-0.5 flex min-h-3 items-center gap-1 text-[11px] font-normal opacity-80">
                          {stars !== null ? (
                            <>
                              <Star className="size-3" />
                              {t("hero.stars", { count: stars })}
                            </>
                          ) : null}
                        </span>
                      </span>
                    </a>
                  </Button>
                </div>
              </div>
                </section>
              </div>

              <div
                ref={(element) => {
                  panelRefs.current[1] = element
                }}
                className="absolute inset-x-0 h-full overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{ top: "100%" }}
                aria-hidden={screenIndex !== 1}
                inert={screenIndex !== 1 ? true : undefined}
              >
                <section
                  id="features"
                  className="flex min-h-[100cqh] flex-col justify-center px-6 py-10 sm:px-10 sm:py-16"
                >
              <div className="mx-auto w-full max-w-3xl">
                <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  {t("features.title")}
                </h2>
                <p className="mt-3 max-w-2xl text-muted-foreground">
                  {t("features.body")}
                </p>
                <div className="mt-6 grid overflow-hidden rounded-2xl border border-border bg-card sm:mt-10 sm:grid-cols-2">
                  {features.map(({ icon: Icon, title, body }, index) => (
                    <RevealCard
                      key={title}
                      icon={<Icon weight="fill" />}
                      title={title}
                      body={body}
                      open={openFeature === index}
                      onOpen={() => setOpenFeature(index)}
                      onClose={() =>
                        setOpenFeature((current) =>
                          current === index ? null : current,
                        )
                      }
                      onToggle={() =>
                        setOpenFeature((current) =>
                          current === index ? null : index,
                        )
                      }
                      className={cn(
                        index === 0 && "border-b border-border sm:border-r",
                        index === 1 && "border-b border-border",
                        index === 2 && "border-b border-border sm:border-r",
                      )}
                    />
                  ))}
                </div>
              </div>
                </section>
              </div>

              <div
                ref={(element) => {
                  panelRefs.current[2] = element
                }}
                className="absolute inset-x-0 h-full overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{ top: "200%" }}
                aria-hidden={screenIndex !== 2}
                inert={screenIndex !== 2 ? true : undefined}
              >
                <section
                  id="about"
                  className="flex min-h-[100cqh] flex-col justify-start px-6 py-14 sm:px-10 sm:py-16"
                >
              <div className="mx-auto w-full max-w-3xl">
                <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  {t("about.title")}
                </h2>
                <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
                  <p>
                    <Trans i18nKey="about.p1" components={ABOUT_LINKS} />
                  </p>
                  <p>
                    <Trans i18nKey="about.p2" components={ABOUT_LINKS} />
                  </p>
                  <p className="text-sm">
                    <Trans i18nKey="about.note" components={ABOUT_LINKS} />
                  </p>
                </div>

                <h3 className="mt-12 font-heading text-2xl font-semibold tracking-tight sm:mt-16">
                  {t("about.tech_title")}
                </h3>
                <div className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:mt-6 sm:grid-cols-2">
                  {technologies.map(({ icon, title, body }, index) => (
                    <RevealCard
                      key={title}
                      icon={<BrandIcon path={icon} />}
                      title={title}
                      body={body}
                      open={openTechnology === index}
                      onOpen={() => setOpenTechnology(index)}
                      onClose={() =>
                        setOpenTechnology((current) =>
                          current === index ? null : current,
                        )
                      }
                      onToggle={() =>
                        setOpenTechnology((current) =>
                          current === index ? null : index,
                        )
                      }
                      className="bg-card"
                    />
                  ))}
                </div>

                <h3 className="mt-12 font-heading text-2xl font-semibold tracking-tight sm:mt-16">
                  {t("about.credits_title")}
                </h3>
                <ul className="mt-5 space-y-2 text-sm sm:mt-6">
                  {credits.map(({ role, name, href }) => (
                    <li
                      key={role}
                      className="flex flex-col gap-x-4 sm:grid sm:grid-cols-[13rem_1fr]"
                    >
                      <span className="text-muted-foreground">{role}</span>
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="w-fit text-foreground/90 underline-offset-2 transition-colors hover:text-foreground hover:underline"
                      >
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
                </section>
              </div>

              <div
                ref={(element) => {
                  panelRefs.current[3] = element
                }}
                className="absolute inset-x-0 h-full overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                style={{ top: "300%" }}
                aria-hidden={screenIndex !== 3}
                inert={screenIndex !== 3 ? true : undefined}
              >
                <section
                  id="privacy"
                  className="flex min-h-[100cqh] flex-col justify-start px-6 py-14 sm:px-10 sm:py-16"
                >
              <div className="mx-auto w-full max-w-3xl">
                <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  {t("privacy.title")}
                </h2>
                <p className="mt-2 text-xs text-muted-foreground">
                  {t("privacy.updated")}
                </p>
                <p className="mt-5 leading-relaxed text-muted-foreground">
                  {t("privacy.intro")}
                </p>

                <h3 className="mt-10 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                  {t("privacy.s1_title")}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {t("privacy.s1")}
                </p>

                <h3 className="mt-8 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                  {t("privacy.s2_title")}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {t("privacy.s2_intro")}
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed text-muted-foreground">
                  <li>{t("privacy.s2_l1")}</li>
                  <li>{t("privacy.s2_l2")}</li>
                  <li>{t("privacy.s2_l3")}</li>
                  <li>{t("privacy.s2_l4")}</li>
                </ul>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {t("privacy.s2_outro")}
                </p>

                <h3 className="mt-8 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                  {t("privacy.s3_title")}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {t("privacy.s3_intro")}
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 leading-relaxed text-muted-foreground">
                  <li>
                    <Trans i18nKey="privacy.s3_l1" components={ABOUT_LINKS} />
                  </li>
                  <li>
                    <Trans i18nKey="privacy.s3_l2" components={ABOUT_LINKS} />
                  </li>
                  <li>{t("privacy.s3_l3")}</li>
                </ul>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {t("privacy.s3_outro")}
                </p>

                <h3 className="mt-8 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                  {t("privacy.s4_title")}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {t("privacy.s4")}
                </p>

                <h3 className="mt-8 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                  {t("privacy.s5_title")}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {t("privacy.s5")}
                </p>

                <h3 className="mt-8 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                  {t("privacy.s6_title")}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  <Trans i18nKey="privacy.s6" components={ABOUT_LINKS} />
                </p>

                <h3 className="mt-8 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                  {t("privacy.s7_title")}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  <Trans i18nKey="privacy.s7" components={ABOUT_LINKS} />
                </p>
              </div>
                </section>
              </div>
            </div>
          </div>
          <div
            aria-hidden
            onClick={() => setSidebarOpen(false)}
            className={cn(
              "absolute inset-0 rounded-[1.75rem] bg-black/45 opacity-0 transition-opacity duration-300 ease-out sm:rounded-[2.5rem]",
              sidebarOpen
                ? "max-md:cursor-pointer max-md:opacity-100"
                : "pointer-events-none",
            )}
          />
        </div>
      </div>

      <footer className="mt-2 shrink-0 px-1 sm:mt-3 sm:px-2">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            {t("footer.releases")}
          </a>
          <a
            href={ISSUES_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            {t("footer.issues")}
          </a>
          <Link
            to="/privacidade"
            className="transition-colors hover:text-foreground"
          >
            {t("footer.privacy")}
          </Link>
        </div>
      </footer>
    </div>
  )
}
