import RevealOnScroll from './RevealOnScroll';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'dark' | 'light';
}

/**
 * Standard heading block used across sections. The eyebrow sits inside a
 * small "coffee ring" mark — the page's recurring signature motif — rather
 * than a generic numbered badge, since the content here isn't a sequence.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isLight = tone === 'light';

  return (
    <RevealOnScroll
      className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : ''}`}
    >
      <span
        className={`eyebrow ${isCenter ? 'justify-center' : ''} ${
          isLight ? 'text-copper-400' : ''
        }`}
      >
        <span
          className={`h-2.5 w-2.5 rounded-full border-2 ${
            isLight ? 'border-copper-400' : 'border-copper-600'
          }`}
          aria-hidden="true"
        />
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-balance text-4xl leading-[1.1] sm:text-5xl ${
          isLight ? 'text-cream' : 'text-espresso-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            isLight ? 'text-cream/70' : 'text-muted'
          }`}
        >
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}
