import { Metadata, NextPage } from "next";
import Resume from "../../components/Resume";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Experience, skills, and open-source work of Brandon Cohen, Senior Software Engineer.",
  alternates: {
    canonical: "/resume",
  },
};

const ResumePage: NextPage = () => {
  return <Resume />;
};

export default ResumePage;
