import { ElementType, ReactNode, useEffect, useRef, useState } from 'react';

/**
 * Signature two-weight title.
 * Words wrapped in *asterisks* are Bold (700), the rest Light (300).
 * Without markers, the first word is Bold (skipping a leading "A", "An" or "The").
 * `italic` renders the bold words in Bold Italic (hero titles).
 */
export function SplitTitle({ text, italic = false }: { text: string; italic?: boolean }) {
  const hasMarkers = text.includes('*');
  const parts: { bold: boolean; value: string }[] = [];

  if (hasMarkers) {
    text.split(/(\*[^*]+\*)/).forEach((chunk) => {
      if (!chunk) return;
      if (chunk.startsWith('*') && chunk.endsWith('*')) {
        parts.push({ bold: true, value: chunk.slice(1, -1) });
      } else {
        parts.push({ bold: false, value: chunk });
      }
    });
  } else {
    // Bold the first meaningful word: never a lone article such as "A" or "The".
    const m = text.match(/^((?:(?:a|an|the)\s+)?)(\S+)([\s\S]*)$/i);
    if (!m) {
      parts.push({ bold: true, value: text });
    } else {
      const [, article, word, rest] = m;
      if (article) parts.push({ bold: false, value: article });
      parts.push({ bold: true, value: word });
      if (rest) parts.push({ bold: false, value: rest });
    }
  }

  return (
    <>
      {parts.map((p, i) =>
        p.bold ? (
          <span key={i} className={`font-bold ${italic ? 'italic' : ''}`}>
            {p.value}
          </span>
        ) : (
          <span key={i} className="font-light">
            {p.value}
          </span>
        )
      )}
    </>
  );
}

/** Strip *markers* for plain-text uses (alt text, aria). */
export const plainTitle = (text: string) => text.replace(/\*/g, '');

/** Fade in (opacity + 12px rise, 700ms) once the element enters the viewport. */
export function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
}: {
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Centred section header: eyebrow, two-weight title, gold rule, optional intro. */
export function SectionHeader({
  eyebrow,
  title,
  desc,
  tone = 'light',
  as: Tag = 'h2',
  className = '',
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  tone?: 'light' | 'beige' | 'dark';
  as?: ElementType;
  className?: string;
}) {
  const eyebrowColor =
    tone === 'dark' ? 'text-camel' : tone === 'beige' ? 'text-espresso' : 'text-muted';
  const titleColor = tone === 'dark' ? 'text-cream' : 'text-espresso';
  const descColor =
    tone === 'dark' ? 'text-cream/80' : tone === 'beige' ? 'text-espresso' : 'text-muted';

  return (
    <Reveal className={`text-center max-w-2xl mx-auto ${className}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${eyebrowColor}`}>{eyebrow}</p>}
      <Tag className={`text-[32px] md:text-[44px] leading-[1.1] ${titleColor}`}>
        <SplitTitle text={title} />
      </Tag>
      <span className="gold-rule mx-auto mt-6" aria-hidden="true" />
      {desc && <p className={`mt-6 ${descColor}`}>{desc}</p>}
    </Reveal>
  );
}
