import { Metadata } from "next";
import MyProjects from "../../components/MyProjects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected open-source contributions and full-stack web applications built by Brandon Cohen.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return <MyProjects />;
}
