import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

Font.registerHyphenationCallback((word) => [word]);
import {
  careerHighlights,
  openSourceProjects,
  profile,
  resumeEducation,
  resumeExperiences,
  skillGroups,
} from "../../data/portfolio";

const ACCENT = "#d94e34";
const INK = "#09090b";
const BODY = "#27272a";
const MUTED = "#71717a";
const BORDER = "#e7e5e4";

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    fontFamily: "Helvetica",
    color: BODY,
    paddingTop: 40,
    paddingBottom: 36,
    paddingHorizontal: 40,
  },
  sidebar: {
    width: 162,
    borderRightWidth: 1,
    borderRightColor: BORDER,
    paddingRight: 20,
  },
  main: {
    flex: 1,
    paddingLeft: 26,
  },
  name: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    color: INK,
    lineHeight: 1.1,
    letterSpacing: -0.4,
  },
  roleTitle: {
    marginTop: 5,
    fontSize: 11.5,
    fontFamily: "Helvetica-Bold",
    color: ACCENT,
  },
  sideSection: {
    marginTop: 18,
  },
  sideHeading: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: MUTED,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  sideText: {
    fontSize: 9.2,
    color: BODY,
    lineHeight: 1.45,
    marginBottom: 3,
  },
  sideLink: {
    fontSize: 9.2,
    fontFamily: "Helvetica-Bold",
    color: ACCENT,
    textDecoration: "none",
    marginBottom: 4,
  },
  contactLink: {
    fontSize: 9.2,
    color: BODY,
    textDecoration: "none",
    marginBottom: 3,
  },
  skillGroupTitle: {
    fontSize: 8.2,
    fontFamily: "Helvetica-Bold",
    color: INK,
    marginTop: 4,
    marginBottom: 2,
  },
  skillList: {
    fontSize: 8.8,
    color: BODY,
    lineHeight: 1.45,
  },
  eduSchool: {
    fontSize: 9.8,
    fontFamily: "Helvetica-Bold",
    color: INK,
  },
  eduRole: {
    fontSize: 9,
    color: BODY,
    marginTop: 2,
  },
  eduPeriod: {
    fontSize: 8.5,
    color: MUTED,
    marginTop: 2,
  },
  mainSection: {
    marginBottom: 15,
  },
  mainHeading: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: ACCENT,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 9.5,
    lineHeight: 1.48,
    color: "#3f3f46",
  },
  entry: {
    marginBottom: 11,
  },
  entryLast: {
    marginBottom: 0,
  },
  entryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 8,
  },
  entryCompany: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: INK,
    textDecoration: "none",
  },
  entryDate: {
    fontSize: 8.5,
    color: MUTED,
  },
  entryRole: {
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: "#3f3f46",
    marginTop: 1,
    marginBottom: 4,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 3,
  },
  bulletDot: {
    width: 10,
    fontSize: 9.2,
    color: ACCENT,
    lineHeight: 1.4,
  },
  bulletText: {
    flex: 1,
    fontSize: 9.1,
    lineHeight: 1.42,
    color: BODY,
  },
});

export function ResumePdfDocument({ phone }: { phone?: string }) {
  const summaryByCompany = new Map(
    careerHighlights.map((c) => [c.company, c.summary])
  );

  const featuredOpenSource = openSourceProjects.filter(
    (p) => p.name === "Sheepdog Theatre" || p.name === "Overseerr"
  );

  return (
    <Document
      title={`${profile.name} — Software Engineer Resume`}
      author={profile.name}
    >
      <Page size="LETTER" style={styles.page}>
        {/* Left Sidebar */}
        <View style={styles.sidebar}>
          <View>
            <Text style={styles.name}>Brandon{"\n"}Cohen</Text>
            <Text style={styles.roleTitle}>Software Engineer</Text>
          </View>

          <View style={styles.sideSection}>
            <Text style={styles.sideHeading}>Contact</Text>
            {phone ? <Text style={styles.sideText}>{phone}</Text> : null}
            <Link src={`mailto:${profile.email}`} style={styles.contactLink}>
              {profile.email}
            </Link>
            <Text style={styles.sideText}>Boca Raton, FL</Text>
          </View>

          <View style={styles.sideSection}>
            <Text style={styles.sideHeading}>Links</Text>
            <Link src={profile.url} style={styles.sideLink}>
              Portfolio ({profile.domain})
            </Link>
            <Link src={profile.github.url} style={styles.sideLink}>
              GitHub ({profile.github.handle})
            </Link>
            <Link src={profile.linkedin.url} style={styles.sideLink}>
              LinkedIn ({profile.linkedin.handle})
            </Link>
          </View>

          <View style={styles.sideSection}>
            <Text style={styles.sideHeading}>Skills</Text>
            {skillGroups.map((group) => (
              <View key={group.title}>
                <Text style={styles.skillGroupTitle}>{group.title}</Text>
                <Text style={styles.skillList}>
                  {group.skills.map((s) => s.name).join(" · ")}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.sideSection}>
            <Text style={styles.sideHeading}>Education</Text>
            {resumeEducation.map((edu) => (
              <View key={edu.company}>
                <Text style={styles.eduSchool}>{edu.company}</Text>
                <Text style={styles.eduRole}>{edu.role}</Text>
                <Text style={styles.eduPeriod}>{edu.period}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Right Main Column */}
        <View style={styles.main}>
          <View style={styles.mainSection}>
            <Text style={styles.mainHeading}>About</Text>
            <Text style={styles.aboutText}>
              {profile.description} Focused on building clean, reliable consumer
              web applications end-to-end from architecture through deployment,
              with a background across enterprise web platforms, open-source
              software, and self-hosted infrastructure.
            </Text>
          </View>

          <View style={styles.mainSection}>
            <Text style={styles.mainHeading}>Work Experience</Text>
            {resumeExperiences.map((exp, idx) => {
              const fallbackSummary = summaryByCompany.get(exp.company);
              const bullets =
                exp.highlights.length > 0
                  ? exp.highlights
                  : fallbackSummary
                    ? [fallbackSummary]
                    : [];

              return (
                <View
                  key={exp.company}
                  style={
                    idx === resumeExperiences.length - 1
                      ? styles.entryLast
                      : styles.entry
                  }
                >
                  <View style={styles.entryHeader}>
                    <Text style={styles.entryCompany}>{exp.company}</Text>
                    <Text style={styles.entryDate}>{exp.period}</Text>
                  </View>
                  <Text style={styles.entryRole}>{exp.role}</Text>
                  {bullets.map((item) => (
                    <View key={item} style={styles.bulletRow}>
                      <Text style={styles.bulletDot}>•</Text>
                      <Text style={styles.bulletText}>{item}</Text>
                    </View>
                  ))}
                </View>
              );
            })}
          </View>

          <View style={styles.mainSection}>
            <Text style={styles.mainHeading}>Open-Source &amp; Non-Profit</Text>
            {featuredOpenSource.map((project, idx) => (
              <View
                key={project.name}
                style={
                  idx === featuredOpenSource.length - 1
                    ? styles.entryLast
                    : styles.entry
                }
              >
                <View style={styles.entryHeader}>
                  <Link src={project.href} style={styles.entryCompany}>
                    {project.name}
                  </Link>
                </View>
                <View style={[styles.bulletRow, { marginTop: 3 }]}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>{project.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
}
