import Image from "next/image";
import emailImg from "../../assets/images/email.png";
import linkedinImg from "../../assets/images/linkedin.png";
import githubImg from "../../assets/images/github.png";
import contactImg from "../../assets/images/chat.png";

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col mx-auto max-w-7xl">
      <div className="z-0 flex-1 px-4 pt-10 md:px-6 md:py-20">
        <div className="container mx-auto">
          <div className="flex flex-row items-center">
            <Image
              src={contactImg}
              alt=""
              aria-hidden="true"
              className="w-16 h-16 sm:w-24 sm:h-24"
              placeholder="blur"
            />
            <h1 className="ml-2 text-5xl font-black leading-7 text-center text-white cursor-default sm:text-8xl sm:leading-10">
              Contact
            </h1>
          </div>
          <ul className="mt-4 ml-2 space-y-3 md:mt-6 md:space-y-4">
            <li>
              <a
                href="mailto:brandon@z3hn.dev"
                className="inline-flex items-center hover:no-underline group"
              >
                <span className="text-white relative mt-0 sm:mt-1">
                  <Image
                    src={emailImg}
                    alt=""
                    aria-hidden="true"
                    className="h-9 w-12 sm:w-16 sm:h-12"
                  />
                </span>
                <span className="ml-2 text-3xl font-black leading-7 text-sky-500 group-hover:text-sky-400 group-hover:underline sm:text-4xl 2xl:text-5xl sm:leading-10">
                  Email
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://github.com/OwsleyJr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center hover:no-underline group"
              >
                <span className="text-white relative bg-white">
                  <Image
                    src={githubImg}
                    alt=""
                    aria-hidden="true"
                    className="w-12 h-12 sm:w-16 sm:h-16"
                    placeholder="blur"
                  />
                </span>
                <span className="ml-2 text-3xl font-black leading-7 text-sky-500 group-hover:text-sky-400 group-hover:underline sm:text-4xl 2xl:text-5xl sm:leading-10">
                  GitHub
                </span>
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/cohbrandon/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center hover:no-underline group"
              >
                <span className="text-white relative">
                  <Image
                    src={linkedinImg}
                    alt=""
                    aria-hidden="true"
                    className="w-12 h-12 sm:w-16 sm:h-16"
                    placeholder="blur"
                  />
                </span>
                <span className="ml-2 text-3xl font-black leading-7 text-sky-500 group-hover:text-sky-400 group-hover:underline sm:text-4xl 2xl:text-5xl sm:leading-10">
                  LinkedIn
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Contact;
