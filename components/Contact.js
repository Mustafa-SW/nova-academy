import Section from "./Section";
import { brand } from "@/data/nova";

const WhatsApp = () => (
  <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true" fill="currentColor">
    <path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.6 1.8 6.5L3 29l7.1-2.1c1.8 1 3.8 1.5 5.9 1.5 7 0 12.7-5.600 12.700-12.600S23 3 16 3zm0 22.800c-1.900 0-3.700-.5-5.200-1.500l-.4-.2-4.200 1.200 1.300-4-.3-.4a10 10 0 0 1-1.600-5.400C5.600 10 10.300 5.500 16 5.500S26.400 10 26.400 15.600 21.700 25.800 16 25.800zm5.700-7.600c-.3-.2-1.800-.9-2.100-1s-.5-.2-.7.200-.8 1-1 1.200-.4.200-.7.100a8.300 8.300 0 0 1-4.100-3.600c-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400s-1.100 1.100-1.100 2.600 1.100 3 1.300 3.200 2.200 3.400 5.400 4.700c2 .8 2.800.9 3.800.7.600-.1 1.800-.7 2.100-1.500s.3-1.400.2-1.500-.3-.2-.6-.3z" />
  </svg>
);
const Mail = () => (
  <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
    <rect x="4" y="7" width="24" height="18" rx="2" /><path d="M5 9l11 9 11-9" />
  </svg>
);
const Pin = () => (
  <svg viewBox="0 0 32 32" width="40" height="40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
    <path d="M16 29S6 18.500 6 12.500a10 10 0 0 1 20 0C26 18.500 16 29 16 29z" /><circle cx="16" cy="12.500" r="3.500" />
  </svg>
);

export default function Contact() {
  const items = [
    { Icon: WhatsApp, label: "WhatsApp", value: brand.whatsappDisplay, href: `https://wa.me/${brand.whatsappNumber}`, external: true },
    { Icon: Mail, label: "Email", value: brand.email, href: `mailto:${brand.email}` },
    { Icon: Pin, label: "Visit us", value: brand.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.address)}`, external: true },
  ];
  return (
    <Section id="contact" title="Contact Us">
      <div className="contact-grid">
        {items.map(({ Icon, label, value, href, external }) => (
          <a key={label} className="panel contact-card" href={href}
             {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <Icon />
            <h3>{label}</h3>
            <p>{value}</p>
          </a>
        ))}
      </div>
    </Section>
  );
}
