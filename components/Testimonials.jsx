import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Maria S.",
      location: "São Paulo, SP",
      text: "Billoyá mudou minha vida completamente. Depois da consulta e do trabalho espiritual, consegui reconquistar meu amor e hoje estamos mais unidos do que nunca. Sua precisão é impressionante!",
      rating: 5,
      service: "Amarração Amorosa"
    },
    {
      id: 2,
      name: "Carlos R.",
      location: "Porto Alegre, RS",
      text: "Estava passando por uma fase muito difícil financeiramente. O trabalho de abertura de caminhos que o Billoyá fez foi incrível. Em menos de um mês, surgiram oportunidades que eu nem imaginava.",
      rating: 5,
      service: "Abertura de Caminhos"
    },
    {
      id: 3,
      name: "Ana L.",
      location: "Rio de Janeiro, RJ",
      text: "A limpeza espiritual que fiz com o Billoyá foi transformadora. Sentia uma energia pesada em casa e depois do trabalho, tudo mudou. A paz voltou para minha família.",
      rating: 5,
      service: "Limpeza Espiritual"
    },
    {
      id: 4,
      name: "Roberto M.",
      location: "Belo Horizonte, MG",
      text: "Consulto o Billoyá há mais de 2 anos. Suas previsões sempre se confirmam e os conselhos são certeiros. É um verdadeiro canal espiritual.",
      rating: 5,
      service: "Consulta de Cartas"
    },
    {
      id: 5,
      name: "Fernanda P.",
      location: "Curitiba, PR",
      text: "Estava desesperada com problemas no relacionamento. O trabalho de harmonização de casal que o Billoyá fez salvou meu casamento. Eternamente grata!",
      rating: 5,
      service: "Harmonização de Casal"
    },
    {
      id: 6,
      name: "João V.",
      location: "Salvador, BA",
      text: "A Kabala de Exu que o Billoyá fez para mim abriu caminhos que estavam fechados há anos. Recomendo de olhos fechados!",
      rating: 5,
      service: "Kabala de Exu"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              O que dizem sobre Billoyá
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Depoimentos reais de pessoas que tiveram suas vidas transformadas através dos trabalhos espirituais.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-card border border-border rounded-2xl p-6 card-hover relative"
              >
                {/* Quote Icon */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-primary-foreground" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, index) => (
                    <Star key={index} className="w-4 h-4 text-accent fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Service Badge */}
                <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {testimonial.service}
                </div>

                {/* Author Info */}
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 mystical-glow">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Seja o Próximo a Transformar sua Vida
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Junte-se a milhares de pessoas que já tiveram suas vidas transformadas através dos trabalhos espirituais de Billoyá.
              </p>
              <a
                href="https://wa.me/message/KRVCPKYHYZ7SJ1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 mystical-glow"
              >
                <Star className="w-5 h-5 mr-2" />
                Agendar Minha Consulta
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

