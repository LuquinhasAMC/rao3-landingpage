import { useEffect } from "react"
import { BrowserRouter, Route, Routes } from "react-router"
import { useTranslation } from "react-i18next"

import { LandingPage } from "@/pages/LandingPage"
import { NotFoundPage } from "@/pages/NotFoundPage"

export function App() {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const isEnglish = i18n.language.startsWith("en")
    document.documentElement.lang = isEnglish ? "en" : "pt-BR"
    document.title = t("meta.title")
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("meta.description"))
  }, [t, i18n.language])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/recursos" element={<LandingPage />} />
        <Route path="/sobre" element={<LandingPage />} />
        <Route path="/privacidade" element={<LandingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
