import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MessageCircle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const BookingSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    comment: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Заявка отправлена!",
      description: "Мы свяжемся с вами в ближайшее время для подтверждения бронирования.",
    });
    setFormData({ name: "", phone: "", date: "", time: "", guests: "", comment: "" });
  };

  return (
    <section id="booking" className="section-padding bg-card/50">
      <div className="container mx-auto  max-sm:px-0">
        <div className="text-center mb-12">
          <p className="text-primary font-medium text-sm tracking-[0.15em] uppercase mb-3">Бронирование</p>
          <h2 className="section-title mb-4">Забронируйте столик</h2>
          <p className="section-subtitle mx-auto">
            Выберите удобное время — мы подготовим всё к вашему визиту
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 glass-card p-6 md:p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <Label htmlFor="name">Ваше имя</Label>
                <Input
                  id="name"
                  placeholder="Как вас зовут?"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Телефон</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div className="space-y-2">
                <Label htmlFor="date">Дата</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Время</Label>
                <Select value={formData.time} onValueChange={(v) => setFormData({ ...formData, time: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите" />
                  </SelectTrigger>
                  <SelectContent>
                    {["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"].map(
                      (t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      )
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="guests">Гости</Label>
                <Select value={formData.guests} onValueChange={(v) => setFormData({ ...formData, guests: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Сколько?" />
                  </SelectTrigger>
                  <SelectContent>
                    {["1", "2", "3", "4", "5", "6", "7", "8+"].map((g) => (
                      <SelectItem key={g} value={g}>
                        {g} {Number(g) === 1 ? "гость" : Number(g) < 5 ? "гостя" : "гостей"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="comment">Пожелания</Label>
              <Textarea
                id="comment"
                placeholder="Особые пожелания к бронированию..."
                rows={3}
                value={formData.comment}
                onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              />
            </div>

            <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Забронировать столик
            </Button>
          </form>

          {/* Contact sidebar */}
          <div className="lg:col-span-2 space-y-5">
            <div className="glass-card p-6 space-y-4">
              <h3 className="font-heading text-xl font-semibold">Свяжитесь с нами</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Предпочитаете написать напрямую? Свяжитесь с нами любым удобным способом.
              </p>

              <div className="space-y-3">
                <a
                  href="tel:+77001234567"
                  className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="font-medium text-sm">+7 (700) 123-45-67</span>
                </a>

                <a
                  href="https://wa.me/77001234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-accent" />
                  <span className="font-medium text-sm">WhatsApp</span>
                </a>

                <a
                  href="https://t.me/ochag_cafe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors"
                >
                  <Send className="w-5 h-5 text-primary" />
                  <span className="font-medium text-sm">Telegram</span>
                </a>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-heading text-lg font-semibold mb-2">Часы работы</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Пн — Пт</span>
                  <span className="font-medium">08:00 — 22:00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Сб — Вс</span>
                  <span className="font-medium">09:00 — 23:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
