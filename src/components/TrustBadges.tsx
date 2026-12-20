import { BadgeCheck, Headset, HeartHandshake, ShieldCheck } from "lucide-react"
import { useTx } from "@/lib/store"

export default function TrustBadges({ className = "" }: { className?: string }) {
  const tx = useTx()
  return (
    <ul className={"grid grid-cols-2 gap-x-6 gap-y-6 " + className}>
      <li className="flex gap-3">
        <BadgeCheck className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
        <div><p className="text-sm font-semibold text-primary">{tx("trust.quality.title")}</p><p className="text-xs text-muted-foreground">{tx("trust.quality.text")}</p></div>
      </li>
      <li className="flex gap-3">
        <Headset className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
        <div><p className="text-sm font-semibold text-primary">{tx("trust.support.title")}</p><p className="text-xs text-muted-foreground">{tx("trust.support.text")}</p></div>
      </li>
      <li className="flex gap-3">
        <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
        <div><p className="text-sm font-semibold text-primary">{tx("trust.payment.title")}</p><p className="text-xs text-muted-foreground">{tx("trust.payment.text")}</p></div>
      </li>
      <li className="flex gap-3">
        <HeartHandshake className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
        <div><p className="text-sm font-semibold text-primary">{tx("trust.satisfaction.title")}</p><p className="text-xs text-muted-foreground">{tx("trust.satisfaction.text")}</p></div>
      </li>
    </ul>
  )
}
