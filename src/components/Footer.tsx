import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS, SERVICES } from "../data/ohioSolutionsData";
import { FacebookIcon } from "./SocialIcons";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#17283C] text-[#F8F8F5]/85 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div className="space-y-3">
            <h3 className="text-xl font-extrabold text-white tracking-tight">
              614 OHIO SOLUTIONS LLC
            </h3>
            <p className="text-sm text-[#F8F8F5]/75 leading-relaxed">
              Construction, remodeling, renovation, and real estate investment
              services for residential properties across Columbus and Galloway,
              Ohio.
            </p>
            <p className="inline-flex items-start gap-1.5 text-xs text-[#D9DDE0]">
              <MapPin size={14} className="shrink-0 mt-0.5 text-[#B28C62]" />
              <span>{CONTACT_INFO.address}</span>
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B28C62] font-bold mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F8F8F5]/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B28C62] font-bold mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[#F8F8F5]/75 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#B28C62] font-bold mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm mb-4">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[#F8F8F5]/80 hover:text-white"
                >
                  <Phone size={15} /> {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-[#F8F8F5]/80 hover:text-white"
                >
                  <Mail size={15} /> {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
            <a
              href={CONTACT_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#B28C62] hover:text-white"
            >
              <FacebookIcon size={16} /> {CONTACT_INFO.facebookLabel}
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F8F8F5]/65">
          <p>
            © {new Date().getFullYear()} 614 OHIO SOLUTIONS LLC. All rights
            reserved.
          </p>
          <p className="text-[#B28C62]">
            Prototype by Dixio for 614 OHIO SOLUTIONS LLC
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;