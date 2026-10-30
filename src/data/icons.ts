import { type IconType } from "react-icons/lib"
import { FaGithub, FaLinkedinIn, FaTelegram, FaWhatsapp } from "react-icons/fa6"
import { Mail, Phone, type LucideIcon } from "lucide-react"

export const iconMap: Record<string, IconType | LucideIcon> = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
  telegram: FaTelegram,
  email: Mail,
  phone: Phone,
}
