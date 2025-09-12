import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-jfcred.jpg";
import { scrollTo } from "@/utils/navigation";

interface HeroSectionProps {
  onOpen: () => void;
}

export function HeroSection({ onOpen }: HeroSectionProps) {
  return (
    <section id="inicio" className="relative min-h-[70vh] grid place-items-center overflow-hidden">
          <img src={heroImage} alt="Consultor de crédito atendendo cliente em escritório moderno" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="relative container py-24 text-center text-primary-foreground">
            <a href="https://www.instagram.com/jfcredd/?igsh=bHIwcTE4Z3hxa3A4" target="_blank" rel="noopener noreferrer" className="inline-flex items-left gap-2 mb-4 group text-[#f5eb4e]">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram transition-transform group-hover:scale-110"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              <span className="font-semibold text-sm group-hover:underline">JFCREDD</span>
            </a>
            <h1 className="text-4xl md:text-6xl font-extrabold max-w-3xl mx-auto animate-fade-in">
              O crédito que você precisa, com a agilidade que você merece, é só na{' '} <br />
              <span className="bg-[#ffffff] bg-clip-text text-transparent story-link">
              JF CRED!
              </span>
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-primary-foreground/90">
              Na JF Cred, transformamos seus planos em realidade. Encontre a solução financeira ideal com taxas justas e atendimento personalizado.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button variant="cta" size="xl" className="pulse hover-scale" onClick={onOpen}>
                Quero uma simulação grátis
              </Button>
              <Button variant="hero" size="xl" className="hover-scale" onClick={() => scrollTo("servicos")}>Conhecer serviços</Button>
            </div>
          </div>
        </section>
  );
}