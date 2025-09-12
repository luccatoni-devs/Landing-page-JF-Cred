import { CheckCircle, Clock, FileText, CreditCard, Shield, User } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Service } from "@/data/services";

interface ServiceModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

const getProcessSteps = (serviceId: string) => {
  const commonSteps = [
    { icon: User, title: "Cadastro", description: "Preencha seus dados pessoais de forma segura" },
    { icon: FileText, title: "Documentação", description: "Envie os documentos necessários digitalmente" },
    { icon: Shield, title: "Análise", description: "Nossa equipe analisa seu perfil rapidamente" },
    { icon: CreditCard, title: "Aprovação", description: "Receba a aprovação e o valor na sua conta" }
  ];

  const specificSteps: Record<string, typeof commonSteps> = {
    "motorista-app": [
      { icon: User, title: "Cadastro", description: "Cadastre-se com seus dados e informações do app" },
      { icon: FileText, title: "Comprovação", description: "Comprove sua atividade como motorista" },
      { icon: Shield, title: "Análise Especial", description: "Análise diferenciada para motoristas" },
      { icon: CreditCard, title: "Liberação", description: "Crédito liberado em até 24 horas" }
    ],
    "conta-luz": [
      { icon: User, title: "Cadastro", description: "Cadastre-se apenas com CPF e telefone" },
      { icon: FileText, title: "Conta de Luz", description: "Envie uma foto da sua conta de energia" },
      { icon: Shield, title: "Análise Simples", description: "Sem consulta ao SPC/Serasa" },
      { icon: CreditCard, title: "Aprovação", description: "Aprovação em minutos" }
    ],
    "fgts": [
      { icon: User, title: "Consulta FGTS", description: "Verificamos seu saldo disponível" },
      { icon: FileText, title: "Autorização", description: "Autorize o acesso ao seu FGTS" },
      { icon: Shield, title: "Processamento", description: "Processamos sua solicitação" },
      { icon: CreditCard, title: "Antecipação", description: "Receba o valor antecipado" }
    ]
  };

  return specificSteps[serviceId] || commonSteps;
};

const getRequirements = (serviceId: string) => {
  const commonRequirements = ["CPF válido", "Telefone ativo", "Conta bancária"];
  
  const specificRequirements: Record<string, string[]> = {
    "motorista-app": ["CPF válido", "CNH categoria B", "Comprovante de atividade no app", "Conta bancária"],
    "conta-luz": ["CPF válido", "Conta de energia elétrica", "Telefone celular"],
    "trabalhador": ["CPF válido", "Carteira de trabalho", "Comprovante de renda", "Conta bancária"],
    "fgts": ["CPF válido", "Senha do gov.br", "Conta bancária no mesmo CPF"],
    "bolsa-familia": ["CPF válido", "NIS ativo", "Comprovante Bolsa Família", "Conta bancária"],
    "inss": ["CPF válido", "Cartão do INSS", "Extrato de pagamento", "Conta bancária"],
    "governo-minas": ["CPF válido", "Matrícula funcional", "Contracheque", "Conta bancária"],
    "siape": ["CPF válido", "Matrícula SIAPE", "Contracheque", "Conta bancária"],
    "desconto-energia": ["CPF válido", "Conta de energia", "Comprovante de residência"]
  };

  return specificRequirements[serviceId] || commonRequirements;
};

export function ServiceModal({ service, isOpen, onClose, onOpenContact }: ServiceModalProps) {
  if (!service) return null;

  const processSteps = getProcessSteps(service.id);
  const requirements = getRequirements(service.id);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-primary">
            {service.title}
          </DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Coluna da esquerda - Imagem e informações básicas */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-lg">
              <img 
                src={service.img} 
                alt={service.title}
                className="w-full h-48 object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-primary font-medium">
                  {service.diff}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-muted-foreground">Parcelas:</span>
                  <span className="font-medium">{service.parcelas}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-muted-foreground">Taxa:</span>
                  <span className="font-medium text-primary">{service.taxa}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-primary">Principais Vantagens:</h4>
                <ul className="space-y-2">
                  {service.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="size-4 text-primary flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Coluna da direita - Processo e Requisitos */}
          <div className="space-y-6">
            {/* Etapas do Processo */}
            <div>
              <h4 className="font-semibold text-primary mb-4 flex items-center gap-2">
                <Clock className="size-5" />
                Como Funciona o Processo
              </h4>
              <div className="space-y-4">
                {processSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <step.icon className="size-4 text-primary" />
                    </div>
                    <div>
                      <h5 className="font-medium">{step.title}</h5>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Requisitos */}
            <div>
              <h4 className="font-semibold text-primary mb-3 flex items-center gap-2">
                <FileText className="size-5" />
                Documentos Necessários
              </h4>
              <ul className="space-y-2">
                {requirements.map((requirement, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="size-4 text-primary flex-shrink-0" />
                    <span>{requirement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="pt-4 border-t">
              <Button 
                onClick={() => {
                  onClose();
                  onOpenContact();
                }}
                className="w-full"
                size="lg"
              >
                Solicitar Agora - É Rápido e Gratuito!
              </Button>
              <p className="text-xs text-muted-foreground text-center mt-2">
                Sem compromisso • Análise gratuita • Resposta rápida
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}