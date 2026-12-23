import { Metadata } from "next";
import Resume from "../../components/Resume";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Experience, skills, and open-source work of Brandon Cohen, Senior Software Engineer.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return <Resume />;
}
