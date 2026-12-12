const number = import.meta.env.VITE_WHATSAPP_NUMBER?.trim()
const whatsappUrl = /^[1-9]\d{6,14}$/.test(number ?? '') ? `https://wa.me/${number}` : null

export default function WhatsAppSupportLink({ className, children = 'Chat on WhatsApp' }) {
  if (!whatsappUrl) return null

  return <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}
