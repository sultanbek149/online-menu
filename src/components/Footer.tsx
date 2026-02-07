const Footer = () => {
  return (
    <footer className="bg-foreground text-cream/80 py-12 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-heading text-2xl font-semibold text-cream mb-3">Очаг</h3>
            <p className="text-sm leading-relaxed max-w-xs">
              Городское кафе с душой. Свежий кофе, авторская кухня и тёплая атмосфера каждый день.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-cream mb-3">Навигация</h4>
            <ul className="space-y-2 text-sm">
              {["О нас", "Меню", "Галерея", "Отзывы", "Контакты"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item === "О нас" ? "about" : item === "Меню" ? "menu" : item === "Галерея" ? "gallery" : item === "Отзывы" ? "reviews" : "contacts"}`}
                    className="hover:text-cream transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-cream mb-3">Контакты</h4>
            <ul className="space-y-2 text-sm">
              <li>г. Алматы, ул. Абая 52</li>
              <li>
                <a href="tel:+77001234567" className="hover:text-cream transition-colors">
                  +7 (700) 123-45-67
                </a>
              </li>
              <li>
                <a href="mailto:hello@ochag.kz" className="hover:text-cream transition-colors">
          hello@ochag.kz
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-6 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} Очаг. Все права защищены.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
