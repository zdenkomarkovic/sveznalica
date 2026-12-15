export function PageHero({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden border-b border-gold-300/40 bg-gradient-to-b from-blush-100 to-blush-50">
      <div className="mx-auto max-w-4xl px-5 py-14 text-center md:py-20">
        {eyebrow && <p className="anim-in mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">{eyebrow}</p>}
        <h1 className="anim-in d1 text-4xl font-semibold md:text-6xl">{title}</h1>
        <div className="gold-line mx-auto mt-6 w-40" />
        {text && <p className="anim-in d2 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/75">{text}</p>}
      </div>
    </section>
  );
}
