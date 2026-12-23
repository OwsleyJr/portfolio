import Image, { StaticImageData } from "next/image";
import projectsImg from "../../assets/images/chest.png";
import osImg from "../../assets/images/OSScreenshot.png";
import sweatdeckImg from "../../assets/images/sweatdeck.png";
import jsonImg from "../../assets/images/jsonimg.png";
import graceshopperImg from "../../assets/images/graceshopper.png";
import homeuiImg from "../../assets/images/homeui.png";
import portfolioImg from "../../assets/images/portfolio.png";
import githubSVG from "../../assets/svgs/github.svg";

type Project = {
  name: string;
  href: string;
  description: string;
  techStack: string;
  date: string;
  image: StaticImageData;
  borderClass: string;
  titleClass: string;
};

const projects: Project[] = [
  {
    name: "Overseerr",
    href: "https://github.com/sct/overseerr",
    description:
      "Overseerr is a free and open source software application for managing requests for your media library.",
    techStack:
      "TypeScript, React/NextJS, Node.js, TailwindCSS, Express, Plex API",
    date: "August 16, 2020",
    image: osImg,
    borderClass: "border-purple-500",
    titleClass: "text-purple-500",
  },
  {
    name: "Sweatdeck",
    href: "https://github.com/Charmander-Cluster/sweatdeck",
    description:
      "Sweatdeck is a full stack web application to log your workouts along with one of your Spotify playlists.",
    techStack:
      "Javascript, React/Redux, Node.js, Spotify API, PWA, Express, Firebase, TailwindCSS",
    date: "January 27, 2022",
    image: sweatdeckImg,
    borderClass: "border-teal-500",
    titleClass: "text-teal-500",
  },
  {
    name: "JSON Parser",
    href: "https://github.com/OwsleyJr/json-parser-app",
    description:
      "A JSON Parsing app I built that provides you with beautiful responsive cards and allows you to input custom JSON data.",
    techStack:
      "Javascript, React/NextJS, CSS, Styled Components, Framer-Motion",
    date: "May 6, 2022",
    image: jsonImg,
    borderClass: "border-red-500",
    titleClass: "text-red-500",
  },
  {
    name: "Graceshopper",
    href: "https://github.com/Prime-Directive-Detectives/GraceShopper",
    description:
      "An e-commerce app built and designed in just a week to showcase my coding abilities.",
    techStack: "Javascript, React, TailwindCSS, Swiper.js, Stripe, Heroku",
    date: "January 19, 2022",
    image: graceshopperImg,
    borderClass: "border-amber-500",
    titleClass: "text-amber-500",
  },
  {
    name: "Home-UI",
    href: "https://github.com/OwsleyJr/Home-UI",
    description:
      "Home-UI is a custom built Home assistant frontend tailored to your specific UI and home automation needs.",
    techStack:
      "TypeScript, React/NextJS, Node.js, TailwindCSS, Home Assistant",
    date: "January 25, 2022",
    image: homeuiImg,
    borderClass: "border-cyan-500",
    titleClass: "text-cyan-500",
  },
  {
    name: "Portfolio",
    href: "https://github.com/OwsleyJr/portfolio",
    description:
      "My portfolio was created to showcase my projects and skills with a fast and beautiful design.",
    techStack: "TypeScript, React/NextJS, TailwindCSS, Framer Motion, Vercel",
    date: "February 15, 2022",
    image: portfolioImg,
    borderClass: "border-blue-500",
    titleClass: "text-blue-500",
  },
];

const MyProjects: React.FC = () => {
  return (
    <div className="flex flex-col mx-auto max-w-7xl">
      <div className="z-0 flex-1 px-4 pt-10 md:px-6 md:py-20">
        <div className="container mx-auto">
          <div className="flex flex-row items-center">
            <Image
              src={projectsImg}
              alt=""
              aria-hidden="true"
              placeholder="blur"
              className="w-16 h-16 sm:w-24 sm:h-24"
            />
            <h1 className="ml-2 text-5xl font-black leading-7 text-center text-white cursor-default sm:text-8xl sm:leading-10">
              Projects
            </h1>
          </div>
          <div className="grid gap-6 mt-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 md:mt-6">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative overflow-hidden rounded-lg transition duration-300 ease-in-out delay-150 sm:hover:-translate-y-1 sm:hover:scale-105 hover:no-underline"
              >
                <Image
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  placeholder="blur"
                  className="object-cover"
                />
                <div
                  className={`relative z-10 flex flex-col justify-between w-full h-full px-4 py-5 border-2 ${project.borderClass} rounded-lg shadow-lg backdrop-brightness-50 backdrop-blur-sm shadow-black`}
                >
                  <div>
                    <h2
                      className={`mb-3 text-3xl font-extrabold ${project.titleClass}`}
                    >
                      {project.name}
                    </h2>
                    <p className="font-bold text-gray-100 sm:text-lg">
                      {project.description}
                    </p>
                    <p className="mt-2 font-bold text-gray-100 sm:text-lg">
                      Tech stack: {project.techStack}
                    </p>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-gray-100">
                      <p className="font-bold text-md">{project.date}</p>
                      <div className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
                        <Image src={githubSVG} alt="GitHub" />
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProjects;
