
import { ArrowUpRight, Phone } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/917815898138?text=Hello%20MEDHA%20KRUTHI%20INNOVATIONS%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact MEDHA KRUTHI on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="31"
        height="31"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.04 2C8.32 2 2.04 8.28 2.04 16c0 2.47.65 4.89 1.88 7.01L2 30l7.18-1.88A13.96 13.96 0 0 0 16.04 30C23.76 30 30 23.72 30 16S23.76 2 16.04 2Zm0 25.6c-2.13 0-4.21-.58-6.03-1.69l-.43-.25-4.25 1.12 1.14-4.15-.28-.45A11.55 11.55 0 0 1 4.4 16c0-6.42 5.22-11.64 11.64-11.64S27.68 9.58 27.68 16s-5.22 11.6-11.64 11.6Zm6.39-8.7c-.35-.17-2.08-1.03-2.4-1.14-.32-.11-.55-.17-.78.17-.23.35-.92 1.14-1.12 1.38-.21.23-.41.26-.76.09-.35-.17-1.47-.54-2.8-1.73-1.03-.92-1.73-2.05-1.94-2.4-.2-.35-.02-.54.15-.71.16-.15.35-.4.52-.61.17-.2.23-.35.35-.58.11-.23.06-.43-.03-.61-.09-.17-.78-1.9-1.07-2.6-.28-.68-.57-.59-.78-.6l-.67-.01c-.23 0-.61.09-.93.43-.32.35-1.22 1.2-1.22 2.93s1.25 3.4 1.42 3.63c.17.23 2.46 3.75 5.96 5.26.83.36 1.48.57 1.99.73.84.27 1.6.23 2.2.14.67-.1 2.08-.85 2.37-1.67.29-.83.29-1.53.2-1.67-.08-.14-.32-.23-.67-.4Z" />
      </svg>

      <span className="whatsapp-tooltip">
        Chat with us
      </span>

      <span className="whatsapp-button-phone">
        <Phone size={12} />
      </span>
    </a>
  );
}
