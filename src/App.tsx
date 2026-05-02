/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { 
  CheckCircle2, 
  ChevronDown, 
  Clock, 
  Flame, 
  Leaf, 
  PlusCircle, 
  ShieldCheck, 
  Star, 
  Zap,
  ArrowRight,
  Utensils,
  ShoppingBag,
  Heart,
  Minus
} from 'lucide-react';
import { useState } from 'react';

// Pricing Constant
const PRICE = "R$ 14,90";

const FlashSaleBar = () => (
  <div className="bg-red-600 text-white py-2 px-4 text-center text-xs font-bold uppercase tracking-[0.2em] z-[60] relative">
    🔥 OFERTA DE LANÇAMENTO: ACABA EM <span className="font-mono">05:42</span>
  </div>
);

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 h-14 flex items-center justify-between px-6 md:px-12">
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
        <Leaf className="text-white w-5 h-5" />
      </div>
      <span className="font-bold text-xl tracking-tight text-gray-900">Sopa<span className="text-green-600 italic">Seca</span></span>
    </div>
    <a 
      href="#cta" 
      className="hidden md:flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-full transition-all transform hover:scale-105 active:scale-95 text-sm uppercase tracking-wider"
    >
      Comprar Agora
    </a>
  </nav>
);

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 100]);

  return (
    <section className="relative min-h-[80vh] pt-20 pb-12 flex flex-col items-center justify-center overflow-hidden bg-stone-50">
      <motion.div 
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=1920" 
          alt="Healthy Soup"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-4 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-widest mb-6">
            Método Testado e Comprovado
          </span>
          <h1 className="text-4xl md:text-7xl font-black text-slate-900 leading-[1.1] mb-4 tracking-tight">
            Desinfle em <span className="text-green-600">7 Dias</span> e Perca Barriga Sem Dietas Malucas
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl mx-auto italic">
            Descubra o segredo das sopas que derretem gordura e combatem o inchaço — por menos que um salgado.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a 
            id="hero-cta-1"
            href="#offer" 
            className="group w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 px-10 rounded-2xl text-xl shadow-2xl shadow-orange-200 transition-all flex items-center justify-center gap-3"
          >
            QUERO EMAGRECER AGORA
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-slate-500 font-medium">
          <div className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-green-500" /> Compra 100% Segura</div>
          <div className="flex items-center gap-1"><Clock className="w-4 h-4 text-green-500" /> Acesso Imediato</div>
          <div className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-green-500" /> Garantia de 7 Dias</div>
        </div>
      </div>
      
      <div className="absolute bottom-10 animate-bounce">
        <ChevronDown className="text-slate-300 w-8 h-8" />
      </div>
    </section>
  );
};

const PainAgitation = () => {
  const pains = [
    { title: "Frustração", desc: "Cansada de começar na segunda e desistir na quarta?" },
    { title: "Efeito Sanfona", desc: "Você perde 2kg e ganha 3kg logo em seguida?" },
    { title: "Roupas", desc: "Aquela calça favorita já não fecha mais com conforto?" },
    { title: "Inchaço", desc: "Parece que você está sempre 'cheia' e pesada?" }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Por que é tão difícil perder barriga?</h2>
          <p className="text-slate-600 text-lg">A maioria das pessoas falha porque tenta dietas impossíveis de manter. O segredo não é comer menos, é comer o que limpa seu organismo.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pains.map((pain, idx) => (
            <motion.div 
              key={idx}
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              className="p-8 rounded-3xl bg-stone-50 border border-stone-100 flex items-start gap-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center flex-shrink-0">
                <Minus className="text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{pain.title}</h3>
                <p className="text-slate-600 leading-relaxed">{pain.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Solution = () => (
  <section className="py-24 bg-green-950 text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
       <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800" alt="greenery" className="h-full object-cover" referrerPolicy="no-referrer" />
    </div>
    
    <div className="container mx-auto px-6 max-w-6xl relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-green-400 font-bold uppercase tracking-widest text-sm mb-4 block">A Solução Prática</span>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">Chegou o Guia <span className="text-green-400 font-serif italic font-normal">Sopa Seca Barriga</span></h2>
          <p className="text-green-100/80 text-xl leading-relaxed mb-8">
            Um compilado prático com as 50 melhores receitas de sopas terapêuticas criadas para limpar seu fígado, acelerar o metabolismo e dar adeus ao inchaço abdominal.
          </p>
          <ul className="space-y-6">
            {[
              "Receitas fáceis que ficam prontas em 20 minutos",
              "Ingredientes baratos encontrados em qualquer mercado",
              "Sabor gourmet que toda a família vai amar",
              "Fórmulas que tiram a vontade de comer doces"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-lg">
                <CheckCircle2 className="text-green-400 w-6 h-6 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-[40px] bg-gradient-to-br from-green-500/20 to-orange-500/20 backdrop-blur-2xl border border-white/10 p-8 flex flex-col justify-center items-center text-center">
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="w-12 h-12 text-green-400" />
            </div>
            <h3 className="text-2xl font-bold mb-2 tracking-tight">O Que Você Recebe:</h3>
            <p className="text-green-200">PDF Completo + Plano de 7 dias + Lista de Compras Express</p>
            <div className="mt-8 py-3 px-6 bg-green-500 text-green-950 font-bold rounded-full text-sm uppercase tracking-widest">
              Apenas R$ 14,90
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-stone-50 overflow-hidden">
    <div className="container mx-auto px-6 max-w-6xl">
      <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">Histórias Reais de Quem Testou</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: "Mariana S.", weight: "-4kg em 7 dias", text: "Eu achava que ia passar fome, mas as sopas são super nutritivas. O melhor foi ver a calça jeans voltando a fechar sem esforço!" },
          { name: "Roberto L.", weight: "Mais disposição", text: "Minha digestão melhorou 100%. Me sinto mais leve, menos inchado e com muito mais energia pra trabalhar." },
          { name: "Cristina F.", weight: "-12kg no total", text: "Comecei com o desafio de 7 dias e não parei mais. É fácil de fazer e os temperos são uma delícia. Recomendo pra todos." }
        ].map((t, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-orange-400 text-orange-400" />)}
            </div>
            <p className="text-slate-600 mb-6 italic">"{t.text}"</p>
            <div className="mt-auto">
              <p className="font-bold text-slate-900">{t.name}</p>
              <p className="text-green-600 text-sm font-bold uppercase tracking-widest">{t.weight}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BonusSection = () => (
  <section className="py-24 bg-white">
    <div className="container mx-auto px-6 max-w-5xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Presentes Exclusivos para Você</h2>
        <p className="text-slate-600">Comprando hoje, você leva estes 3 bônus totalmente gratuitos.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Termogênicos Naturais", icon: <Flame className="text-orange-500" />, value: "<s>R$ 29,00</s>", desc: "Os temperos que aceleram a queima de gordura enquanto você dorme." },
          { title: "Guia Anti-Doces", icon: <Zap className="text-blue-500" />, value: "<s>R$ 37,00</s>", desc: "Dicas simples para controlar a compulsão por açúcar e carboidratos." },
          { title: "Lista de Compras", icon: <ShoppingBag className="text-green-500" />, value: "<s>R$ 15,00</s>", desc: "Otimize seu tempo no supermercado e economize dinheiro." }
        ].map((b, i) => (
          <div key={i} className="relative p-8 rounded-3xl border-2 border-dashed border-slate-200 group hover:border-green-500 transition-colors">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-50 transition-colors">
              {b.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{b.title}</h3>
            <p className="text-slate-500 mb-4">{b.desc}</p>
            <p className="text-xs uppercase tracking-widest font-bold text-gray-400" dangerouslySetInnerHTML={{ __html: `${b.value} - GRÁTIS` }} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left hover:text-green-600 transition-colors"
      >
        <span className="text-lg font-bold text-slate-900">{question}</span>
        <PlusCircle className={`w-6 h-6 transition-transform ${isOpen ? 'rotate-45' : ''}`} />
      </button>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-4 text-slate-600 leading-relaxed"
        >
          {answer}
        </motion.div>
      )}
    </div>
  );
};

const OfferSection = () => (
  <section id="offer" className="py-24 bg-stone-50">
    <div className="container mx-auto px-6 max-w-4xl">
      <div className="bg-white rounded-[48px] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-green-600 p-6 text-center text-white text-sm font-bold uppercase tracking-[0.2em]">
          Oferta por Tempo Limitado
        </div>
        <div className="p-10 md:p-20 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8">Comece sua transformação hoje</h2>
          
          <div className="flex flex-col items-center gap-4 mb-12">
            <span className="text-slate-400 line-through text-2xl">R$ 97,00</span>
            <div className="flex items-center gap-2">
              <span className="text-slate-900 text-lg md:text-2xl font-medium">Apenas</span>
              <span className="text-6xl md:text-8xl font-black text-green-600 tracking-tight">{PRICE}</span>
            </div>
            <p className="text-red-600 font-bold animate-pulse text-sm">⚠️ ÚLTIMAS VAGAS COM ESTE VALOR!</p>
          </div>

          <div className="space-y-4 mb-12 max-w-sm mx-auto">
            {["50 Receitas Exclusivas", "3 Bônus Especiais", "Suporte VIP via Email", "Atualizações Vitalícias"].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-600">
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>

          <a 
            id="offer-cta-2"
            href="https://pay.example.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full max-w-md mx-auto bg-orange-500 hover:bg-orange-600 text-white font-black py-6 px-10 rounded-2xl text-2xl shadow-xl shadow-orange-200 transition-all hover:scale-[1.02] active:scale-95"
          >
            SIM! QUERO O GUIA AGORA
          </a>

          <div className="mt-8 flex justify-center items-center gap-4 opacity-50 grayscale transition-all hover:grayscale-0">
             <img src="https://img.icons8.com/color/48/visa.png" alt="visa" className="w-8" />
             <img src="https://img.icons8.com/color/48/mastercard.png" alt="mastercard" className="w-8" />
             <img src="https://img.icons8.com/color/48/paypal.png" alt="paypal" className="w-8" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Guarantee = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6 max-w-4xl">
      <div className="flex flex-col md:flex-row items-center gap-12 p-12 rounded-3xl bg-green-50 border border-green-100">
        <div className="w-32 h-32 md:w-48 md:h-48 flex-shrink-0">
          <ShieldCheck className="w-full h-full text-green-600" />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Garantia Blindada de 7 Dias</h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Se você não amar as receitas, se não sentir seu corpo desinchar ou se simplesmente se arrepender da compra por qualquer motivo, nós devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="font-sans text-slate-900 selection:bg-green-100 selection:text-green-900 scroll-smooth">
      <FlashSaleBar />
      <Navbar />
      <Hero />
      
      <div className="py-4 bg-green-600 text-white overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="flex gap-12 font-black text-xl uppercase tracking-widest opacity-50"
        >
          {[...Array(10)].map((_, i) => (
             <div key={i} className="flex items-center gap-4">
               EMAGREÇA COM SAÚDE <Star className="w-5 h-5 fill-white" /> DERRETA GORDURA <Star className="w-5 h-5 fill-white" /> SEM PASSAR FOME <Star className="w-5 h-5 fill-white" />
             </div>
          ))}
        </motion.div>
      </div>

      <PainAgitation />
      <Solution />
      <Testimonials />
      <BonusSection />
      
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-16">Perguntas Frequentes</h2>
          <div className="max-w-2xl mx-auto">
            <FAQItem 
              question="Funciona para quem tem pouco tempo?" 
              answer="Com certeza! Criamos o guia pensando justamente em quem tem uma rotina corrida. As sopas ficam prontas em 20-30 minutos e você pode congelar porções para a semana toda." 
            />
            <FAQItem 
              question="Vou receber o guia em casa?" 
              answer="Não, este é um produto 100% digital em formato PDF. Você receberá o acesso imediato no seu e-mail assim que o pagamento for confirmado." 
            />
            <FAQItem 
              question="Sou vegetariana, posso fazer?" 
              answer="Sim! O guia contém diversas opções totalmente vegetarianas e adaptações para quase todas as receitas." 
            />
            <FAQItem 
              question="Como recebo o acesso?" 
              answer="Após a aprovação do pagamento, você recebe um link automático da Hotmart/Eduzz/Kiwify diretamente no seu e-mail de compra." 
            />
          </div>
        </div>
      </section>

      <OfferSection />
      <Guarantee />

      <footer className="py-12 bg-slate-900 text-slate-400 text-center px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
              <Leaf className="text-white w-4 h-4" />
            </div>
            <span className="font-bold text-white tracking-tight">SopaSeca</span>
          </div>
          <p className="text-sm mb-6 max-w-xl mx-auto">
            Os resultados podem variar de pessoa para pessoa. Este guia não substitui orientação médica ou nutricional profissional. Consulte seu médico antes de iniciar qualquer mudança drástica na alimentação.
          </p>
          <div className="flex justify-center gap-8 mb-8 text-xs uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Contato</a>
          </div>
          <p className="text-[10px] opacity-40">© 2026 Sopa Seca Barriga Corp. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
