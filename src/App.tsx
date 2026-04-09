/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode } from "react";
import { motion } from "motion/react";
import { 
  MessageCircle, 
  CheckCircle2, 
  Instagram, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  Sparkles, 
  UserCheck,
  Calendar,
  ArrowRight
} from "lucide-react";

const WHATSAPP_URL = "https://api.whatsapp.com/send/?phone=%2B5511976508755&text=Ol%C3%A1%20Gabriely%2C%20gostaria%20de%20agendar%20uma%20consulta.&type=phone_number&app_absent=0";
const INSTAGRAM_URL = "https://www.instagram.com/psigabrielytrindade";

const HERO_IMAGES = [
  "https://i.imgur.com/sknRTPO.png",
  "https://i.imgur.com/GfFqtQN.png",
  "https://i.imgur.com/B4WzGwv.png"
];

const SOCIAL_PROOF_IMAGES = [
  "https://i.imgur.com/O3cyC39.png",
  "https://i.imgur.com/YNXqJYY.png",
  "https://i.imgur.com/ytFEP2V.png",
  "https://i.imgur.com/0kaanrr.png",
  "https://i.imgur.com/EzXSYIb.png",
  "https://i.imgur.com/E3JADeQ.png",
  "https://i.imgur.com/EFDtugJ.png",
  "https://i.imgur.com/kwUaFVh.png",
  "https://i.imgur.com/MuXogjs.png"
];

const BASTIDORES_IMAGES = [
  "https://i.imgur.com/GfFqtQN.png",
  "https://i.imgur.com/B4WzGwv.png",
  "https://i.imgur.com/sknRTPO.png"
];

const Section = ({ children, className = "", id = "" }: { children: ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`section-padding ${className}`}>
    <div className="max-w-4xl mx-auto">
      {children}
    </div>
  </section>
);

const WhatsAppButton = ({ text = "Agendar primeira consulta pelo WhatsApp", className = "" }: { text?: string, className?: string }) => (
  <a 
    href={WHATSAPP_URL} 
    target="_blank" 
    rel="noopener noreferrer" 
    className={`btn-whatsapp group ${className}`}
  >
    <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
    <span>{text}</span>
  </a>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-accent/20">
      {/* 🔥 HERÓI (PRIMEIRA DOBRA) */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-12 pb-20 px-6">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-radial-gradient from-brand-accent/5 to-transparent opacity-50" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 max-w-2xl"
        >
          <div className="relative inline-block">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full overflow-hidden border-4 border-white shadow-2xl"
            >
              <img 
                src={HERO_IMAGES[0]} 
                alt="Gabriely Trindade" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="absolute -bottom-2 -right-2 bg-white p-3 rounded-full shadow-lg">
              <Sparkles className="w-6 h-6 text-brand-accent" />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-serif font-medium leading-tight">
              Eu sou Gabriely Trindade, <br />
              <span className="italic text-brand-accent">Psicóloga em Tatuapé/SP</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-muted max-w-lg mx-auto leading-relaxed">
              Se você está se sentindo ansioso, sobrecarregado ou perdido, eu posso te ajudar a encontrar clareza e equilíbrio emocional.
            </p>
          </div>

          <div className="space-y-4">
            <WhatsAppButton />
            <p className="text-xs text-brand-muted flex items-center justify-center gap-4 uppercase tracking-widest font-medium">
              <span>Resposta rápida</span>
              <span className="w-1 h-1 bg-brand-muted rounded-full" />
              <span>Atendimento humanizado</span>
              <span className="w-1 h-1 bg-brand-muted rounded-full" />
              <span>Sem julgamento</span>
            </p>
          </div>
        </motion.div>
      </section>

      {/* 👩⚕️ BLOCO “QUEM SOU EU” */}
      <Section className="bg-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl">
              <img 
                src={HERO_IMAGES[1]} 
                alt="Gabriely Trindade" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl hidden md:block">
              <p className="font-serif italic text-xl text-brand-accent">"Cuidando de pessoas com propósito"</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-serif">Um espaço seguro para sua jornada</h2>
            <div className="space-y-4 text-brand-muted leading-relaxed">
              <p>
                Acredito que a terapia é um espaço sagrado de autodescoberta. Meu propósito é oferecer um ambiente onde você se sinta verdadeiramente ouvido(a) e compreendido(a), trabalhando com a sua história, no seu tempo.
              </p>
            </div>

            <ul className="space-y-3">
              {[
                "Atendimento acolhedor e sem julgamentos",
                "Escuta ativa e personalizada",
                "Foco no seu ritmo e na sua realidade",
                "Atendimento direto comigo"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-brand-text font-medium">
                  <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Section>

      {/* 📊 BLOCO “RESULTADOS REAIS” */}
      <Section className="bg-brand-beige">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif">Resultados Reais</h2>
          <p className="text-brand-muted italic">O que meus pacientes dizem sobre nossa jornada</p>
        </div>

        <div className="columns-1 md:columns-3 gap-4 space-y-4">
          {SOCIAL_PROOF_IMAGES.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm border border-gray-100"
            >
              <img 
                src={src} 
                alt={`Depoimento ${i + 1}`} 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>

        <p className="text-center mt-8 text-xs text-brand-muted uppercase tracking-widest">
          Cada processo é único. Os resultados variam de pessoa para pessoa.
        </p>
      </Section>

      {/* ⭐ BLOCO “POR QUE CONFIAR EM MIM?” */}
      <Section className="bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif">Por que confiar em mim?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Atendimento humanizado", desc: "Um olhar atento para quem você é, além dos sintomas.", icon: Heart },
            { title: "Ambiente seguro", desc: "Sigilo absoluto e total liberdade para ser você mesmo(a).", icon: ShieldCheck },
            { title: "Clareza no processo", desc: "Você entende cada passo da sua evolução terapêutica.", icon: Sparkles },
            { title: "Sem julgamentos", desc: "Um espaço de acolhimento para todas as suas dores.", icon: UserCheck },
            { title: "Evolução emocional", desc: "Foco em ferramentas práticas para o seu dia a dia.", icon: ArrowRight },
            { title: "Acompanhamento próximo", desc: "Presença constante e suporte na sua jornada.", icon: Calendar },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-premium group"
            >
              <card.icon className="w-10 h-10 text-brand-accent mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-serif font-medium mb-3">{card.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 📲 CTA INTERMEDIÁRIO */}
      <section className="bg-brand-accent text-white py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-4xl font-serif leading-tight">
            Você não precisa passar por isso sozinho(a). <br />
            <span className="italic opacity-90">Me chama no WhatsApp e vamos conversar.</span>
          </h2>
          <a 
            href={WHATSAPP_URL} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-3 bg-white text-brand-accent font-semibold py-4 px-10 rounded-full shadow-xl hover:bg-brand-beige transition-colors"
          >
            <MessageCircle className="w-6 h-6" />
            Falar comigo no WhatsApp
          </a>
        </div>
      </section>

      {/* 🧠 BLOCO “COMO FUNCIONA A PRIMEIRA CONSULTA” */}
      <Section className="bg-brand-beige">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif">Como funciona a primeira consulta</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "01", title: "Você me chama", desc: "Clique no botão do WhatsApp e envie uma mensagem inicial." },
            { step: "02", title: "Agendamos", desc: "Escolhemos o melhor dia e horário para sua realidade." },
            { step: "03", title: "Primeira sessão", desc: "Realizamos seu primeiro contato terapêutico com calma." },
          ].map((item, i) => (
            <div key={i} className="relative p-8 bg-white rounded-3xl border border-gray-100">
              <span className="absolute -top-4 -left-4 w-12 h-12 bg-brand-accent text-white rounded-full flex items-center justify-center font-serif text-xl shadow-lg">
                {item.step}
              </span>
              <h3 className="text-xl font-serif font-medium mb-4 mt-2">{item.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-center mt-12 text-brand-accent font-medium italic">
          "Primeiro contato leve, sem pressão e totalmente sigiloso."
        </p>
      </Section>

      {/* 📸 BLOCO “MAIS SOBRE MIM” */}
      <Section className="bg-white overflow-hidden">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif">Mais sobre mim</h2>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-8 snap-x no-scrollbar">
          {[
            { src: BASTIDORES_IMAGES[0], label: "Ambiente acolhedor" },
            { src: BASTIDORES_IMAGES[1], label: "Atendimento com escuta ativa" },
            { src: BASTIDORES_IMAGES[2], label: "Cuidando de pessoas com propósito" },
          ].map((img, i) => (
            <div key={i} className="min-w-[80%] md:min-w-[40%] snap-center space-y-4">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-md">
                <img 
                  src={img.src} 
                  alt={img.label} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-center text-sm font-medium text-brand-muted italic">{img.label}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 🚀 CTA FINAL (DECISÃO) */}
      <section className="bg-brand-beige py-24 px-6 text-center border-t border-gray-100">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto space-y-10"
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif">Você merece cuidar da sua saúde emocional.</h2>
            <p className="text-lg text-brand-muted">Dê o primeiro passo hoje. Estou aqui para te ajudar.</p>
          </div>

          <div className="space-y-6">
            <WhatsAppButton className="w-full md:w-auto" />
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-brand-muted uppercase tracking-widest font-medium">
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Atendimento acolhedor</span>
              <span className="w-1 h-1 bg-brand-muted rounded-full" />
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Sigilo total</span>
              <span className="w-1 h-1 bg-brand-muted rounded-full" />
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> Sem compromisso inicial</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 📍 RODAPÉ */}
      <footer className="bg-white py-12 px-6 border-t border-gray-100 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif font-medium">Gabriely Trindade</h3>
            <p className="text-brand-muted flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4" /> Tatuapé - São Paulo/SP
            </p>
          </div>

          <div className="flex justify-center gap-6">
            <a 
              href={INSTAGRAM_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 rounded-full bg-brand-beige text-brand-accent hover:bg-brand-accent hover:text-white transition-all"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-3 rounded-full bg-brand-beige text-brand-accent hover:bg-brand-accent hover:text-white transition-all"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
          </div>

          <div className="pt-8 border-t border-gray-50 text-xs text-brand-muted uppercase tracking-widest">
            © {new Date().getFullYear()} Gabriely Trindade | Todos os direitos reservados
          </div>
        </div>
      </footer>
    </div>
  );
}
