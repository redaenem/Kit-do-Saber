import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Brain, 
  Calculator, 
  BookOpen, 
  Puzzle, 
  Palette, 
  Clock, 
  ShieldCheck, 
  Play,
  ArrowRight,
  Star,
  Smartphone,
  Frown,
  Zap,
  Target,
  Gift,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

// --- Components ---

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 45,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="flex gap-2 items-center justify-center font-mono text-xl font-bold text-brand-primary">
      <div className="bg-white px-3 py-2 rounded-lg shadow-sm border border-brand-primary/20">{format(timeLeft.hours)}</div>
      <span>:</span>
      <div className="bg-white px-3 py-2 rounded-lg shadow-sm border border-brand-primary/20">{format(timeLeft.minutes)}</div>
      <span>:</span>
      <div className="bg-white px-3 py-2 rounded-lg shadow-sm border border-brand-primary/20">{format(timeLeft.seconds)}</div>
    </div>
  );
};

const Section = ({ children, className = "", id = "" }: { children: React.ReactNode, className?: string, id?: string }) => (
  <section id={id} className={`py-16 px-6 md:py-24 ${className}`}>
    <div className="max-w-5xl mx-auto">
      {children}
    </div>
  </section>
);

const Button = ({ children, onClick, className = "", variant = "primary" }: { children: React.ReactNode, onClick?: () => void, className?: string, variant?: 'primary' | 'secondary' | 'accent' | 'purple' }) => {
  const variants = {
    primary: "bg-brand-primary text-white shadow-brand-primary/20",
    secondary: "bg-brand-secondary text-white shadow-brand-secondary/20",
    accent: "bg-brand-accent text-slate-900 shadow-brand-accent/20",
    purple: "bg-brand-purple text-white shadow-brand-purple/20",
  };
  
  return (
    <button 
      onClick={onClick}
      className={`pill-button flex items-center justify-center gap-2 text-lg md:text-xl shadow-lg ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-brand-primary transition-colors group"
      >
        <span className="text-lg font-bold pr-8">{question}</span>
        <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-primary' : 'text-slate-400 group-hover:text-brand-primary'}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-slate-600 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const scrollToOffers = () => {
    document.getElementById('offers')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-brand-primary selection:text-white">
      {/* Promo Bar */}
      <div className="bg-brand-primary text-white py-2 px-4 text-center text-sm font-medium sticky top-0 z-50">
        🔥 Promoção de lançamento: Restam poucas horas!
      </div>

      {/* Hero Section */}
      <Section className="bg-white overflow-hidden relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-primary/10 text-brand-primary px-4 py-1 rounded-full text-sm font-bold mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>O preferido de mais de 5.000 pais</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Transforme o aprendizado do seu filho em algo <span className="text-brand-primary italic">divertido</span> em apenas 15 minutos por dia
            </h1>
            <div className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Mais de 200 atividades educativas que desenvolvem inteligência, lógica, leitura e matemática para crianças de 4 a 10 anos.
            </div>
            <ul className="space-y-4 mb-10 inline-block text-left">
              {[
                "Material pronto para imprimir",
                "Crianças aprendem brincando",
                "Ideal para usar em casa"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="text-brand-accent w-6 h-6 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Button onClick={scrollToOffers} className="w-full md:w-auto mx-auto">
                QUERO O KIT AGORA <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Video Section */}
      <Section className="bg-slate-50">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Veja como centenas de pais estão ajudando seus filhos a aprender de forma divertida
          </h2>
        </div>
        <div className="max-w-4xl mx-auto aspect-video bg-slate-900 rounded-3xl shadow-2xl flex items-center justify-center relative group cursor-pointer overflow-hidden">
          <img 
            src="https://picsum.photos/seed/video-thumb/1280/720?blur=2" 
            alt="Video thumbnail" 
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-brand-primary rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-white fill-current ml-1" />
            </div>
            <span className="text-white font-bold text-lg tracking-wide uppercase">Assistir Vídeo</span>
          </div>
        </div>
      </Section>

      {/* Pain Points */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Seu filho apresenta algum desses sinais?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Muitos pais enfrentam isso todos os dias. A verdade é que crianças aprendem melhor quando o aprendizado parece um jogo.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { text: "Passa muito tempo no celular", icon: Smartphone },
            { text: "Não gosta de estudar", icon: Frown },
            { text: "Tem dificuldade em matemática", icon: Calculator },
            { text: "Perde a concentração rápido", icon: Clock },
            { text: "Fica entediado com tarefas da escola", icon: Zap }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4"
            >
              <div className="bg-red-50 p-3 rounded-xl">
                <XCircle className="w-6 h-6 text-red-500" />
              </div>
              <span className="font-medium text-slate-700">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Solution */}
      <Section className="bg-brand-secondary/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Conheça o Kit do Saber</h2>
          <p className="text-lg text-slate-600 mb-8">
            Um caderno de atividades criado para estimular o desenvolvimento integral do seu filho através de atividades divertidas que parecem jogos.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
            {[
              { label: "Inteligência", icon: Brain },
              { label: "Matemática", icon: Calculator },
              { label: "Leitura", icon: BookOpen },
              { label: "Raciocínio", icon: Puzzle },
              { label: "Coordenação", icon: Palette }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <item.icon className="w-6 h-6 text-brand-primary" />
                <span className="font-bold text-xs uppercase tracking-wider">{item.label}</span>
              </div>
            ))}
          </div>
          <p className="text-brand-secondary font-bold italic text-xl">Seu filho aprende sem perceber que está estudando.</p>
        </div>
      </Section>

      {/* What's inside */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">O que vem no kit</h2>
          <p className="text-slate-600">Tudo organizado por nível de dificuldade para garantir o melhor progresso.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            "Mais de 200 atividades educativas",
            "Exercícios de lógica",
            "Desafios matemáticos",
            "Jogos de concentração",
            "Atividades de leitura",
            "Labirintos e quebra-cabeças"
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="bg-brand-accent/20 p-2 rounded-lg mt-1">
                <CheckCircle2 className="w-5 h-5 text-brand-secondary" />
              </div>
              <span className="text-lg font-medium text-slate-700">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* For Whom */}
      <Section className="bg-slate-900 text-white rounded-[40px] mx-4 my-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Para quem é</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Crianças de 4 a 10 anos", icon: Target },
            { title: "Pais que querem estimular o aprendizado", icon: Star },
            { title: "Professores", icon: BookOpen },
            { title: "Reforço escolar em casa", icon: Zap }
          ].map((item, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 text-center">
              <item.icon className="w-10 h-10 mx-auto mb-4 text-brand-accent" />
              <h3 className="font-bold text-lg">{item.title}</h3>
            </div>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Com o Kit do Saber seu filho pode:</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            "Melhorar a concentração",
            "Desenvolver raciocínio lógico",
            "Aprender matemática de forma divertida",
            "Melhorar a leitura",
            "Reduzir o tempo excessivo em telas"
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="bg-brand-accent p-2 rounded-full">
                <CheckCircle2 className="w-5 h-5 text-slate-900" />
              </div>
              <span className="text-lg font-bold text-slate-800">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Offers */}
      <Section id="offers" className="bg-slate-50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Escolha a melhor versão para você</h2>
          <div className="mt-8">
            <CountdownTimer />
            <p className="text-sm text-slate-500 mt-2">Promoção de lançamento termina em breve</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Offer 1 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 flex flex-col"
          >
            <div className="bg-brand-accent/20 text-brand-secondary px-4 py-1 rounded-full text-xs font-bold self-start mb-4">
              OFERTA 1
            </div>
            <h3 className="text-2xl font-bold mb-2">Kit do Saber Essencial</h3>
            <p className="text-slate-500 mb-6">O básico para começar agora.</p>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                <span>Kit completo de atividades educativas</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                <span>Mais de 200 exercícios</span>
              </li>
            </ul>
            
            <div className="mb-6">
              <span className="text-slate-400 line-through text-lg">R$ 47,00</span>
              <div className="text-4xl font-bold text-slate-900">R$ 9,90</div>
            </div>
            
            <Button 
              variant="accent" 
              className="w-full"
              onClick={() => window.open('https://pay.kirvano.com/a796e41b-45d5-4142-8a1b-4eaea60ce5cb', '_blank')}
            >
              QUERO O KIT AGORA
            </Button>
          </motion.div>

          {/* Offer 2 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl shadow-2xl border-2 border-brand-purple flex flex-col relative"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-purple text-white px-6 py-1 rounded-full text-sm font-bold shadow-lg">
              MAIS VENDIDA
            </div>
            <div className="bg-brand-purple/10 text-brand-purple px-4 py-1 rounded-full text-xs font-bold self-start mb-4">
              OFERTA 2
            </div>
            <h3 className="text-2xl font-bold mb-2">Kit do Saber Completo</h3>
            <p className="text-slate-500 mb-6">A experiência completa de aprendizado.</p>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-brand-purple" />
                <span>Kit completo de atividades</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <CheckCircle2 className="w-5 h-5 text-brand-purple" />
                <span>Mais de 200 exercícios</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-brand-purple">
                <Gift className="w-5 h-5" />
                <span>BÔNUS: +100 moldes de EVA</span>
              </li>
              <li className="flex items-center gap-3 text-sm font-bold text-brand-purple">
                <Gift className="w-5 h-5" />
                <span>BÔNUS: Manual para pais</span>
              </li>
            </ul>
            
            <div className="mb-6">
              <span className="text-slate-400 line-through text-lg">R$ 97,00</span>
              <div className="text-4xl font-bold text-slate-900">R$ 19,90</div>
            </div>
            
            <Button variant="purple" className="w-full">
              QUERO A VERSÃO COMPLETA
            </Button>
          </motion.div>
        </div>
      </Section>

      {/* Guarantee */}
      <Section>
        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-xl border border-slate-100 flex flex-col md:flex-row items-center gap-12">
          <div className="w-32 h-32 md:w-48 md:h-48 bg-brand-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-16 h-16 md:w-24 md:h-24 text-brand-secondary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Garantia de 7 dias</h2>
            <p className="text-lg text-slate-600 mb-6">
              Se você não gostar do material, basta pedir reembolso e devolveremos seu dinheiro. Sem perguntas. Nosso compromisso é com a satisfação da sua família.
            </p>
            <div className="flex items-center gap-2 text-brand-secondary font-bold">
              <CheckCircle2 className="w-5 h-5" />
              <span>Risco Zero para você</span>
            </div>
          </div>
        </div>
      </Section>

      {/* FAQ Section */}
      <Section id="faq" className="bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
          <p className="text-slate-600">Tire suas dúvidas sobre o Kit do Saber</p>
        </div>
        <div className="max-w-3xl mx-auto bg-slate-50 rounded-[40px] p-6 md:p-10 shadow-inner">
          <FAQItem 
            question="Como recebo o material?" 
            answer="O Kit do Saber é um produto 100% digital. Assim que o pagamento for confirmado, você receberá um e-mail com o link para baixar e imprimir todas as atividades no conforto da sua casa." 
          />
          <FAQItem 
            question="Preciso imprimir tudo de uma vez?" 
            answer="Não! Você tem acesso vitalício ao material. Pode imprimir apenas as atividades que seu filho for realizar no dia, economizando papel e tinta." 
          />
          <FAQItem 
            question="Para qual idade o kit é indicado?" 
            answer="O material foi desenvolvido para crianças de 4 a 10 anos, com atividades que variam do nível básico ao avançado em lógica, matemática e leitura." 
          />
          <FAQItem 
            question="O pagamento é único ou mensal?" 
            answer="O pagamento é único. Você paga apenas uma vez e tem acesso ilimitado a todo o conteúdo do kit escolhido, sem taxas extras ou mensalidades." 
          />
          <FAQItem 
            question="E se eu não gostar do material?" 
            answer="Oferecemos uma garantia incondicional de 7 dias. Se por qualquer motivo você não ficar satisfeito, basta nos enviar um e-mail e devolveremos 100% do seu dinheiro." 
          />
        </div>
      </Section>

      {/* Footer / Anchor Bar */}
      <footer className="bg-slate-900 text-white py-12 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="font-serif text-2xl font-bold mb-4">Kit do Saber</div>
            <p className="text-slate-400 text-sm">© 2026 Kit do Saber. Todos os direitos reservados. Material digital para impressão imediata.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button 
              onClick={() => window.open('https://pay.kirvano.com/a796e41b-45d5-4142-8a1b-4eaea60ce5cb', '_blank')} 
              className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl text-sm font-bold transition-colors"
            >
              Comprar Essencial (R$ 9,90)
            </button>
            <button onClick={scrollToOffers} className="bg-brand-purple px-6 py-3 rounded-xl text-sm font-bold hover:brightness-110 transition-all">
              Comprar Completo (R$ 19,90)
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
