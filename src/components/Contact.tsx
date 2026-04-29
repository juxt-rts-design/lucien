import { MessageCircle, Phone, MapPin, Send } from "lucide-react";
import { useState, FormEvent } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const whatsappUrl = "whatsapp://send?phone=24165037272";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !message) {
      toast.error("Veuillez remplir tous les champs.");
      return;
    }
    const text = encodeURIComponent(`Bonjour, je suis ${name}.\n${message}`);
    window.open(`${whatsappUrl}&text=${text}`, "_blank", "noopener,noreferrer");
    toast.success("Redirection vers WhatsApp...");
    setName("");
    setMessage("");
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="container relative grid lg:grid-cols-2 gap-12">
        <div>
          <span className="text-accent font-bold uppercase tracking-widest text-sm">Contact</span>
          <h2 className="font-display text-4xl md:text-5xl font-black mt-3 mb-6">
            Discutons de votre <span className="text-gradient-gold">projet</span>
          </h2>
          <p className="text-foreground/80 text-lg mb-10">
            Notre équipe est disponible pour répondre à toutes vos questions.
            Le moyen le plus rapide : WhatsApp.
          </p>

          <div className="space-y-4 mb-8">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-4 p-4 rounded-xl bg-gradient-card border border-border/50 hover:border-accent transition-smooth group">
              <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center text-accent-foreground shadow-gold">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-foreground/60">WhatsApp</div>
                <div className="font-bold text-lg group-hover:text-accent transition-smooth">065 03 72 72</div>
              </div>
            </a>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-card border border-border/50">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-foreground/60">Appelez-nous</div>
                <div className="font-bold text-lg">065 03 72 72</div>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-card border border-border/50">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/30 flex items-center justify-center text-accent">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-foreground/60">Direction</div>
                <div className="font-bold text-lg">Assoumou Vianey, DG</div>
              </div>
            </div>
          </div>

          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
             className="inline-flex items-center gap-3 bg-gradient-gold text-accent-foreground font-bold px-8 py-4 rounded-full shadow-gold hover:scale-105 transition-smooth">
            <MessageCircle className="w-5 h-5" />
            Discuter maintenant
          </a>
        </div>

        <form onSubmit={onSubmit} className="p-8 md:p-10 rounded-3xl bg-gradient-card border border-border/50 shadow-elegant">
          <h3 className="font-display text-2xl font-black mb-6">Envoyez-nous un message</h3>

          <label className="block mb-5">
            <span className="text-sm font-semibold mb-2 block">Votre nom</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Jean Dupont"
              className="w-full px-4 py-3 rounded-xl bg-input/50 border border-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-smooth"
            />
          </label>

          <label className="block mb-6">
            <span className="text-sm font-semibold mb-2 block">Votre message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              placeholder="Je souhaite obtenir des informations sur..."
              className="w-full px-4 py-3 rounded-xl bg-input/50 border border-border focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30 transition-smooth resize-none"
            />
          </label>

          <button type="submit" className="w-full inline-flex items-center justify-center gap-3 bg-gradient-gold text-accent-foreground font-bold py-4 rounded-full shadow-gold hover:scale-[1.02] transition-smooth">
            <Send className="w-5 h-5" />
            Envoyer via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
