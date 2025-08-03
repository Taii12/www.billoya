import React from 'react';
import { 
  Heart, 
  DollarSign, 
  Sparkles, 
  Zap,
  Users,
  Eye,
  Moon,
  Star
} from 'lucide-react';

const Specialties = () => {
  const specialties = [
    {
      title: "Casos Amorosos",
      description: "Especialista em reconciliação de casais, amarrações amorosas e harmonização de relacionamentos.",
      icon: Heart,
      features: ["Reconciliação de casais", "Amarrações amorosas", "Harmonização de relacionamentos", "Conquista da pessoa amada"]
    },
    {
      title: "Casos Financeiros",
      description: "Abertura de caminhos para prosperidade, desbloqueio financeiro e atração de oportunidades.",
      icon: DollarSign,
      features: ["Abertura financeira", "Atração de oportunidades", "Desbloqueio de recursos", "Prosperidade empresarial"]
    },
    {
      title: "Limpeza Espiritual",
      description: "Limpeza completa de energias negativas em pessoas, residências e empresas.",
      icon: Sparkles,
      features: ["Limpeza pessoal", "Limpeza residencial", "Limpeza empresarial", "Proteção energética"]
    },
    {
      title: "Trabalhos Espirituais",
      description: "Trabalhos especializados para todos os fins, com a força dos Orixás e entidades.",
      icon: Zap,
      features: ["Trabalhos com Orixás", "Rituais de Umbanda", "Trabalhos de Quimbanda", "Bruxaria tradicional"]
    }
  ];

  const otherSkills = [
    { title: "Sacerdote de Umbanda e Quimbanda", icon: Moon },
    { title: "Cartomante e Tarólogo", icon: Star },
    { title: "Médium Sensitivo e Clarividente", icon: Eye },
    { title: "Especialista em Reconciliação", icon: Users }
  ];

  return (
    <section id="specialties" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Especialidades
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Áreas de atuação especializadas com mais de 18 anos de experiência e resultados comprovados.
            </p>
          </div>

          {/* Main Specialties */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {specialties.map((specialty, index) => {
              const IconComponent = specialty.icon;
              return (
                <div
                  key={index}
                  className="bg-background border border-border rounded-2xl p-8 card-hover"
                >
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mystical-glow">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground ml-4">
                      {specialty.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {specialty.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {specialty.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-foreground">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Other Skills */}
          <div className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-8 mystical-glow">
            <h3 className="text-2xl font-bold text-center text-foreground mb-8">
              Outras Atuações
            </h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {otherSkills.map((skill, index) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={index}
                    className="text-center p-4 bg-card/50 rounded-lg border border-border card-hover"
                  >
                    <IconComponent className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold text-foreground text-sm leading-tight">
                      {skill.title}
                    </h4>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Experience Highlight */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center space-x-4 bg-primary/10 border border-primary/20 rounded-full px-8 py-4 mystical-glow">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold text-foreground">
                Especialista em temas delicados que exigem firmeza espiritual
              </span>
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Specialties;

