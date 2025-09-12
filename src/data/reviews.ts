// Customer reviews data for JF Cred
import marianaSouzaImg from "@/assets/avaliacoes/mariana-souza.jpg";
import carlosHenriqueImg from "@/assets/avaliacoes/carlos-henrique.jpg";
import fernandaDiasImg from "@/assets/avaliacoes/fernanda-dias.jpg";
import rogerioTImg from "@/assets/avaliacoes/rogerio-t.jpg";
import patriciaAndradeImg from "@/assets/avaliacoes/patricia-andrade.jpg";
import sergioMartinsImg from "@/assets/avaliacoes/sergio-martins.jpg";
import anaPaulaImg from "@/assets/avaliacoes/ana-paula.jpg";
import ricardoNImg from "@/assets/avaliacoes/ricardo-n.jpg";
import julianaCostaImg from "@/assets/avaliacoes/juliana-costa.jpg";

export interface Review {
  name: string;
  text: string;
  photo?: string;
}

export const REVIEWS: Review[] = [
  { 
    name: "Mariana Souza", 
    text: "Fui muito bem atendido pela equipe da JFCred. Explicaram tudo com clareza e me ajudaram a conseguir crédito mesmo com algumas dificuldades no meu nome.", 
    photo: marianaSouzaImg
  },
  { 
    name: "Carlos Henrique Alves", 
    text: "A agilidade no atendimento me surpreendeu. Em poucas horas já tinha uma resposta sobre minha solicitação, sem burocracia.", 
    photo: carlosHenriqueImg
  },
  { 
    name: "Fernanda Dias", 
    text: "Facilidade total! Não precisei sair de casa para resolver nada, consegui tudo de forma prática pelo WhatsApp.", 
    photo: fernandaDiasImg
  },
  { 
    name: "Rogério T.", 
    text: "Gostei bastante da transparência. Eles explicaram todas as taxas e condições sem enrolação, o que me passou muita confiança.", 
    photo: rogerioTImg
  },
  { 
    name: "Patrícia Andrade", 
    text: "Atendimento humano e atencioso. Diferente de outros lugares, na JFCred senti que realmente se importam com o cliente.", 
    photo: patriciaAndradeImg
  },
  { 
    name: "Sérgio Martins", 
    text: "O processo foi simples e rápido. Achei ótimo que aceitaram análise mesmo eu estando negativado, e deu tudo certo.", 
    photo: sergioMartinsImg
  },
  { 
    name: "Ana Paula", 
    text: "As condições de pagamento foram justas e adaptadas à minha realidade, o que fez toda a diferença para eu fechar negócio.", 
    photo: anaPaulaImg
  },
  { 
    name: "Ricardo N.", 
    text: "A JFCred me ajudou a organizar minha vida financeira. Hoje consigo pagar minhas contas com mais tranquilidade.", 
    photo: ricardoNImg
  },
  { 
    name: "Juliana Costa", 
    text: "Excelente experiência! Recomendo a todos que procuram uma financeira confiável e sem enrolação.", 
    photo: julianaCostaImg
  },
];