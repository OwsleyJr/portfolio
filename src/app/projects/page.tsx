import { Metadata, NextPage } from "next";
import MyProjects from "../../components/MyProjects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected open-source contributions and full-stack web applications built by Brandon Cohen.",
  alternates: {
    canonical: "/projects",
  },
};

const ProjectsPage: NextPage = () => {
  return <MyProjects />;
};

export default ProjectsPage;
