export default function SectionTitle({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="mb-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon">// {tag}</p>
      <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h2>
    </div>
  );
}
