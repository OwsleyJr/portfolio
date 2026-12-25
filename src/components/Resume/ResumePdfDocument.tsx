import {
  Circle,
  Document,
  Font,
  Line,
  Link,
  Page,
  Path,
  Polyline,
  Rect,
  StyleSheet,
  Svg,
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
    paddingTop: 38,
    paddingBottom: 34,
    paddingHorizontal: 38,
  },
  sidebar: {
    width: 164,
    borderRightWidth: 1,
    borderRightColor: BORDER,
    paddingRight: 18,
  },
  main: {
    flex: 1,
    paddingLeft: 24,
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
    marginTop: 17,
  },
  sideHeading: {
    fontSize: 8.5,
    fontFamily: "Helvetica-Bold",
    color: MUTED,
    letterSpacing: 1.1,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  iconRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  sideText: {
    fontSize: 9.1,
    color: BODY,
    lineHeight: 1.35,
  },
  sideLink: {
    fontSize: 9.1,
    fontFamily: "Helvetica-Bold",
    color: ACCENT,
    textDecoration: "none",
  },
  contactLink: {
    fontSize: 9.1,
    color: BODY,
    textDecoration: "none",
  },
  skillGroupTitle: {
    fontSize: 8.2,
    fontFamily: "Helvetica-Bold",
    color: INK,
    marginTop: 4,
    marginBottom: 2,
  },
  skillList: {
    fontSize: 8.7,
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
    marginBottom: 14,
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
  aboutRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  aboutText: {
    flex: 1,
    fontSize: 9.3,
    lineHeight: 1.46,
    color: "#3f3f46",
  },
  entry: {
    marginBottom: 11,
  },
  entryLast: {
    marginBottom: 0,
  },
  entryTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  entryBody: {
    flex: 1,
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
    fontSize: 9.4,
    fontFamily: "Helvetica-Bold",
    color: "#3f3f46",
    marginTop: 1,
    marginBottom: 4,
  },
  badge: {
    width: 24,
    height: 24,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 1,
  },
  badgeText: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#ffffff",
    letterSpacing: 0.2,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 2.5,
  },
  bulletDot: {
    width: 10,
    fontSize: 9.1,
    color: ACCENT,
    lineHeight: 1.4,
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    lineHeight: 1.4,
    color: BODY,
  },
});

function PhoneIcon() {
  return (
    <Svg width={10} height={10} viewBox="0 0 24 24">
      <Path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        stroke={MUTED}
        strokeWidth={2}
        fill="none"
      />
    </Svg>
  );
}

function MailIcon() {
  return (
    <Svg width={10} height={10} viewBox="0 0 24 24">
      <Rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        stroke={MUTED}
        strokeWidth={2}
        fill="none"
      />
      <Path d="M3 7l9 6 9-6" stroke={MUTED} strokeWidth={2} fill="none" />
    </Svg>
  );
}

function MapPinIcon() {
  return (
    <Svg width={10} height={10} viewBox="0 0 24 24">
      <Path
        d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
        stroke={MUTED}
        strokeWidth={2}
        fill="none"
      />
      <Circle cx="12" cy="10" r="3" stroke={MUTED} strokeWidth={2} fill="none" />
    </Svg>
  );
}

function GlobeIcon() {
  return (
    <Svg width={10} height={10} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="10" stroke={ACCENT} strokeWidth={2} fill="none" />
      <Line x1="2" y1="12" x2="22" y2="12" stroke={ACCENT} strokeWidth={2} />
      <Path
        d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
        stroke={ACCENT}
        strokeWidth={2}
        fill="none"
      />
    </Svg>
  );
}

function GitHubIcon() {
  return (
    <Svg width={10} height={10} viewBox="0 0 24 24">
      <Path
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        fill={ACCENT}
      />
    </Svg>
  );
}

function LinkedInIcon() {
  return (
    <Svg width={10} height={10} viewBox="0 0 24 24">
      <Path
        d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"
        fill={ACCENT}
      />
    </Svg>
  );
}

function CodeBadge() {
  return (
    <View style={[styles.badge, { backgroundColor: "#fef2ee", borderWidth: 1, borderColor: "#f8c4b4" }]}>
      <Svg width={13} height={13} viewBox="0 0 24 24">
        <Polyline
          points="16 18 22 12 16 6"
          stroke={ACCENT}
          strokeWidth={2.2}
          fill="none"
        />
        <Polyline
          points="8 6 2 12 8 18"
          stroke={ACCENT}
          strokeWidth={2.2}
          fill="none"
        />
      </Svg>
    </View>
  );
}

function CompanyBadge({ company }: { company: string }) {
  if (company === "Strike") {
    return (
      <View style={[styles.badge, { backgroundColor: "#18181b" }]}>
        <Svg width={13} height={13} viewBox="0 0 24 24">
          <Path
            d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
            fill="#f87158"
          />
        </Svg>
      </View>
    );
  }
  if (company === "New York Life") {
    return (
      <View style={[styles.badge, { backgroundColor: "#0079c1" }]}>
        <Text style={styles.badgeText}>NYL</Text>
      </View>
    );
  }
  if (company === "Arlene Segal Designs") {
    return (
      <View style={[styles.badge, { backgroundColor: "#52525b" }]}>
        <Svg width={12} height={12} viewBox="0 0 24 24">
          <Rect x="2" y="3" width="20" height="14" rx="2" stroke="#ffffff" strokeWidth={2} fill="none" />
          <Line x1="8" y1="21" x2="16" y2="21" stroke="#ffffff" strokeWidth={2} />
          <Line x1="12" y1="17" x2="12" y2="21" stroke="#ffffff" strokeWidth={2} />
        </Svg>
      </View>
    );
  }
  return (
    <View style={[styles.badge, { backgroundColor: "#3f3f46" }]}>
      <Text style={styles.badgeText}>{company.slice(0, 2).toUpperCase()}</Text>
    </View>
  );
}

function ProjectBadge({ name }: { name: string }) {
  if (name === "Overseerr") {
    return (
      <View style={[styles.badge, { backgroundColor: "#4f46e5" }]}>
        <Svg width={13} height={13} viewBox="0 0 24 24">
          <Path
            d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
            fill="#c7d2fe"
          />
        </Svg>
      </View>
    );
  }
  if (name === "Sheepdog Theatre") {
    return (
      <View style={[styles.badge, { backgroundColor: "#27272a" }]}>
        <Svg width={13} height={13} viewBox="0 0 24 24">
          <Path
            d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"
            stroke="#ffffff"
            strokeWidth={2}
            fill="none"
          />
          <Line x1="13" y1="5" x2="13" y2="19" stroke="#f87158" strokeWidth={2} />
        </Svg>
      </View>
    );
  }
  return (
    <View style={[styles.badge, { backgroundColor: "#3f3f46" }]}>
      <Text style={styles.badgeText}>{name.slice(0, 2).toUpperCase()}</Text>
    </View>
  );
}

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
            {phone ? (
              <View style={styles.iconRow}>
                <PhoneIcon />
                <Text style={styles.sideText}>{phone}</Text>
              </View>
            ) : null}
            <View style={styles.iconRow}>
              <MailIcon />
              <Link src={`mailto:${profile.email}`} style={styles.contactLink}>
                {profile.email}
              </Link>
            </View>
            <View style={styles.iconRow}>
              <MapPinIcon />
              <Text style={styles.sideText}>Boca Raton, FL</Text>
            </View>
          </View>

          <View style={styles.sideSection}>
            <Text style={styles.sideHeading}>Links</Text>
            <View style={styles.iconRow}>
              <GlobeIcon />
              <Link src={profile.url} style={styles.sideLink}>
                Portfolio ({profile.domain})
              </Link>
            </View>
            <View style={styles.iconRow}>
              <GitHubIcon />
              <Link src={profile.github.url} style={styles.sideLink}>
                GitHub ({profile.github.handle})
              </Link>
            </View>
            <View style={styles.iconRow}>
              <LinkedInIcon />
              <Link src={profile.linkedin.url} style={styles.sideLink}>
                LinkedIn ({profile.linkedin.handle})
              </Link>
            </View>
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
            <View style={styles.aboutRow}>
              <CodeBadge />
              <Text style={styles.aboutText}>
                {profile.description} Focused on building clean, reliable consumer
                web applications end-to-end from architecture through deployment,
                with a background across enterprise web platforms, open-source
                software, and self-hosted infrastructure.
              </Text>
            </View>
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
                  <View style={styles.entryTopRow}>
                    <CompanyBadge company={exp.company} />
                    <View style={styles.entryBody}>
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
                  </View>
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
                <View style={styles.entryTopRow}>
                  <ProjectBadge name={project.name} />
                  <View style={styles.entryBody}>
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
                </View>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
}
