import { useEffect, useRef, useState } from "react";

/**
 * Shows the value a CSS variable resolves to *in the current theme*, read from the page.
 * The foundations stories therefore never repeat tokens.css: switch the theme in the
 * toolbar and the values change with it.
 */
export function TokenValue({ name }: { name: string }) {
  const ref = useRef<HTMLElement>(null);
  const [value, setValue] = useState("");
  useEffect(() => {
    const read = () => {
      if (ref.current) setValue(getComputedStyle(ref.current).getPropertyValue(name).trim());
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [name]);
  return (
    <code ref={ref} style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--color-text-muted)" }}>
      {value}
    </code>
  );
}
