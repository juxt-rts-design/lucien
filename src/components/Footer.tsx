import logo from "@/assets/logo-ass-compagnie.png";

const Footer = () => (
  <footer className="bg-background-deep border-t border-border/40 pt-16 pb-8">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-10 mb-10">
        <div>
          <img src={logo} alt="ASS Compagnie" className="h-16 w-auto rounded-md mb-4" loading="lazy" />
          <p className="text-foreground/70 max-w-xs">
            La référence de l'expérience automobile. Vente, location, mécanique et expertise.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-accent uppercase tracking-wider text-sm">Navigation</h4>
          <ul className="space-y-2 text-foreground/70">
            <li><a href="#accueil" className="hover:text-accent transition-smooth">Accueil</a></li>
            <li><a href="#services" className="hover:text-accent transition-smooth">Services</a></li>
            <li><a href="#apropos" className="hover:text-accent transition-smooth">À propos</a></li>
            <li><a href="#vehicules" className="hover:text-accent transition-smooth">Véhicules</a></li>
            <li><a href="#contact" className="hover:text-accent transition-smooth">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-accent uppercase tracking-wider text-sm">Contact</h4>
          <ul className="space-y-2 text-foreground/70">
            <li>WhatsApp : <a href="whatsapp://send?phone=24165037272" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-accent">065 03 72 72</a></li>
            <li>Direction : Assoumou Vianey</li>
          </ul>
        </div>
      </div>
      <div className="road-divider mb-6 opacity-60" />
      <p className="text-center text-foreground/50 text-sm">
        © {new Date().getFullYear()} ASS Compagnie — La référence de l'expérience.
      </p>
    </div>
  </footer>
);

export default Footer;
