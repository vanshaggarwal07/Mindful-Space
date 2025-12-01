"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useLanguage } from "@/contexts/LanguageContext"
import { CheckCircle, Copy, Phone } from "lucide-react"
import { useState } from "react"

interface TollFreeModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TollFreeModal({ isOpen, onClose }: TollFreeModalProps) {
  const { t, language } = useLanguage()
  const [copied, setCopied] = useState(false)
  const tollFreeNumber = "123"

  const handleCopy = () => {
    navigator.clipboard.writeText(tollFreeNumber)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleCall = () => {
    window.location.href = `tel:${tollFreeNumber}`
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]" lang={language}>
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-2xl">{t("Toll Free Number") || "Toll-Free Support"}</DialogTitle>
              <DialogDescription>{t("DR-BOT") || "Available 24/7 for your mental wellness needs"}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-6">
          <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-8 text-center">
            <p className="text-sm text-muted-foreground mb-3">
              {t("home.callUs") || "Call us on"}
            </p>
            <p className="text-5xl font-bold text-primary tracking-wide mb-2">{tollFreeNumber}</p>
            <p className="text-sm text-muted-foreground">
              {t("IVF") || "IVF - Interactive Voice Facility"}
            </p>
          </div>

       

          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={handleCall}
              className="h-12 text-base gap-2 bg-green-600 hover:bg-green-700"
              size="lg"
            >
              <Phone className="h-4 w-4" />
              {t("Call Now") || "Call Now"}
            </Button>
            <Button
              onClick={handleCopy}
              variant="outline"
              className="h-12 text-base gap-2"
              size="lg"
            >
              {copied ? (
                <>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  {t("home.copied") || "Copied"}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {t("Copy Number") || "Copy"}
                </>
              )}
            </Button>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4 space-y-2">
            <p className="text-sm font-semibold text-blue-900 dark:text-blue-200">
              {t("Perks") || "Why call us?"}
            </p>
            <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
              <li>✓ {t("home.benefit1") || " counseling"}</li>
              <li>✓ {t("home.benefit2") || "24/7 availability"}</li>
              <li>✓ {t("home.benefit3") || "Trained mental health experts"}</li>
              <li>✓ {t("home.benefit4") || "Completely free and confidential"}</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={onClose}
            variant="outline"
            className="flex-1"
          >
            {t("Close") || "Close"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
