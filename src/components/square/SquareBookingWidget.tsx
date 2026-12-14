import { useEffect, useRef } from "react";

export function SquareBookingWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scriptSrc =
      "https://square.site/appointments/buyer/widget/opkigbluwz8hzi/L2FQVK1M7BM11.js";

    const existing = containerRef.current.querySelector(
      `script[src="${scriptSrc}"]`
    );
    if (existing) return;

    const script = document.createElement("script");
    script.src = scriptSrc;
    script.async = true;

    containerRef.current.appendChild(script);

    return () => {
      if (containerRef.current) containerRef.current.innerHTML = "";
    };
  }, []);

  return (
    <div>
      <div ref={containerRef} />
    </div>
  );
}
