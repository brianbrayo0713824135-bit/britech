import { MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "./Wizard";

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-whatsapp"
      href={buildWhatsappUrl("Hello BRITECH Technologies, I would like to discuss a project.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with BRITECH Technologies on WhatsApp"
    >
      <MessageCircle size={22} />
    </a>
  );
}