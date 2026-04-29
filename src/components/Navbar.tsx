import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-ass-compagnie.png";

const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#services", label: "Services" },
  { href: "#apropos", label: "À propos" },
  { href: "#vehicules", label: "Véhicules" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background-deep/80 border-b border-border/40">
      <div className="container flex items-center justify-between h-20">
        <a href="#accueil" className="flex items-center gap-3">
          <img src={logo} alt="ASS Compagnie - logo" className="h-12 w-auto rounded-md shadow-elegant" />
          <span className="hidden sm:block font-display font-black text-lg leading-none">
            ASS <span className="text-gradient-gold">COMPAGNIE</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-semibold text-foreground/80 hover:text-accent transition-smooth">
              {l.label}
            </a>
          ))}
          <a
            href="whatsapp://send?phone=24165037272"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-gold text-accent-foreground font-bold px-5 py-2.5 rounded-full shadow-gold hover:scale-105 transition-smooth"
          >
            WhatsApp
          </a>
        </nav>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground" aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/40 bg-background-deep">
          <div className="container py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-foreground/90 font-medium">
                {l.label}
              </a>
            ))}
            <a href="whatsapp://send?phone=24165037272" target="_blank" rel="noopener noreferrer" className="bg-gradient-gold text-accent-foreground text-center font-bold py-3 rounded-full">
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
