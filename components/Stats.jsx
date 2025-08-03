import React from 'react';
import { Globe, Users, Video, MapPin } from 'lucide-react';

const Stats = () => {
  const stats = [
    {
      number: "500+",
      label: "Trabalhos Realizados",
      description: "Rituais e trabalhos espirituais concluídos com sucesso",
      icon: MapPin,
      color: "text-primary"
    },
    {
      number: "1000+",
      label: "Atendimentos Presenciais",
      description: "Consultas realizadas pessoalmente",
      icon: Users,
      color: "text-accent"
    },
    {
      number: "2500+",
      label: "Atendimentos Virtuais",
      description: "Consultas online para todo o mundo",
      icon: Video,
      color: "text-blue-400"
    },
    {
      number: "13",
      label: "Países Atendidos",
      description: "Alcance global dos serviços espirituais",
      icon: Globe,
      color: "text-green-400"
    }
  ];

  const countries = [
    "Brasil", "Argentina", "Austrália", "Bolívia", "Canadá", 
    "Espanha", "EUA", "França", "Inglaterra", "Itália", 
    "México", "Nova Zelândia", "Portugal", "Uruguai"
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Atendimento Global
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Mais de 18 anos conectando pessoas aos planos espirituais ao redor do mundo.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="text-center bg-card border border-border rounded-2xl p-8 card-hover"
                >
                  <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-4 mystical-glow">
                    <IconComponent className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  
                  <div className="text-4xl font-bold text-foreground mb-2">
                    {stat.number}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {stat.label}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Countries Section */}
          <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 mystical-glow">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Países Atendidos
              </h3>
              <p className="text-muted-foreground">
                Levando orientação espiritual para pessoas ao redor do mundo
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {countries.map((country, index) => (
                <div
                  key={index}
                  className="text-center p-3 bg-background/50 rounded-lg border border-border card-hover"
                >
                  <span className="text-sm font-medium text-foreground">
                    {country}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-6 bg-primary/10 border border-primary/20 rounded-full px-8 py-6 mystical-glow">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">18+</div>
                <div className="text-sm text-muted-foreground">Anos de Experiência</div>
              </div>
              
              <div className="w-px h-12 bg-border"></div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">4000+</div>
                <div className="text-sm text-muted-foreground">Vidas Transformadas</div>
              </div>
              
              <div className="w-px h-12 bg-border"></div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Disponibilidade</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;

