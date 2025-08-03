import React from 'react';
import { 
  CreditCard, 
  Star, 
  Heart, 
  Sparkles, 
  Trash2, 
  TrendingUp 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Consulta de Cartas",
      description: "Leitura através do baralho cigano e tarô, revelando verdades sobre seu passado, presente e futuro.",
      icon: CreditCard,
      color: "text-primary"
    },
    {
      id: 2,
      title: "Kabala de Exu",
      description: "Trabalho direto com as forças de Exu para abertura de caminhos e resolução de questões complexas.",
      icon: Star,
      color: "text-accent"
    },
    {
      id: 3,
      title: "Amarração Amorosa",
      description: "Rituais poderosos para união e fortalecimento de laços amorosos, com responsabilidade espiritual.",
      icon: Heart,
      color: "text-red-400"
    },
    {
      id: 4,
      title: "Limpeza Espiritual",
      description: "Limpeza pessoal, residencial e empresarial para remoção de energias negativas e obstáculos.",
      icon: Sparkles,
      color: "text-blue-400"
    },
    {
      id: 5,
      title: "Destruição de Rival",
      description: "Trabalhos para neutralizar influências negativas e pessoas que atrapalham seu caminho.",
      icon: Trash2,
      color: "text-orange-400"
    },
    {
      id: 6,
      title: "Abertura de Caminhos",
      description: "Desbloqueio de oportunidades e remoção de obstáculos em todas as áreas da vida.",
      icon: TrendingUp,
      color: "text-green-400"
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Nossos Serviços
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Trabalhos espirituais especializados para transformar sua vida e abrir novos caminhos.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className="bg-card border border-border rounded-2xl p-6 card-hover group"
                >
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-full bg-background flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className={`w-6 h-6 ${service.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground ml-4">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="mt-6">
                    <a
                      href="https://wa.me/message/KRVCPKYHYZ7SJ1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:text-accent transition-colors duration-300 font-medium"
                    >
                      Saiba mais
                      <TrendingUp className="w-4 h-4 ml-2" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 mystical-glow">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Precisa de Orientação Espiritual?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Cada caso é único e merece atenção especializada. Entre em contato para uma consulta personalizada.
              </p>
              <a
                href="https://wa.me/message/KRVCPKYHYZ7SJ1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 mystical-glow"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Agendar Consulta
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

