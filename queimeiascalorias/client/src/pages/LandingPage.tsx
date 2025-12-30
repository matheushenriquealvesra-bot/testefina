import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Clock, Heart, ShieldCheck, Star, Utensils } from "lucide-react";
import heroImage from "@assets/generated_images/healthy_delicious_gourmet_meal_for_hero_section.png";
import juiceImage from "@assets/generated_images/fresh_green_juice_with_ingredients.png";
import breakfastImage from "@assets/generated_images/healthy_breakfast_bowl_with_yogurt_and_berries.png";
import lifestyleImage from "@assets/generated_images/woman_happy_cooking_healthy_food.png";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function LandingPage() {
  const whatsappLink = "https://wa.me/?text=Quero%20receber%20as%20receitas%20agora"; // Placeholder link

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="font-display font-bold text-xl md:text-2xl text-primary flex items-center gap-2">
            <Utensils className="h-6 w-6" />
            <span>+500 Receitas</span>
          </div>
          <Button 
            asChild 
            className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-6 shadow-md hover:shadow-lg transition-all"
          >
            <a href={whatsappLink}>Receber Receitas</a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-b from-muted to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/20 rounded-l-[100px] -z-10 hidden lg:block" />
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary-foreground text-sm font-semibold border border-secondary/20">
                <Star className="h-4 w-4 fill-secondary text-secondary" />
                <span>Oferta Especial: Receba antes, pague depois</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
                Controle a Glicemia <span className="text-primary italic">Sem Abrir Mão do Sabor</span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
                Descubra mais de 500 receitas deliciosas, seguras e fáceis de fazer. Volte a ter prazer em comer com saúde e tranquilidade.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button 
                  asChild 
                  size="lg" 
                  className="bg-secondary hover:bg-secondary/90 text-white font-bold text-lg h-14 px-8 rounded-full shadow-lg shadow-secondary/20 transition-transform hover:scale-105"
                >
                  <a href={whatsappLink}>
                    Receber receitas agora
                  </a>
                </Button>
                <div className="flex items-center gap-2 text-sm text-slate-500 justify-center sm:justify-start mt-2 sm:mt-0">
                  <Clock className="h-4 w-4" />
                  <span>Acesso em 30 segundos</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm font-medium text-slate-600 pt-4">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-xs overflow-hidden">
                       {/* Avatar placeholders */}
                       <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400" />
                    </div>
                  ))}
                </div>
                <p>Junte-se a mais de 12.000 famílias saudáveis</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={heroImage} 
                  alt="Prato delicioso e saudável para diabéticos" 
                  className="w-full h-auto object-cover"
                />
                
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-slate-100">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-900">Almoço Equilibrado</p>
                      <p className="text-sm text-slate-500">Baixo índice glicêmico</p>
                    </div>
                    <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                      Aprovado
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-200 rounded-full blur-3xl opacity-50 z-0" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-green-200 rounded-full blur-3xl opacity-50 z-0" />
            </motion.div>
          </div>
        </div>
      </header>

      {/* Empathy/Problem Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Você sente <span className="text-red-500">medo</span> na hora de comer?
            </h2>
            <p className="text-lg text-slate-600">
              Sabemos como é difícil. A insegurança de não saber o que pode ou não comer, o medo de ver a glicemia subir, e a frustração de comer comidas sem graça todos os dias.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <ShieldCheck className="h-10 w-10 text-primary" />,
                title: "Insegurança",
                desc: "Medo constante de errar na alimentação e passar mal."
              },
              {
                icon: <Utensils className="h-10 w-10 text-primary" />,
                title: "Monotonia",
                desc: "Cansado de comer sempre a mesma coisa sem sabor."
              },
              {
                icon: <Clock className="h-10 w-10 text-primary" />,
                title: "Dificuldade",
                desc: "Falta de ideias para pratos práticos no dia a dia."
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 bg-muted rounded-2xl border border-transparent hover:border-primary/20 transition-colors"
              >
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm mb-6 mx-auto md:mx-0">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-center md:text-left">{item.title}</h3>
                <p className="text-slate-600 text-center md:text-left">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-muted relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
               <img 
                  src={lifestyleImage} 
                  alt="Cozinhando com alegria" 
                  className="rounded-2xl shadow-xl w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg max-w-xs border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-full">
                      <Heart className="h-6 w-6 text-green-600 fill-green-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">+Saúde</p>
                      <p className="text-sm text-slate-500">Controle total</p>
                    </div>
                  </div>
                </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                Imagine comer bem e ter uma vida normal novamente
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Preparamos um material completo para devolver a sua liberdade na cozinha. O e-book <strong>+500 Receitas para Diabéticos</strong> foi criado para quem quer praticidade, sabor e saúde no mesmo prato.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Receitas testadas e aprovadas",
                  "Ingredientes fáceis de encontrar",
                  "Opções para todas as refeições do dia",
                  "Explicações simples passo a passo"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <Button 
                asChild
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-white font-bold px-8 rounded-full shadow-lg"
              >
                 <a href={whatsappLink}>Quero conhecer as receitas</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Recipes Showcase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O que você vai encontrar?</h2>
            <p className="text-slate-600">Um cardápio completo, variado e delicioso para nunca mais enjoar da dieta.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img src={breakfastImage} alt="Café da Manhã" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Café da Manhã</h3>
                <p className="text-slate-600">Comece o dia com energia e glicemia controlada. Pães, iogurtes e vitaminas.</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img src={heroImage} alt="Almoço e Jantar" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Almoço e Jantar</h3>
                <p className="text-slate-600">Refeições completas, saborosas e que saciam a fome de verdade.</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img src={juiceImage} alt="Sucos Detox" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Sucos e Lanches</h3>
                <p className="text-slate-600">Opções refrescantes e nutritivas para os intervalos das refeições.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing / Offer Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-2xl border border-primary/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-secondary text-white text-xs font-bold px-4 py-2 rounded-bl-xl uppercase tracking-wider">
              Oferta Limitada
            </div>
            
            <h2 className="text-3xl font-bold mb-2">Pacote Completo</h2>
            <div className="flex flex-col items-center gap-2 mb-6">
              <div className="flex items-center gap-2 text-primary font-medium">
                <Check className="h-4 w-4" />
                <span>+500 receitas</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-medium">
                <Check className="h-4 w-4" />
                <span>receitas fáceis</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-medium">
                <Check className="h-4 w-4" />
                <span>acesso vitalício</span>
              </div>
              <div className="flex items-center gap-2 text-primary font-medium">
                <Check className="h-4 w-4" />
                <span>receitas aprovadas por especialistas</span>
              </div>
            </div>
            <p className="text-slate-600 mb-8">Confiança total: receba o material e comprove a qualidade.</p>
            
            <div className="flex justify-center items-end gap-2 mb-8">
              <span className="text-2xl text-slate-400 line-through font-medium">R$ 67,00</span>
              <span className="text-5xl font-bold text-primary">R$ 14,99</span>
            </div>

            <Button 
              asChild 
              size="lg" 
              className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-bold text-lg h-16 px-12 rounded-xl shadow-lg shadow-green-600/20 mb-4 animate-pulse"
            >
              <a href={whatsappLink}>
                Quero minhas receitas agora
              </a>
            </Button>
            
            <p className="text-xs text-slate-500">
              *Promoção válida por tempo limitado. O valor pode voltar ao normal a qualquer momento.
            </p>

            <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="font-bold text-slate-900">+500</div>
                <div className="text-xs text-slate-500">Receitas</div>
              </div>
              <div>
                <div className="font-bold text-slate-900">100%</div>
                <div className="text-xs text-slate-500">Online</div>
              </div>
              <div>
                <div className="font-bold text-slate-900">4.9/5</div>
                <div className="text-xs text-slate-500">Avaliações</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">Como funciona o acesso?</h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { num: "1", title: "Clique no Botão", desc: "Clique em um dos botões desta página para falar no WhatsApp." },
              { num: "2", title: "Receba o Material", desc: "Enviaremos o arquivo completo diretamente para você." },
              { num: "3", title: "Aproveite", desc: "Comece a cozinhar pratos deliciosos hoje mesmo!" }
            ].map((step, i) => (
              <div key={i} className="text-center relative">
                <div className="w-16 h-16 bg-primary text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10">
                  {step.num}
                </div>
                {i !== 2 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-slate-200 -z-0" />
                )}
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Comece a comer bem hoje mesmo
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            Não deixe para depois. Sua saúde e bem-estar merecem esse cuidado. Aproveite o preço promocional agora.
          </p>
          <Button 
            asChild 
            size="lg" 
            className="bg-white text-primary hover:bg-slate-100 font-bold text-lg h-16 px-12 rounded-full shadow-xl"
          >
            <a href={whatsappLink}>
              GARANTIR MEU ACESSO POR R$ 14,99
            </a>
          </Button>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 text-center text-sm">
        <div className="container mx-auto px-4">
          <p className="mb-4">© 2024 +500 Receitas Saudáveis. Todos os direitos reservados.</p>
          <p>Este produto não substitui o aconselhamento médico profissional.</p>
        </div>
      </footer>
    </div>
  );
}
