import type { CSSProperties, ReactNode } from "react";

/**
 * Fade-and-rise as the block scrolls into view. Plain CSS plus one tiny observer script (RevealScript,
 * in the layout), so it needs no React or animation library: content already on screen appears with the
 * first paint instead of waiting for the page's JavaScript to load. Without JavaScript it simply shows.
 */
export function Reveal({ children, delay = 0, className = "", y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const style = { "--reveal-delay": `${delay}s`, "--reveal-y": `${y}px` } as CSSProperties;
  return (
    <div className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}

// Runs before the page's JavaScript: marks the page as scripted and reveals blocks as they enter the
// viewport (60px in), including blocks added later by client-side navigation.
const script = `(function(){var d=document.documentElement;if(!("IntersectionObserver" in window))return;d.classList.add("reveal-js");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{rootMargin:"0px 0px -60px 0px"});
var seen=new WeakSet();function scan(){var n=document.querySelectorAll(".reveal:not(.in)");for(var i=0;i<n.length;i++){if(!seen.has(n[i])){seen.add(n[i]);io.observe(n[i]);}}}
scan();document.addEventListener("DOMContentLoaded",scan);new MutationObserver(scan).observe(d,{childList:true,subtree:true});})();`;

export function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
