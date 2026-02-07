import { Star } from "lucide-react";

interface Review {
  name: string;
  text: string;
  rating: number;
  date: string;
}

const reviews: Review[] = [
  {
    name: "Айгерим К.",
    text: "Лучшее место для завтрака в городе! Сырники просто невероятные, а кофе — один из лучших, что я пробовала. Уютная атмосфера и приветливый персонал.",
    rating: 5,
    date: "Январь 2026",
  },
  {
    name: "Дмитрий С.",
    text: "Приходим сюда с семьёй каждые выходные. Детям нравится выпечка, а мне — фирменный раф. Всегда свежее, всегда вкусное.",
    rating: 5,
    date: "Декабрь 2025",
  },
  {
    name: "Мадина Р.",
    text: "Забронировала столик на день рождения — всё было идеально! Особая благодарность за внимание к деталям и уютную обстановку.",
    rating: 5,
    date: "Ноябрь 2025",
  },
  {
    name: "Артём В.",
    text: "Работаю удалённо и часто прихожу сюда с ноутбуком. Отличный Wi-Fi, розетки у каждого стола, тихая музыка. Идеальное рабочее место!",
    rating: 4,
    date: "Январь 2026",
  },
  {
    name: "Сауле Б.",
    text: "Открыла для себя их боул с лососем — это потрясающе! Большие порции, красивая подача. Обязательно попробуйте.",
    rating: 5,
    date: "Декабрь 2025",
  },
  {
    name: "Кирилл М.",
    text: "Атмосфера на высоте: живые растения, кирпичные стены, тёплый свет. Чувствуешь себя как дома, только лучше. Рекомендую!",
    rating: 5,
    date: "Октябрь 2025",
  },
];

const ReviewsSection = () => {
  return (
    <section id="reviews" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="text-primary font-medium text-sm tracking-[0.15em] uppercase mb-3">Отзывы</p>
          <h2 className="section-title mb-4">Что говорят гости</h2>
          <p className="section-subtitle mx-auto">
            Нам доверяют сотни постоянных гостей — и это лучшая награда
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {reviews.map((review, i) => (
            <div key={i} className="glass-card p-6 flex flex-col">
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${
                      j < review.rating ? "text-amber-500 fill-amber-500" : "text-border"
                    }`}
                  />
                ))}
              </div>
              <p className="text-foreground/90 text-sm leading-relaxed flex-1 mb-4">
                «{review.text}»
              </p>
              <div className="flex items-center justify-between">
                <span className="font-heading font-semibold text-sm">{review.name}</span>
                <span className="text-muted-foreground text-xs">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
