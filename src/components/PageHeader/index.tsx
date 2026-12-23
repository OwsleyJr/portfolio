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
    <header className="pb-8 border-b border-slate-800/80">
      <p className="font-mono text-xs tracking-widest uppercase text-orange-400/80">
        {index}
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-white cursor-default sm:text-5xl">
        {title}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-400 max-w-xl">
        {description}
      </p>
    </header>
  );
}
