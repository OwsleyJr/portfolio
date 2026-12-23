type PageHeaderProps = {
  index: string;
  title: string;
  description: string;
};

export default function PageHeader({
  index,
  title,
  description,
}: PageHeaderProps) {
  return (
    <header className="pb-8 border-b border-stone-800/80">
      <p className="font-mono text-xs tracking-widest uppercase text-amber-400/90">
        {index}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-stone-50 cursor-default sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-stone-400 max-w-xl">
        {description}
      </p>
    </header>
  );
}
