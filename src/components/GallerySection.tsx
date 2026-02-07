import { useState } from "react";
import heroImage from "@/assets/hero-cafe.jpg";
import foodBreakfast from "@/assets/food-breakfast.jpg";
import foodDesserts from "@/assets/food-desserts.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";
import cafeBarista from "@/assets/cafe-barista.jpg";
import foodMain from "@/assets/food-main.jpg";

interface GalleryImage {
  src: string;
  alt: string;
  label: string;
}

const images: GalleryImage[] = [
  { src: heroImage, alt: "Кафе изнутри — тёплая атмосфера", label: "Атмосфера" },
  { src: foodBreakfast, alt: "Завтрак в кафе", label: "Завтраки" },
  { src: foodMain, alt: "Основное блюдо", label: "Блюда" },
  { src: foodDesserts, alt: "Десерты кафе", label: "Десерты" },
  { src: cafeBarista, alt: "Бариста готовит кофе", label: "Кофе" },
  { src: cafeInterior, alt: "Интерьер кафе", label: "Интерьер" },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-medium text-sm tracking-[0.15em] uppercase mb-3">Галерея</p>
          <h2 className="section-title mb-4">Загляните к нам</h2>
          <p className="section-subtitle mx-auto">
            Атмосфера, вкус и уют — в каждом кадре
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelectedImage(img)}
              className={`group relative overflow-hidden rounded-xl ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  i === 0 ? "h-64 md:h-full" : "h-48 md:h-64"
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-cream font-medium text-sm">{img.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full h-auto max-h-[85vh] object-contain rounded-lg"
            />
            <p className="text-center text-cream/80 mt-3 font-medium">{selectedImage.label}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;
