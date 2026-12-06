import { useTranslation } from "react-i18next"
import { Link } from "react-router"
import { Languages } from "lucide-react"

import { Rao3Logo } from "@/components/Rao3Logo"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function NotFoundPage() {
  const { t, i18n } = useTranslation()
  const isEnglish = i18n.language.startsWith("en")

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-muted p-2 dark:bg-background sm:p-3">
      <header className="flex h-10 shrink-0 items-center px-1 sm:px-2">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <Rao3Logo size={34} />
            <span className="hidden font-heading text-lg font-semibold tracking-tight sm:inline">
              Read AO3
            </span>
          </Link>
          <div className="flex shrink-0 items-center gap-2">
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
              <SelectContent
                position="popper"
                side="bottom"
                align="end"
                sideOffset={6}
              >
                <SelectItem value="pt">Português</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      <main className="relative isolate mt-2 flex flex-1 items-center justify-center overflow-hidden rounded-[1.75rem] border border-border/70 bg-card shadow-sm sm:mt-3 sm:rounded-[2.5rem]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex justify-center"
        >
          <span className="translate-y-[26%] font-heading text-[11rem] leading-none font-semibold tracking-tight text-foreground/[0.12] [mask-image:linear-gradient(to_bottom,black_55%,transparent)] sm:text-[min(26rem,42vh)]">
            404
          </span>
        </div>
        <div className="mx-auto max-w-md -translate-y-10 px-6 py-12 text-center sm:-translate-y-24">
          <h1 className="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {t("notfound.title")}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t("notfound.body")}
          </p>
          <Button asChild className="mt-6">
            <Link to="/">{t("notfound.home")}</Link>
          </Button>
          <p className="mt-4 text-xs text-muted-foreground">
            <Link
              to="/privacidade"
              className="underline underline-offset-2 transition-colors hover:text-foreground"
            >
              {t("footer.privacy")}
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
