
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      className="mk-whatsapp-float"
      href="https://wa.me/917815898138"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact MEDHA KRUTHI on WhatsApp"
      title="Chat with MEDHA KRUTHI"
    >
      <MessageCircle />
      <span className="mk-whatsapp-label">
        Chat with us
      </span>
    </a>
  );
}
