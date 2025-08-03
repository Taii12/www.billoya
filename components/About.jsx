import React from 'react';
import { Eye, Heart, Shield } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Quem é Bill de Oyá?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Uma jornada espiritual que começou cedo, marcada por aparições, sinais e dons que não podiam mais ser ignorados.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <div className="prose prose-lg text-foreground">
                <p className="text-lg leading-relaxed">
                  Eu sou <strong className="text-primary">Bill de Oyá</strong>, conhecido nas redes como <strong className="text-primary">BILLOYÁ</strong> — sacerdote, oraculista e trabalhador da espiritualidade há mais de 18 anos.
                </p>
                
                <p className="text-lg leading-relaxed">
                  Minha caminhada começou cedo, marcada por aparições, sinais e dons espirituais que não podiam mais ser ignorados. Desde então, me tornei canal direto entre os planos espirituais e aqueles que buscam respostas, direção ou transformação.
                </p>
                
                <p className="text-lg leading-relaxed">
                  Trabalho com a força viva dos <strong className="text-accent">Orixás</strong>, com a sabedoria ancestral da <strong className="text-accent">Umbanda</strong>, com o poder direto da <strong className="text-accent">Quimbanda</strong>, e com os caminhos secretos da <strong className="text-accent">Bruxaria</strong>.
                </p>
                
                <p className="text-lg leading-relaxed">
                  Em cada atendimento, quem fala não sou apenas eu: são meus guias, entidades e forças que se expressam através dos oráculos — como o baralho cigano — revelando verdades, abrindo caminhos e propondo soluções.
                </p>
              </div>

              {/* Key Points */}
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center p-4 bg-background/50 rounded-lg border border-border card-hover">
                  <Eye className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Clarividente</h4>
                  <p className="text-sm text-muted-foreground">Visão além do véu espiritual</p>
                </div>
                
                <div className="text-center p-4 bg-background/50 rounded-lg border border-border card-hover">
                  <Heart className="w-8 h-8 text-accent mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Acolhimento</h4>
                  <p className="text-sm text-muted-foreground">Sem julgamentos, com responsabilidade</p>
                </div>
                
                <div className="text-center p-4 bg-background/50 rounded-lg border border-border card-hover">
                  <Shield className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Proteção</h4>
                  <p className="text-sm text-muted-foreground">Firmeza espiritual e força</p>
                </div>
              </div>
            </div>

            {/* Bill de Oyá Images */}
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-border mystical-glow">
                <img 
                  src="/assets/billoya-profile.png" 
                  alt="Bill de Oyá - Sacerdote e Oraculista"
                  className="profile-image"
                />
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full floating-animation"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent/20 rounded-full floating-animation" style={{animationDelay: '2s'}}></div>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="mt-16 text-center">
            <div className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-8 max-w-4xl mx-auto mystical-glow">
              <h3 className="text-2xl font-bold text-primary mb-4">Minha Missão</h3>
              <p className="text-lg text-foreground leading-relaxed">
                Ajudar pessoas que se sentem perdidas a reencontrarem seu caminho, compreendendo que nem sempre a resposta será aquilo que se espera — mas sempre será aquilo que se precisa ouvir. E quando a resposta for dura, existe trabalho espiritual para ajustar, abrir e reconstruir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

