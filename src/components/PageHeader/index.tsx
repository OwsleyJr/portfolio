type PageHeaderProps = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

export default function PageHeader({
  title,
  description,
  icon,
}: PageHeaderProps) {
  return (
    <>
      <div className="flex flex-row items-center gap-4">
        <span className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0">
          {icon}
        </span>
        <h1 className="text-5xl font-black tracking-tight text-white cursor-default sm:text-7xl">
          {title}
        </h1>
      </div>
      <p className="mt-3 text-base text-slate-400 sm:text-lg max-w-2xl">
        {description}
      </p>
    </>
  );
}
