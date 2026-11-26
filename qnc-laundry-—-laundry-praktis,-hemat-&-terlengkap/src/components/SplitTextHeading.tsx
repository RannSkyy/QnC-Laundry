import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  highlightToken?: string;
  highlightClassName?: string;
  triggerOnMount?: boolean;
  stagger?: number;
}

export function SplitTextHeading({
  text,
  as: Tag = 'h2',
  className = '',
  highlightToken,
  highlightClassName = 'text-[#12C200]',
  triggerOnMount = false,
  stagger = 0.055,
}: SplitTextHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const words = el.querySelectorAll<HTMLElement>('.split-word-inner');
    if (words.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (triggerOnMount) {
        gsap.fromTo(
          words,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      } else {
        gsap.fromTo(
          words,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.68,
            stagger,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [text, triggerOnMount, stagger]);

  const tokens = text.split(/\s+/).filter(Boolean);

  return (
    <Tag ref={containerRef} className={className} aria-label={text}>
      {tokens.map((word, index) => {
        const isHighlighted =
          Boolean(highlightToken) &&
          word.toLowerCase().includes(highlightToken!.toLowerCase());
        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom py-[0.06em] -my-[0.06em]"
            aria-hidden="true"
          >
            <span
              className={`split-word-inner inline-block will-change-transform ${
                isHighlighted ? highlightClassName : ''
              }`}
            >
              {word}
              {index < tokens.length - 1 ? '\u00A0' : ''}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
