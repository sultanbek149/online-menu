import { useState, useEffect, useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Progress } from "@/components/ui/progress";


// Image imports
import syrniki from "@/assets/food/syrniki.jpg";
import blini from "@/assets/food/blini.jpg";
import kasha from "@/assets/food/kasha.jpg";
import zapekanka from "@/assets/food/zapekanka.jpg";
import oladyi from "@/assets/food/oladyi.jpg";
import borscht from "@/assets/food/borscht.jpg";
import pelmeni from "@/assets/food/pelmeni.jpg";
import varenyky from "@/assets/food/varenyky.jpg";
import stroganoff from "@/assets/food/stroganoff.jpg";
import kyivCutlet from "@/assets/food/kyiv-cutlet.jpg";
import golubcy from "@/assets/food/golubcy.jpg";
import solyanka from "@/assets/food/solyanka.jpg";
import medovik from "@/assets/food/medovik.jpg";
import napoleon from "@/assets/food/napoleon.jpg";
import ptichyeMoloko from "@/assets/food/ptichye-moloko.jpg";
import pryaniki from "@/assets/food/pryaniki.jpg";
import bliniCaviar from "@/assets/food/blini-caviar.jpg";
import latte from "@/assets/food/latte.jpg";
import kompot from "@/assets/food/kompot.jpg";
import mors from "@/assets/food/mors.jpg";
import teaSamovar from "@/assets/food/tea-samovar.jpg";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  priceLabel: string;
  image: string;
}

interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

const menuData: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Завтраки",
    items: [
      { id: "syrniki", name: "Сырники", description: "Домашние сырники из творога со сметаной и ягодным вареньем", price: 1200, priceLabel: "1 200 ₸", image: syrniki },
      { id: "blini", name: "Блинчики с творогом", description: "Тонкие блинчики с нежной начинкой из творога, мёдом и свежими ягодами", price: 1100, priceLabel: "1 100 ₸", image: blini },
      { id: "kasha", name: "Каша молочная", description: "Овсяная каша на молоке с маслом, ягодами и орехами", price: 800, priceLabel: "800 ₸", image: kasha },
      { id: "zapekanka", name: "Запеканка творожная", description: "Пышная творожная запеканка с изюмом и сметаной", price: 900, priceLabel: "900 ₸", image: zapekanka },
      { id: "oladyi", name: "Оладьи", description: "Пышные оладушки со сметаной и домашним вареньем", price: 850, priceLabel: "850 ₸", image: oladyi },
    ],
  },
  {
    id: "main",
    label: "Основные блюда",
    items: [
      { id: "borscht", name: "Борщ украинский", description: "Классический борщ со свёклой, капустой, сметаной и пампушками с чесноком", price: 1500, priceLabel: "1 500 ₸", image: borscht },
      { id: "pelmeni", name: "Пельмени домашние", description: "Пельмени ручной лепки с мясной начинкой, со сметаной и укропом", price: 1800, priceLabel: "1 800 ₸", image: pelmeni },
      { id: "varenyky", name: "Вареники", description: "Вареники с картошкой и жареным луком, подаются со сметаной", price: 1400, priceLabel: "1 400 ₸", image: varenyky },
      { id: "stroganoff", name: "Бефстроганов", description: "Нежная говядина в сливочном соусе с грибами и картофельным пюре", price: 2800, priceLabel: "2 800 ₸", image: stroganoff },
      { id: "kyiv-cutlet", name: "Котлета по-киевски", description: "Хрустящая куриная котлета с растопленным сливочным маслом внутри", price: 2500, priceLabel: "2 500 ₸", image: kyivCutlet },
      { id: "golubcy", name: "Голубцы", description: "Капустные рулеты с мясом и рисом в томатном соусе со сметаной", price: 1600, priceLabel: "1 600 ₸", image: golubcy },
      { id: "solyanka", name: "Солянка", description: "Густой мясной суп с оливками, лимоном и сметаной", price: 1700, priceLabel: "1 700 ₸", image: solyanka },
    ],
  },
  {
    id: "desserts",
    label: "Десерты",
    items: [
      { id: "medovik", name: "Медовик", description: "Многослойный медовый торт со сметанным кремом", price: 1000, priceLabel: "1 000 ₸", image: medovik },
      { id: "napoleon", name: "Наполеон", description: "Слоёный торт с заварным кремом и сахарной пудрой", price: 1100, priceLabel: "1 100 ₸", image: napoleon },
      { id: "ptichye-moloko", name: "Птичье молоко", description: "Лёгкое суфле в шоколадной глазури", price: 1200, priceLabel: "1 200 ₸", image: ptichyeMoloko },
      { id: "pryaniki", name: "Пряники тульские", description: "Печатные пряники с начинкой из варёной сгущёнки", price: 600, priceLabel: "600 ₸", image: pryaniki },
      { id: "blini-caviar", name: "Блины с икрой", description: "Тонкие блинчики с красной икрой и сметаной", price: 2200, priceLabel: "2 200 ₸", image: bliniCaviar },
    ],
  },
  {
    id: "drinks",
    label: "Напитки",
    items: [
      { id: "latte", name: "Латте", description: "Эспрессо с паровым молоком и латте-артом", price: 900, priceLabel: "900 ₸", image: latte },
      { id: "tea-samovar", name: "Чай из самовара", description: "Ароматный чай с мёдом и лимоном в подстаканнике", price: 600, priceLabel: "600 ₸", image: teaSamovar },
      { id: "kompot", name: "Компот домашний", description: "Фруктово-ягодный компот из сезонных фруктов", price: 500, priceLabel: "500 ₸", image: kompot },
      { id: "mors", name: "Морс клюквенный", description: "Освежающий клюквенный морс из свежих ягод", price: 550, priceLabel: "550 ₸", image: mors },
    ],
  },
];

const TOAST_DURATION = 3000;
interface AddToCartToast {
  id: number;
  name: string;
  priceLabel: string;
  progress: number;
}


const MenuSection = () => {
  const [activeTab, setActiveTab] = useState("breakfast");
  const { addItem, items, updateQuantity, removeItem, totalItems, totalPrice, setIsCartOpen } = useCart();
  const [toasts, setToasts] = useState<AddToCartToast[]>([]);
  const getItemQuantity = (itemId: string) => {
    const cartItem = items.find((i) => i.id === itemId);
    return cartItem?.quantity ?? 0;
  };

  const handleAddToCart = (item: MenuItem) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
    const toastId = Date.now();
    setToasts((prev) => [...prev, { id: toastId, name: item.name, priceLabel: item.priceLabel, progress: 100 }]);
  };

  const handleIncrement = (item: MenuItem) => {
    const qty = getItemQuantity(item.id);
    if (qty === 0) {
      handleAddToCart(item);
    } else {
      updateQuantity(item.id, qty + 1);
    }
  };
  const handleDecrement = (itemId: string) => {
    const qty = getItemQuantity(itemId);
    if (qty <= 1) {
      removeItem(itemId);
    } else {
      updateQuantity(itemId, qty - 1);
    }
  };
  // Auto-dismiss toasts with progress
  useEffect(() => {
    if (toasts.length === 0) return;
    const interval = setInterval(() => {
      setToasts((prev) =>
        prev
          .map((t) => ({ ...t, progress: t.progress - (100 / (TOAST_DURATION / 50)) }))
          .filter((t) => t.progress > 0)
      );
    }, 50);
    return () => clearInterval(interval);
  }, [toasts.length]);
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("ru-RU").format(price) + " ₸";

  return (
    <section id="menu" className="section-padding bg-card/50">
      <div className="container max-sm:px-0">
        <div className="text-center mb-12">
          {/* <p className="text-primary font-medium text-sm tracking-[0.15em] uppercase mb-3">Наше меню</p> */}
          <h2 className="section-title mb-4">Наше меню</h2>
          <p className="section-subtitle mx-auto">
            Домашние рецепты, проверенные поколениями — с любовью и лучшими ингредиентами
          </p>
        </div>

        {/* Delivery banner */}
        {/* <div className="max-w-3xl mx-auto mb-8 glass-card p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <ShoppingBag className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-heading text-sm font-semibold">Доставка по городу</p>
              <p className="text-muted-foreground text-xs">Добавляйте блюда в корзину и оформляйте заказ</p>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsCartOpen(true)}
            className="hidden sm:flex"
          >
            Открыть корзину
          </Button>
        </div> */}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-5xl mx-auto">
          <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full bg-secondary/60 h-auto p-1 gap-1">
            {menuData.map((cat) => (
              <TabsTrigger
                key={cat.id}
                value={cat.id}
                className="py-2.5 text-sm font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all"
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuData.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {cat.items.map((item) => {
                  const qty = getItemQuantity(item.id);
                  return (
                    <div
                      key={item.id}
                      className="glass-card overflow-hidden hover:shadow-md transition-shadow group"
                    >
                      <div className="relative h-32 sm:h-44 overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
                        <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 font-heading text-sm sm:text-lg font-bold text-cream">
                          {item.priceLabel}
                        </span>
                      </div>
                      <div className="p-3 sm:p-4">
                        <h3 className="font-heading text-sm sm:text-lg font-semibold mb-1 truncate">{item.name}</h3>
                        <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-2">{item.description}</p>
                        {/* Quantity controls */}
                        <div className="mt-3">
                          {qty === 0 ? (
                            <Button
                              size="sm"
                              onClick={() => handleAddToCart(item)}
                              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 text-xs sm:text-sm my-1"
                            >
                              <Plus className="w-4 h-4" />
                              В корзину
                            </Button>
                          ) : (
                            <div className="flex items-center justify-between gap-2 bg-secondary/60 rounded-lg p-1">
                              <button
                                onClick={() => handleDecrement(item.id)}
                                className="w-8 h-8 rounded-md bg-background flex items-center justify-center hover:bg-destructive/10 transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="font-heading text-sm font-semibold min-w-[24px] text-center">{qty}</span>
                              <button
                                onClick={() => handleIncrement(item)}
                                className="w-8 h-8 rounded-md bg-background flex items-center justify-center hover:bg-primary/10 transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

         {/* Floating order button - appears when cart has items */}
        {totalItems > 0 && (
          <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40">
            <Button
              size="lg"
              onClick={() => setIsCartOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl px-8 py-6 text-base gap-3 rounded-full"
            >
              <ShoppingBag className="w-5 h-5" />
              Заказать · {formatPrice(totalPrice)}
              <span className="bg-primary-foreground/20 text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            </Button>
          </div>
        )}
      </div>
      {/* Toast notifications with progress bar */}
      <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="bg-card border border-border shadow-lg rounded-xl px-4 pt-3 pb-1 min-w-[220px] animate-fade-in pointer-events-auto"
          >
            <p className="font-heading text-sm font-semibold mb-0.5">Добавлено ✓</p>
            <p className="text-muted-foreground text-xs mb-2">{t.name} — {t.priceLabel}</p>
            <Progress value={t.progress} className="h-1 mb-1" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
