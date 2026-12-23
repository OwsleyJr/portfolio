import { Metadata, NextPage } from "next";
import Skills from "../../components/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Languages, frameworks, and cloud technologies used by Brandon Cohen.",
  alternates: {
    canonical: "/skills",
  },
};

const SkillsPage: NextPage = () => {
  return <Skills />;
};

export default SkillsPage;
