import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { HELP_SECTION } from "@/constants/content";
import atendimento from "@/assets/atendimento-diferenciado.png";

interface HelpSectionProps {
  onOpenContact: () => void;
}

export function HelpSection({ onOpenContact }: HelpSectionProps) {
  return (
    <section className="py-16 bg-gradient-to-r from-primary/5 to-accent/5">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Conteudo do texto - Coluna esquerda no Desktop */}
          <div className="space-y-6 text-left lg:text-left text-center">
            <h2 className="text-3xl md:text-4xl font-bold">
              {HELP_SECTION.title}
            </h2>
            <p className="text-lg text-muted-foreground">
              {HELP_SECTION.description}
            </p>
            
            {/* Bullet Points */}
            <ul className="space-y-3 text-left">
              <li className="flex items-center gap-3">
                <CheckCircle className="size-5 text-primary flex-shrink-0" />
                <span className="text-base">Análise personalizada do seu perfil financeiro!</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="size-5 text-primary flex-shrink-0" />
                <span className="text-base">Indicação da melhor modalidade de crédito!</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle className="size-5 text-primary flex-shrink-0" />
                <span className="text-base">Acompanhamento completo até a aprovação!</span>
              </li>
            </ul>
            
            <Button 
              variant="cta" 
              size="lg" 
              className="pulse hover-scale"
              onClick={onOpenContact}
            >
              {HELP_SECTION.buttonText}
            </Button>
          </div>

          {/* Imagem - Coluna da direita no Desktop, abaixo do texto no Mobile */}
          <div className="order-first lg:order-last">
            <img
              src={atendimento}
              alt="Atendimento personalizado JF Cred"
              className="rounded-xl shadow-lg w-full h-auto object-cover hover-scale" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}