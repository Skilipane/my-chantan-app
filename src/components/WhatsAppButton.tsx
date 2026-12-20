import { Icon } from "@iconify/react"
import { useTranslation } from 'react-i18next'

export default function WhatsAppButton() {
  const { t } = useTranslation()
  return (
    <a
      href="https://wa.me/212619147962"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("WhatsApp +212 619 147 962")}
      className="fixed bottom-5 end-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform duration-300 hover:scale-105"
    >
      <Icon icon="ic:baseline-whatsapp" className="h-8 w-8" />
    </a>
  )
}
