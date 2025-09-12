import { Badge } from "@/components/ui/badge";
import { CheckCircle, Building, Target, Binoculars, Handshake } from "lucide-react";
import { ABOUT_CONTENT } from "@/constants/content";
import nossakHistoriaImg from "@/assets/nossa-historia.jpg";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section id="sobre" className="py-16">
          <div className="container">
            {/* Layout Desktop: Duas Colunas */}
            <div className="hidden lg:grid lg:grid-cols-5 lg:gap-8 lg:items-center">
              {/* Coluna Esquerda - Imagem (40%) */}
              <div className="lg:col-span-2 relative h-[600px] rounded-lg overflow-hidden">
                <img 
                  src={nossakHistoriaImg}
                  alt="Equipe JF Cred atendendo cliente com excelência" 
                  className="w-full h-full object-cover hover-scale" 
                  loading="lazy" 
                />
              </div>
              
              {/* Coluna Direita - Conteúdo (60%) */}
              <div className="lg:col-span-3 space-y-8">
                <header>
                  <h2 className="text-4xl md:text-5xl font-bold leading-tight">Uma trajetória de confiança e parceria</h2>
                </header>
                
                {/* Grade 2x2 de Cards */}
                <div className="grid grid-cols-2 gap-6">
                  {[
                    {
                      icon: <Building className="size-8 text-primary" />,
                      title: "Fundação",
                      desc: "Nascemos para simplificar o acesso ao crédito com ética e transparência."
                    },
                    {
                      icon: <Target className="size-8 text-primary" />,
                      title: "Missão", 
                      desc: "Conectar pessoas às melhores soluções financeiras para cada objetivo."
                    },
                    {
                      icon: <Binoculars className="size-8 text-primary" />,
                      title: "Visão",
                      desc: "Ser referência em atendimento humanizado e tecnologia no mercado de crédito."
                    },
                    {
                      icon: <Handshake className="size-8 text-primary" />,
                      title: "Valores",
                      desc: "Transparência • Ética • Agilidade • Cliente em primeiro lugar."
                    }
                  ].map((item, index) => (
                    <Card key={item.title} className="group relative overflow-hidden border p-6 hover:bg-primary/5 hover:shadow-lg transition-all duration-300 animate-floatSlow hover:scale-105" style={{ animationDelay: `${index * 0.5}s` }}>
                      <CardContent className="p-0 space-y-3">
                        <div className="size-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          {item.icon}
                        </div>
                        <h3 className="font-semibold text-lg">{item.title}</h3>
                        <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{item.desc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {/* CTA Button */}
                <div className="pt-4">
                  <Button variant="cta" size="lg" className="pulse hover-scale" onClick={onOpenContact}>
                    Faça Parte Dessa História
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Layout Mobile: Empilhado */}
            <div className="lg:hidden space-y-8">
              <header className="text-center">
                <h2 className="text-3xl md:text-4xl font-bold">Uma trajetória de confiança e parceria</h2>
              </header>
              
              {/* Grade de Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: <Building className="size-6 text-primary" />,
                    title: "Fundação",
                    desc: "Nascemos para simplificar o acesso ao crédito com ética e transparência."
                  },
                  {
                    icon: <Target className="size-6 text-primary" />,
                    title: "Missão", 
                    desc: "Conectar pessoas às melhores soluções financeiras para cada objetivo."
                  },
                  {
                    icon: <Binoculars className="size-6 text-primary" />,
                    title: "Visão",
                    desc: "Ser referência em atendimento humanizado e tecnologia no mercado de crédito."
                  },
                  {
                    icon: <Handshake className="size-6 text-primary" />,
                    title: "Valores",
                    desc: "Transparência • Ética • Agilidade • Cliente em primeiro lugar."
                  }
                ].map((item, index) => (
                  <Card key={item.title} className="group relative overflow-hidden border p-4 hover:bg-primary/5 transition-all duration-300 animate-floatSlow" style={{ animationDelay: `${index * 0.5}s` }}>
                    <CardContent className="p-0 space-y-2 text-center sm:text-left">
                      <div className="size-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors mx-auto sm:mx-0">
                        {item.icon}
                      </div>
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* Imagem para Mobile */}
              <div className="relative h-64 rounded-lg overflow-hidden">
                <img 
                  src={nossakHistoriaImg}
                  alt="Equipe JF Cred atendendo cliente com excelência" 
                  className="w-full h-full object-cover" 
                  loading="lazy" 
                />
              </div>
              
              {/* CTA Button */}
              <div className="text-center">
                <Button variant="cta" size="lg" className="pulse hover-scale" onClick={onOpenContact}>
                  Faça Parte Dessa História
                </Button>
              </div>
            </div>
          </div>
        </section>
  );
}