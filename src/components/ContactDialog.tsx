import { useState, useMemo } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import InputMask from "react-input-mask";
import { CONTACT_FORM } from "@/constants/content";
import { SERVICES } from "@/data/services";

interface ContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactDialog({ open, onOpenChange }: ContactDialogProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    name: "",
    email: "",
    cpf: "",
    phone: "",
    dob: ""
  });

  const currentStep = CONTACT_FORM.steps[step - 1];
  const totalSteps = CONTACT_FORM.steps.length;

  const canNext = useMemo(() => {
    const value = formData[currentStep.field as keyof typeof formData];
    
    switch (currentStep.field) {
      case "service":
        return value.trim().length > 0;
      case "name":
        return value.trim().length > 2;
      case "email":
        return /.+@.+\..+/.test(value);
      case "cpf":
        return value.replace(/\D/g, "").length === 11;
      case "phone":
        return value.replace(/\D/g, "").length >= 10;
      case "dob":
        return /\d{2}\/\d{2}\/\d{4}/.test(value);
      default:
        return false;
    }
  }, [step, formData, currentStep.field]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const reset = () => {
    setStep(1);
    setFormData({
      service: "",
      name: "",
      email: "",
      cpf: "",
      phone: "",
      dob: ""
    });
  };

  const handleFinish = async () => {
    const selectedService = SERVICES.find(s => s.id === formData.service);
    const serviceName = selectedService ? selectedService.title : "serviço selecionado";
    
    try {
      const response = await fetch('', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service: serviceName,
          name: formData.name,
          email: formData.email,
          cpf: formData.cpf,
          phone: formData.phone,
          dob: formData.dob
        })
      });

      if (response.ok) {
        toast({ 
          title: CONTACT_FORM.successMessage.title, 
          description: `Obrigado por escolher ${serviceName}. Em breve nossa equipe retornará.`
        });
      } else {
        throw new Error('Erro no envio');
      }
    } catch (error) {
      toast({ 
        title: "Erro no envio", 
        description: "Ocorreu um erro ao enviar seus dados. Tente novamente.",
        variant: "destructive"
      });
    }
    
    onOpenChange(false);
    reset();
  };

  const handleClose = (open: boolean) => {
    onOpenChange(open);
    if (!open) reset();
  };

  const renderInput = () => {
    const { field, label, placeholder, type, mask } = currentStep;
    const value = formData[field as keyof typeof formData];

    if (type === "select") {
      return (
        <Select value={value} onValueChange={(value) => handleInputChange(field, value)}>
          <SelectTrigger>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {SERVICES.map((service) => (
              <SelectItem key={service.id} value={service.id}>
                {service.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }

    if (mask) {
      return (
        <InputMask 
          mask={mask} 
          value={value} 
          onChange={(e) => handleInputChange(field, e.target.value)}
        >
          {(inputProps: any) => (
            <Input 
              id={field} 
              placeholder={placeholder} 
              {...inputProps} 
            />
          )}
        </InputMask>
      );
    }

    return (
      <Input
        id={field}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => handleInputChange(field, e.target.value)}
      />
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-xl w-[95vw] max-h-[90vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-lg sm:text-xl mb-4">
            {CONTACT_FORM.title}
          </DialogTitle>
          
          {/* Indicador de Progresso Visual */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-muted-foreground">
                Passo {step} de {totalSteps}
              </span>
              <span className="text-sm font-medium text-primary">
                {Math.round((step / totalSteps) * 100)}% completo
              </span>
            </div>
            
            {/* Barra de Progresso */}
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
            
            {/* Indicadores de Etapas */}
            <div className="flex justify-between mt-3">
              {CONTACT_FORM.steps.map((_, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center transition-all duration-300 ${
                    index + 1 === step 
                      ? 'scale-110' 
                      : index + 1 < step 
                        ? 'opacity-60' 
                        : 'opacity-30'
                  }`}
                >
                  <div 
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index + 1 === step
                        ? 'bg-primary shadow-lg shadow-primary/50 animate-pulse'
                        : index + 1 < step
                          ? 'bg-green-500'
                          : 'bg-gray-400'
                    }`}
                  />
                  <span className="text-xs mt-1 text-center max-w-16 leading-tight">
                    {CONTACT_FORM.steps[index].label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </DialogHeader>
        
        <div className="space-y-4 sm:space-y-6">
          {/* Container da Etapa Atual com Destaque */}
          <div 
            className="relative p-4 rounded-lg border-2 transition-all duration-500 ease-out animate-in slide-in-from-bottom-2"
            style={{
              borderColor: step === 1 ? '#3b82f6' : 
                           step === 2 ? '#10b981' : 
                           step === 3 ? '#f59e0b' : 
                           step === 4 ? '#ef4444' : 
                           step === 5 ? '#8b5cf6' : '#6b7280',
              backgroundColor: step === 1 ? '#eff6ff' : 
                             step === 2 ? '#ecfdf5' : 
                             step === 3 ? '#fffbeb' : 
                             step === 4 ? '#fef2f2' : 
                             step === 5 ? '#f5f3ff' : '#f9fafb',
              boxShadow: `0 0 20px ${step === 1 ? '#3b82f6' : 
                                           step === 2 ? '#10b981' : 
                                           step === 3 ? '#f59e0b' : 
                                           step === 4 ? '#ef4444' : 
                                           step === 5 ? '#8b5cf6' : '#6b7280'}20`
            }}
          >
            {/* Indicador da Etapa Atual */}
            <div className="absolute -top-3 left-4 px-3 py-1 bg-primary text-white text-xs font-medium rounded-full shadow-lg animate-bounce">
              Etapa {step}
            </div>
            
            <div className="space-y-2 sm:space-y-3">
              <p className="text-sm text-muted-foreground">
                {step === 2 && formData.service ? 
                  `Ótimo! Você escolheu ${SERVICES.find(s => s.id === formData.service)?.title}. ${currentStep.subtitle}` :
                  step === 3 && formData.name ? 
                  `Ótimo, ${formData.name.split(" ")[0]}! ${currentStep.subtitle}` : 
                  currentStep.subtitle
                }
              </p>
              <div className="space-y-2">
                <Label htmlFor={currentStep.field} className="text-base font-semibold">
                  {currentStep.label}
                </Label>
                <div className="animate-in slide-in-from-left-2 duration-300">
                  {renderInput()}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
            <Button 
              variant="ghost" 
              onClick={() => setStep(s => Math.max(1, s - 1))} 
              disabled={step === 1}
              className="w-full sm:w-auto transition-all duration-200 hover:scale-105"
            >
              Voltar
            </Button>
            {step < totalSteps ? (
              <Button 
                variant="cta" 
                disabled={!canNext} 
                onClick={() => setStep(s => Math.min(totalSteps, s + 1))}
                className="w-full sm:w-auto transition-all duration-200 hover:scale-105 disabled:hover:scale-100"
              >
                Avançar
              </Button>
            ) : (
              <Button 
                variant="cta" 
                onClick={handleFinish} 
                className="w-full sm:w-auto transition-all duration-200 hover:scale-105"
              >
                Enviar
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}