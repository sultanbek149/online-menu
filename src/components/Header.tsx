import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "О нас", href: "#about" },
  { label: "Меню", href: "#menu" },
  { label: "Галерея", href: "#gallery" },
  { label: "Отзывы", href: "#reviews" },
  { label: "Контакты", href: "#contacts" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50"
          : "bg-foreground/20 backdrop-blur-sm"

      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-3 md:py-4">
        <button onClick={() => scrollTo("#hero")} className={`font-heading text-xl md:text-2xl font-semibold transition-colors ${isScrolled ? "text-foreground" : "text-cream"}`}> 
          Очаг
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className={`text-sm font-medium transition-colors ${isScrolled ? "text-foreground/80 hover:text-primary" : "text-cream/80 hover:text-cream"}`}
            >
              {item.label}
            </button>
          ))}

          {/* Cart button */}
          {/* <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-foreground/80 hover:text-primary transition-colors"
            aria-label="Корзина"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold w-4.5 h-4.5 min-w-[18px] min-h-[18px] flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button> */}

          <Button
            size="sm"
            onClick={() => scrollTo("#booking")}
            className="bg-cream text-foreground hover:bg-cream/90 font-semibold"
          >
            Забронировать
          </Button>
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          {/* <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-foreground"
            aria-label="Корзина"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-[10px] font-bold min-w-[18px] min-h-[18px] flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button> */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`p-2 transition-colors ${isScrolled ? "text-foreground" : "text-cream"}`}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {isMobileOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-md border-t border-border/50 animate-fade-up">
          <nav className="flex flex-col px-4 py-4 gap-3">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-left py-2 text-base font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {item.label}
              </button>
            ))}
            <Button
              onClick={() => scrollTo("#booking")}
              className="mt-2 bg-cream text-foreground hover:bg-cream/90 font-semibold"
            >
              Забронировать столик
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
