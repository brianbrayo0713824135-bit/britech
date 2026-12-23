import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Brand } from "./Brand";
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, buildWhatsappUrl } from "./Wizard";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <Brand footer />
        <p>
          Creative thinking. Practical technology.
          <br />
          Digital solutions built to move you forward.
        </p>
        <Link to="/#home" className="back-top">
          BACK TO TOP <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} BRITECH Technologies. Built by Brian Inyanya.</span>
        <span>INNOVATION &middot; DEVELOPMENT &middot; CONNECTIVITY</span>
        <Link to="/admin" className="footer-admin-link">Admin</Link>
        <a href={buildWhatsappUrl("Hello BRITECH Technologies, I would like to discuss a project.")} target="_blank" rel="noreferrer">
          <MessageCircle size={14} /> WhatsApp BRITECH
        </a>
      </div>
    </footer>
  );
}

export { WHATSAPP_NUMBER, WHATSAPP_DISPLAY, buildWhatsappUrl };