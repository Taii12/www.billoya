import React from 'react';
import { 
  Star, 
  Moon, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Music,
  Heart
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: "https://wa.me/message/KRVCPKYHYZ7SJ1",
      color: "hover:text-green-400"
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/billoya2?igsh=OGQ2bm44eXZ6Mm5w",
      color: "hover:text-pink-400"
    },
    {
      name: "TikTok",
      icon: Music,
      url: "https://www.tiktok.com/@billoya1?_t=ZM-8x1IotKFmw4&_r=1",
      color: "hover:text-purple-400"
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://www.facebook.com/profile.php?id=61574999754312&mibextid=ZbWKwL",
      color: "hover:text-blue-400"
    }
  ];

  const quickLinks = [
    { name: "Início", href: "#home" },
    { name: "Sobre", href: "#about" },
    { name: "Serviços", href: "#services" },
    { name: "Especialidades", href: "#specialties" },
    { name: "Contato", href: "#contact" }
  ];

  const services = [
    "Consulta de Cartas",
    "Kabala de Exu",
    "Amarração Amorosa",
    "Limpeza Espiritual",
    "Destruição de Rival",
    "Abertura de Caminhos"
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="relative">
                  <Star className="w-8 h-8 text-primary mystical-glow" />
                  <Moon className="w-4 h-4 text-accent absolute -top-1 -right-1" />
                </div>
                <span className="text-2xl font-bold text-gradient">BILLOYÁ</span>
              </div>
              
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Sacerdote, oraculista e trabalhador da espiritualidade há mais de 18 anos. 
                Conectando você aos planos espirituais.
              </p>
              
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`text-muted-foreground ${social.color} transition-colors duration-300`}
                      aria-label={social.name}
                    >
                      <IconComponent className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Navegação
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Serviços
              </h3>
              <ul className="space-y-2">
                {services.map((service) => (
                  <li key={service}>
                    <span className="text-muted-foreground text-sm">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Contato
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <p className="text-sm">billoya76@gmail.com</p>
                <p className="text-sm">Gravataí, Rio Grande do Sul</p>
                <p className="text-sm">Atendimento 24/7</p>
                <p className="text-sm">13 países atendidos</p>
              </div>
              
              <div className="mt-4">
                <a
                  href="https://wa.me/message/KRVCPKYHYZ7SJ1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Consulta Rápida
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-border my-8"></div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-muted-foreground text-sm">
              © {currentYear} Billoyá. Todos os direitos reservados.
            </div>
            
            <div className="flex items-center space-x-2 text-muted-foreground text-sm">
              <span>Feito com</span>
              <Heart className="w-4 h-4 text-red-400" />
              <span>para transformar vidas</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Os resultados dos trabalhos espirituais podem variar de pessoa para pessoa. 
              Este site oferece serviços de orientação espiritual e não substitui acompanhamento médico ou psicológico profissional. 
              Todos os trabalhos são realizados com responsabilidade e ética espiritual.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

