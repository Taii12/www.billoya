import React, { useState } from 'react';
import { 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Music, 
  Mail, 
  MapPin,
  Phone,
  Send
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create WhatsApp message
    const message = `Olá Billoyá! Meu nome é ${formData.name}. ${formData.message}`;
    const whatsappUrl = `https://wa.me/message/KRVCPKYHYZ7SJ1?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const contactMethods = [
    {
      title: "WhatsApp",
      description: "Atendimento direto e rápido",
      icon: MessageCircle,
      link: "https://wa.me/message/KRVCPKYHYZ7SJ1",
      color: "text-green-400"
    },
    {
      title: "Instagram",
      description: "@billoya2",
      icon: Instagram,
      link: "https://www.instagram.com/billoya2?igsh=OGQ2bm44eXZ6Mm5w",
      color: "text-pink-400"
    },
    {
      title: "TikTok",
      description: "@billoya1",
      icon: Music,
      link: "https://www.tiktok.com/@billoya1?_t=ZM-8x1IotKFmw4&_r=1",
      color: "text-purple-400"
    },
    {
      title: "Facebook",
      description: "Billoyá Oficial",
      icon: Facebook,
      link: "https://www.facebook.com/profile.php?id=61574999754312&mibextid=ZbWKwL",
      color: "text-blue-400"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Fale com Billoyá
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Entre em contato para uma consulta personalizada. Estou aqui para ajudar você a encontrar seu caminho.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-background border border-border rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Envie uma Mensagem
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-foreground"
                    placeholder="Seu nome completo"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-foreground"
                    placeholder="seu@email.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-foreground resize-none"
                    placeholder="Descreva sua situação ou dúvida..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-4 rounded-lg font-semibold transition-all duration-300 mystical-glow flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Enviar via WhatsApp</span>
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Methods */}
              <div className="bg-background border border-border rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Redes Sociais
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {contactMethods.map((method, index) => {
                    const IconComponent = method.icon;
                    return (
                      <a
                        key={index}
                        href={method.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-4 bg-card border border-border rounded-lg card-hover"
                      >
                        <IconComponent className={`w-6 h-6 ${method.color}`} />
                        <div>
                          <div className="font-semibold text-foreground text-sm">
                            {method.title}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {method.description}
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Direct Contact */}
              <div className="bg-background border border-border rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">
                  Contato Direto
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <span className="text-foreground">billoya76@gmail.com</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-foreground">Gravataí, Rio Grande do Sul</span>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <span className="text-foreground">Atendimento 24/7</span>
                  </div>
                </div>
              </div>

              {/* Quick WhatsApp */}
              <div className="bg-primary/10 border border-primary/20 rounded-2xl p-8 text-center mystical-glow">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Atendimento Imediato
                </h3>
                <p className="text-muted-foreground mb-6">
                  Para consultas urgentes, entre em contato diretamente pelo WhatsApp
                </p>
                <a
                  href="https://wa.me/message/KRVCPKYHYZ7SJ1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp Direto
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

