"use client"

import { useTranslation } from "react-i18next"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const { i18n } = useTranslation()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const htmlElement = document.documentElement
    htmlElement.dir = i18n.language === "ar" ? "rtl" : "ltr"
    htmlElement.lang = i18n.language
  }, [i18n.language])

  if (!mounted) return null

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang)
    const htmlElement = document.documentElement
    htmlElement.dir = lang === "ar" ? "rtl" : "ltr"
    htmlElement.lang = lang
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Globe className="h-5 w-5" />
          <span className="sr-only">Toggle language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={i18n.language === "ar" ? "start" : "end"}>
        <DropdownMenuItem onClick={() => handleLanguageChange("en")}>English</DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleLanguageChange("ar")}>العربية</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
