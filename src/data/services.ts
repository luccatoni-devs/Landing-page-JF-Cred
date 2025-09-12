// Services data for JF Cred

import imgMotoristaApp from "@/assets/servicos/credito-motorista-app.jpg";
import imgContaLuz from "@/assets/servicos/emprestimo-conta-luz.jpg";
import imgTrabalhador from "@/assets/servicos/credito-trabalhador.jpg";
import imgFGTSNovo from "@/assets/servicos/antecipacao-fgts-novo.jpg";
import imgBolsaFamilia from "@/assets/servicos/emprestimo-bolsa-familia.jpg";
import imgINSSNovo from "@/assets/servicos/consignado-inss-novo.jpg";
import imgGovernoMinas from "@/assets/servicos/governo-minas.jpg";
import imgSiape from "@/assets/servicos/siape.jpg";
import imgDesconto from "@/assets/servicos/desconto-energia.jpg";

export interface Service {
  id: string;
  title: string;
  img: string;
  diff: string;
  bullets: string[];
  parcelas: string;
  taxa: string;
}

export const SERVICES: Service[] = [
  {
    id: "motorista-app",
    title: "Crédito para Motoristas de Aplicativo",
    img: imgMotoristaApp,
    diff: "Crédito especial para quem trabalha com apps",
    bullets: ["Aprovação rápida", "Sem consulta SPC/Serasa", "Taxas especiais"],
    parcelas: "Até 120x",
    taxa: "A partir de 2,29% a.m.",
  },
  {
    id: "conta-luz",
    title: "Empréstimo na Conta de Luz",
    img: imgContaLuz,
    diff: "Empréstimo para negativado",
    bullets: ["Sem comprovação de renda", "Processo digital", "Sem consulta SPC/Serasa"],
    parcelas: "Até 24x",
    taxa: "A partir de 11% a.m.",
  },
  {
    id: "trabalhador",
    title: "Crédito do Trabalhador",
    img: imgTrabalhador,
    diff: "Empréstimo desenhado para CLT",
    bullets: ["Liberação expressa", "Documentação simples", "Atendimento personalizado"],
    parcelas: "Até 48x",
    taxa: "A partir de 1,35% a.m.",
  },
  {
    id: "fgts",
    title: "Antecipação do FGTS",
    img: imgFGTSNovo,
    diff: "Receba seu FGTS quando precisar",
    bullets: ["Dinheiro imediato", "Sem desconto na folha", "Processo 100% digital"],
    parcelas: "Conforme saldo",
    taxa: "A partir de 1,69% a.m.",
  },
  {
    id: "bolsa-familia",
    title: "Empréstimo Bolsa Família",
    img: imgBolsaFamilia,
    diff: "Crédito especial para beneficiários",
    bullets: ["Condições especiais", "Análise diferenciada", "Processo 100% digital"],
    parcelas: "Até 24x",
    taxa: "A partir de 2,19% a.m.",
  },
  {
    id: "inss",
    title: "Consignado INSS",
    img: imgINSSNovo,
    diff: "Exclusivo para aposentados e pensionistas",
    bullets: ["Menores taxas", "Desconto automático", "Sem consulta aos órgãos"],
    parcelas: "Até 84x",
    taxa: "A partir de 1,05% a.m.",
  },
  {
    id: "governo-minas",
    title: "Governo de Minas",
    img: imgGovernoMinas,
    diff: "Crédito exclusivo para servidores de MG",
    bullets: ["Taxas diferenciadas", "Margem consignável", "Aprovação facilitada"],
    parcelas: "Até 96x",
    taxa: "A partir de 1,15% a.m.",
  },
  {
    id: "siape",
    title: "Siape",
    img: imgSiape,
    diff: "Para servidores públicos federais",
    bullets: ["Segurança total", "Processo ágil", "Melhores condições"],
    parcelas: "Até 96x",
    taxa: "A partir de 1,10% a.m.",
  },
  {
    id: "desconto-energia",
    title: "40% de Desconto na Fatura de Luz",
    img: imgDesconto,
    diff: "Reduza sua conta com segurança",
    bullets: ["Economia real", "Atendimento consultivo", "Sem pegadinhas"],
    parcelas: "Até 24x",
    taxa: "Sob análise",
  },
];

export const SERVICE_NAVIGATION = SERVICES.map(service => ({
  id: service.id,
  name: service.title
}));