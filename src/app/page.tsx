import PortfolioCanvas from "../components/PortfolioCanvas";
import { profile, resumeExperiences } from "../data/portfolio";

const { role, company } = resumeExperiences[0];
const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: profile.url,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    alternateName: profile.handle,
    url: profile.url,
    jobTitle: role,
    worksFor: { "@type": "Organization", name: company },
    sameAs: [profile.github.url, profile.linkedin.url],
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePage).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioCanvas />
    </>
  );
}
