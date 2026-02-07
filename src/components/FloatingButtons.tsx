import { MessageCircle } from "lucide-react";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-6 right-4 z-40 flex flex-col gap-3">
      {/* WhatsApp */}
      <a
        href="https://wa.me/77001234567"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-accent text-accent-foreground rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Написать в WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
};

export default FloatingButtons;
