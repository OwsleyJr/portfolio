import "server-only";
import { asksAboutResidence, resolvePortfolioQuery } from "../assistant";

// Only read first-person residence evidence from the pinned travel section.
// Never use project locations, examples or visitor-supplied history.
export function residenceAnswer(query: string, profile: string) {
  const q = query.trim().replace(/[?.!]+$/, "").toLowerCase();
  const travel = profile.split(/^# Japan$/m)[1]?.split(/^#/m)[0];
  const city = travel?.match(/\bI (?:lived in|was based in) ([A-Z][a-z-]+(?: [A-Z][a-z-]+){0,3})(?=[.,]| at | when | for | in | and )/)?.[1];
  if (asksAboutResidence(q)) {
    return city ? `I lived in ${city}. I spent three years in Japan overall.` : resolvePortfolioQuery(query).text;
  }
  if (city && q === `how long did you live in ${city.toLowerCase()}`) {
    return `I spent three years in Japan overall. I don't have a separate timeline for ${city}.`;
  }
}
