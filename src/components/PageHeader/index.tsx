import Image, { StaticImageData } from "next/image";

type PageHeaderProps = {
  title: string;
  description: string;
  icon: StaticImageData;
};

export default function PageHeader({
  title,
  description,
  icon,
}: PageHeaderProps) {
  return (
    <>
      <div className="flex flex-row items-center">
        <Image
          src={icon}
          alt=""
          aria-hidden="true"
          placeholder="blur"
          className="w-14 h-14 sm:w-20 sm:h-20"
        />
        <h1 className="ml-3 text-5xl font-black tracking-tight text-white cursor-default sm:text-7xl">
          {title}
        </h1>
      </div>
      <p className="mt-3 text-base text-slate-400 sm:text-lg max-w-2xl">
        {description}
      </p>
    </>
  );
}
