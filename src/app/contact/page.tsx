import { Metadata, NextPage } from "next";
import Contact from "../../components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Brandon Cohen via email, GitHub, or LinkedIn.",
  alternates: {
    canonical: "/contact",
  },
};

const ContactPage: NextPage = () => {
  return <Contact />;
};

export default ContactPage;
