import { useEffect, useRef } from "react";

const FloatingHearts = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const hearts = ["💕", "💗", "💖", "❤️", "🩷", "✨"];
    const interval = setInterval(() => {
      const heart = document.createElement("span");
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.className = "floating-heart";
      heart.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        bottom: -30px;
        font-size: ${16 + Math.random() * 20}px;
        opacity: 0.6;
        pointer-events: none;
        animation: rise ${4 + Math.random() * 4}s ease-in forwards;
      `;
      container.appendChild(heart);
      setTimeout(() => heart.remove(), 8000);
    }, 600);

    // Add the rise animation
    const style = document.createElement("style");
    style.textContent = `
      @keyframes rise {
        0% { transform: translateY(0) rotate(0deg); opacity: 0.6; }
        100% { transform: translateY(-100vh) rotate(${Math.random() > 0.5 ? '' : '-'}360deg); opacity: 0; }
      }
    `;
    document.head.appendChild(style);

    return () => {
      clearInterval(interval);
      style.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
    />
  );
};

export default FloatingHearts;
