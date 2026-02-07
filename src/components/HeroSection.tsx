import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-cafe.jpg";

const HeroSection = () => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Уютный интерьер кафе Очаг"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <p className="animate-fade-up text-cream/80 font-body text-sm md:text-base tracking-[0.2em] uppercase mb-4">
          Городское кафе
        </p>
        <h1 className="animate-fade-up-delay-1 font-heading text-5xl md:text-7xl lg:text-8xl font-semibold text-cream leading-tight mb-6">
          Очаг
        </h1>
        <p className="animate-fade-up-delay-2 text-cream/90 font-body text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
          Место, где каждая чашка кофе — маленькое путешествие, а каждое блюдо — история вкуса
        </p>
        <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => scrollTo("#menu")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-base px-8 py-6"
          >
            Посмотреть меню
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollTo("#booking")}
            className="border-cream/40 text-black hover:bg-cream/10 text-base px-8 py-6"
          >
            Забронировать столик
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream/40 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-cream/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
