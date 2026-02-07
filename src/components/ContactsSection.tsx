import { MapPin, Clock, Phone, Instagram } from "lucide-react";

const ContactsSection = () => {
  return (
    <section id="contacts" className="section-padding bg-card/50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-medium text-sm tracking-[0.15em] uppercase mb-3">Контакты</p>
          <h2 className="section-title mb-4">Как нас найти</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg h-[300px] md:h-[400px] bg-secondary">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2906.5!2d76.9457!3d43.2389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDPCsDE0JzIwLjAiTiA3NsKwNTYnNDQuNSJF!5e0!3m2!1sru!2skz!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Расположение кафе Очаг на карте"
            />
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div className="glass-card p-6">
              <div className="grid gap-5">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold mb-1">Адрес</h3>
                    <p className="text-muted-foreground text-sm">г. Алматы, ул. Абая 52, 1 этаж</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold mb-1">Часы работы</h3>
                    <p className="text-muted-foreground text-sm">Пн — Пт: 08:00 — 22:00</p>
                    <p className="text-muted-foreground text-sm">Сб — Вс: 09:00 — 23:00</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold mb-1">Телефон</h3>
                    <a href="tel:+77001234567" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                      +7 (700) 123-45-67
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold mb-1">Социальные сети</h3>
                    <div className="flex gap-3">
                      <a
                        href="https://instagram.com/ochag_cafe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground text-sm hover:text-primary transition-colors"
                      >
                        Instagram
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactsSection;
