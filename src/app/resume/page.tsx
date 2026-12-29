import { Metadata, ResolvingMetadata } from "next";
import Resume from "../../components/Resume";
import { profile, resumeExperiences } from "../../data/portfolio";

const { role, company } = resumeExperiences[0];
const title = `Résumé | ${profile.name}`;
const description = `Experience, skills, and open-source work of ${profile.name}, ${role} at ${company}.`;
const url = `${profile.url}/resume`;

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  // Keep the generated share image (including its content hash and alt text).
  const images = (await parent).openGraph?.images;
  return {
    title: "Résumé",
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: profile.domain,
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
    other: { "twitter:url": url },
  };
}

export default function ResumePage() {
  return <Resume />;
}
