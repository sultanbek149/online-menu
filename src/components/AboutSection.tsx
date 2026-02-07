import { Coffee, Leaf, ChefHat } from "lucide-react";
import cafeInterior from "@/assets/cafe-interior.jpg";

const features = [
  {
    icon: Coffee,
    title: "Авторский кофе",
    description: "Зёрна от лучших обжарщиков, приготовленные с любовью нашими бариста",
  },
  {
    icon: ChefHat,
    title: "Свежая выпечка",
    description: "Каждое утро наш пекарь готовит круассаны, хлеб и десерты по фирменным рецептам",
  },
  {
    icon: Leaf,
    title: "Локальные продукты",
    description: "Мы работаем с фермерами и выбираем только свежие, сезонные ингредиенты",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={cafeInterior}
                alt="Уютный интерьер кафе"
                className="w-full h-[400px] lg:h-[500px] object-cover"
                loading="lazy"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/10 rounded-xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="text-primary font-medium text-sm tracking-[0.15em] uppercase mb-3">О нас</p>
            <h2 className="section-title mb-6">
              Больше чем просто кафе
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              «Очаг» — это место, где время замедляется. Мы открылись в 2018 году 
              с простой идеей: создать пространство, куда хочется возвращаться. 
              Здесь пахнет свежим кофе, играет негромкая музыка, а за каждым столиком — своя история.
            </p>
            <div className="grid gap-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
