import { useState } from "react";
import { useCart, type OrderType } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { X, Plus, Minus, ShoppingBag, Trash2, MessageCircle, Send, Store, Truck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const orderTypeLabels: Record<OrderType, { label: string; icon: typeof Store; description: string }> = {
  pickup: {
    label: "С собой / В кафе",
    icon: Store,
    description: "Заберите заказ сами или покушайте у нас",
  },
  delivery: {
    label: "Доставка",
    icon: Truck,
    description: "Доставим по городу",
  },
};

const CartDrawer = () => {
  const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice, isCartOpen, setIsCartOpen, orderType, setOrderType } = useCart();
  const { toast } = useToast();
 const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsCartOpen(false);
      setIsClosing(false);
    }, 300);
  };

  if (!isCartOpen) return null;

 const formatPrice = (price: number) =>
    new Intl.NumberFormat("ru-RU").format(price) + " ₸";

  const orderLabel = orderType === "pickup" ? "С собой / В кафе" : "Доставка";
  const orderEmoji = orderType === "pickup" ? "🏠" : "🚗";

  const buildMessage = () => {
    const orderText = items
      .map((item) => `${item.name} x${item.quantity} — ${formatPrice(item.price * item.quantity)}`)
      .join("\n");
    return `${orderEmoji} Заказ — ${orderLabel}:\n\n${orderText}\n\n💰 Итого: ${formatPrice(totalPrice)}`;
  };

  const handleOrder = () => {
    const encoded = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/77001234567?text=${encoded}`, "_blank");
    toast({
      title: "Заказ отправлен!",
      description: orderType === "delivery"
        ? "Мы свяжемся с вами для подтверждения доставки."
        : "Мы свяжемся с вами для подтверждения заказа.",
    });
    clearCart();
    setIsCartOpen(false);
    setIsClosing(false);
  };

  const handleOrderTelegram = () => {
    const encoded = encodeURIComponent(buildMessage());
    window.open(`https://t.me/ochag_cafe?text=${encoded}`, "_blank");
    toast({
      title: "Заказ отправлен!",
      description: orderType === "delivery"
        ? "Мы свяжемся с вами для подтверждения доставки."
        : "Мы свяжемся с вами для подтверждения заказа.",
    });
    clearCart();
    setIsCartOpen(false);
    setIsClosing(false);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-foreground/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${isClosing ? "opacity-0" : "opacity-100"}`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div className={`fixed right-0 top-0 bottom-0 w-full max-w-md bg-background z-50 shadow-2xl flex flex-col ${isClosing ? "animate-slide-out-right" : "animate-slide-in-right"}`}>
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="font-heading text-xl font-semibold">Корзина</h2>
            {totalItems > 0 && (
              <span className="bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
            aria-label="Закрыть корзину"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order type selector */}
        <div className="px-5 pt-4 pb-2">
          <div className="grid grid-cols-2 gap-2 p-1 bg-secondary/60 rounded-xl">
            {(["pickup", "delivery"] as OrderType[]).map((type) => {
              const { label, icon: Icon } = orderTypeLabels[type];
              const isActive = orderType === type;
              return (
                <button
                  key={type}
                  onClick={() => setOrderType(type)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            {orderTypeLabels[orderType].description}
          </p>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <ShoppingBag className="w-16 h-16 text-muted-foreground/30" />
              <div>
                <p className="font-heading text-lg font-semibold mb-1">Корзина пуста</p>
                <p className="text-muted-foreground text-sm">
                  Добавьте блюда из меню для оформления заказа
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  handleClose();
                  setTimeout(() => {
                    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
                  }, 300);
                }}
              >
                Перейти к меню
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 glass-card p-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-heading text-sm font-semibold truncate">{item.name}</h3>
                    <p className="text-primary font-semibold text-sm mt-0.5">
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-auto p-1.5 text-muted-foreground hover:text-destructive transition-colors"
                        aria-label="Удалить"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-muted-foreground hover:text-destructive transition-colors"
              >
                Очистить корзину
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-heading text-lg font-semibold">Итого:</span>
              <span className="font-heading text-xl font-bold text-primary">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={handleOrder}
                className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
              <Button
                onClick={handleOrderTelegram}
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              >
                <Send className="w-4 h-4" />
                Telegram
              </Button>
            </div>
            {orderType === "delivery" && (
              <p className="text-xs text-muted-foreground text-center">
                Минимальная сумма доставки — 3 000 ₸
              </p>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
