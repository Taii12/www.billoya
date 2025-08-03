import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Sparkles, Star } from 'lucide-react';

const Gallery = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Imagens de trabalhos espirituais
  const galleryImages = [
    {
      id: 1,
      src: 
    '/assets/ImagemdoWhatsAppde2025-06-07à(s)20.30.57_c570a19b.jpg',
      alt: 'Trabalho espiritual - Altar preparado',
      category: 'trabalhos',
      title: 'Altar Sagrado',
      description: 'Preparação de altar para trabalho de abertura de caminhos'
    },
    {
      id: 2,
      src: 
    '/assets/ImagemdoWhatsAppde2025-06-07à(s)20.31.04_d49d94e0.jpg',
      alt: 'Trabalho de limpeza espiritual',
      category: 'trabalhos',
      title: 'Limpeza Espiritual',
      description: 'Ritual de limpeza e proteção energética'
    },
    {
      id: 3,
      src: 
    '/assets/ImagemdoWhatsAppde2025-06-07à(s)20.31.06_67d43b5b.jpg',
      alt: 'Amarração amorosa em andamento',
      category: 'trabalhos',
      title: 'Amarração Amorosa',
      description: 'Ritual de união e fortalecimento amoroso'
    },
    {
      id: 4,
      src: 
    '/assets/ImagemdoWhatsAppde2025-06-07à(s)20.31.08_9038a08b.jpg',
      alt: 'Kabala de Exu preparada',
      category: 'trabalhos',
      title: 'Kabala de Exu',
      description: 'Preparação para trabalho com as forças de Exu'
    },
    {
      id: 5,
      src: 
    '/assets/ImagemdoWhatsAppde2025-06-07à(s)20.31.09_5bfdd227.jpg',
      alt: 'Trabalho de abertura de caminhos',
      category: 'trabalhos',
      title: 'Abertura de Caminhos',
      description: 'Ritual para desbloqueio de oportunidades'
    },
    {
      id: 6,
      src: 
    '/assets/ImagemdoWhatsAppde2025-06-07à(s)20.31.10_3edb31bb.jpg',
      alt: 'Trabalho de proteção espiritual',
      category: 'trabalhos',
      title: 'Proteção Espiritual',
      description: 'Ritual de proteção e blindagem energética'
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('todos');

  const filteredImages = selectedCategory === 'todos' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  };

  const categories = [
    { id: 'todos', name: 'Todos', icon: Eye },
    { id: 'trabalhos', name: 'Trabalhos', icon: Sparkles }
  ];

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Galeria de Imagens
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Conheça mais sobre os trabalhos espirituais e veja Bill de Oyá em ação.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex justify-center mb-12">
            <div className="flex space-x-2 bg-background/50 backdrop-blur-sm border border-border rounded-full p-2">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setCurrentImageIndex(0);
                    }}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Image Display */}
          {filteredImages.length > 0 && (
            <div className="mb-12">
              <div className="relative bg-background border border-border rounded-2xl overflow-hidden mystical-glow">
                <div className="aspect-video relative">
                  <img
                    src={filteredImages[currentImageIndex].src}
                    alt={filteredImages[currentImageIndex].alt}
                    className="gallery-image"
                  />
                  
                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border border-border rounded-full p-3 hover:bg-background transition-all duration-300"
                  >
                    <ChevronLeft className="w-6 h-6 text-foreground" />
                  </button>
                  
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80 backdrop-blur-sm border border-border rounded-full p-3 hover:bg-background transition-all duration-300"
                  >
                    <ChevronRight className="w-6 h-6 text-foreground" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur-sm border border-border rounded-full px-4 py-2">
                    <span className="text-sm text-foreground">
                      {currentImageIndex + 1} / {filteredImages.length}
                    </span>
                  </div>
                </div>

                {/* Image Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {filteredImages[currentImageIndex].title}
                  </h3>
                  <p className="text-muted-foreground">
                    {filteredImages[currentImageIndex].description}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredImages.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setCurrentImageIndex(index)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  index === currentImageIndex
                    ? 'border-primary scale-105'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="gallery-image"
                />
              </button>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-background/50 backdrop-blur-sm border border-border rounded-2xl p-8 mystical-glow">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Quer Ver Seus Próprios Resultados?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Agende sua consulta e comece sua jornada de transformação espiritual hoje mesmo.
              </p>
              <a
                href="https://wa.me/message/KRVCPKYHYZ7SJ1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 mystical-glow"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Iniciar Minha Transformação
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

