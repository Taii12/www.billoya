import React from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center hero-gradient relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-2 h-2 bg-primary rounded-full floating-animation"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-accent rounded-full floating-animation" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-20 w-3 h-3 bg-primary/50 rounded-full floating-animation" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-accent/50 rounded-full floating-animation" style={{animationDelay: '3s'}}></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient">
            BILLOYÁ
          </h1>
          
          {/* Subtitle */}
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-foreground">
            Sacerdote, Oraculista e Trabalhador da Espiritualidade
          </h2>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-4xl mx-auto">
            Conectando você aos planos espirituais para respostas, direção e transformação. 
            Mais de 18 anos de experiência com a força viva dos Orixás, Umbanda, Quimbanda e Bruxaria.
          </p>

          {/* Experience Badge */}
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-6 py-3 mb-8 mystical-glow">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-foreground font-medium">18+ Anos de Experiência</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://wa.me/message/KRVCPKYHYZ7SJ1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 pulse-glow"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Faça uma Consulta</span>
            </a>
            
            <a
              href="#about"
              className="inline-flex items-center space-x-2 bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
            >
              <span>Conheça Minha História</span>
            </a>
          </div>

          {/* Quote */}
          <div className="mt-12">
            <blockquote className="text-lg italic text-muted-foreground border-l-4 border-primary pl-6 max-w-2xl mx-auto">
              "Se você chegou até aqui, não é por acaso. A espiritualidade te guiou até mim."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

