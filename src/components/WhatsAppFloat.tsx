import { MessageCircle } from "lucide-react";

const WhatsAppFloat = () => (
  <a
    href="whatsapp://send?phone=24165037272"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Contacter sur WhatsApp"
    className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-gold text-accent-foreground flex items-center justify-center shadow-gold hover:scale-110 transition-smooth animate-pulse-gold"
  >
    <MessageCircle className="w-8 h-8" />
  </a>
);

export default WhatsAppFloat;
