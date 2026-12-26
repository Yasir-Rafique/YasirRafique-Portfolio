import type { ComponentProps } from "react";
import {
  Document,
  Page,
  Text as PdfText,
  View,
  Link,
} from "@react-pdf/renderer";
import type { ResumeViewModel } from "../composition/view-models";
import { renderPDFMarkdown } from "../utils/renderMarkdown";
import { academicStyles as s } from "./academic-styles";

const wholeWords = (word: string) => [word];

function Text(props: ComponentProps<typeof PdfText>) {
  return <PdfText {...props} hyphenationCallback={wholeWords} />;
}

function Section({ children }: { children: string }) {
  return (
    <View wrap={false} minPresenceAhead={70}>
      <Text style={s.sectionHeading}>{children.toUpperCase()}</Text>
    </View>
  );
}

function EntryHeader({
  title,
  date,
  context,
}: {
  title: string;
  date?: string;
  context?: string;
}) {
  return (
    <View wrap={false} minPresenceAhead={34}>
      <View style={s.row}>
        <Text style={[s.primary, s.title]}>{title}</Text>
        {date && <Text style={[s.date, { width: 130 }]}>{date}</Text>}
      </View>
      {context && <Text style={s.metadata}>{context}</Text>}
    </View>
  );
}

function Bullets({ items }: { items: string[] }) {
  return items.map((item, index) => (
    <View key={index} style={s.bullet} wrap={false}>
      <Text style={s.bulletMark}>•</Text>
      <Text style={s.bulletText}>{renderPDFMarkdown(item)}</Text>
    </View>
  ));
}

function Stack({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <Text style={[s.metadata, s.paragraph]} wrap={false}>
      <Text style={{ fontWeight: 600 }}>Tech: </Text>
      {renderPDFMarkdown(items.join(", "))}
    </Text>
  );
}

export default function ResumePDF({ model }: { model: ResumeViewModel }) {
  const { basics, summary, experiences, education, projects, skills } = model;
  const contacts = [
    { label: basics.email, href: basics.email && `mailto:${basics.email}` },
    {
      label: basics.phone,
      href: basics.phone && `tel:${basics.phone.replace(/\s/g, "")}`,
    },
    { label: "GitHub", href: basics.github },
    { label: "LinkedIn", href: basics.linkedin },
    { label: "Portfolio", href: basics.portfolio },
  ].filter((item) => item.href);

  return (
    <Document title={basics.name} author={basics.name} language="en">
      <Page size="A4" style={s.page} wrap>
        <View wrap={false}>
          <Text style={s.name}>{basics.name}</Text>
          <Text style={s.descriptor}>{basics.title}</Text>
          {basics.location && <Text style={s.contacts}>{basics.location}</Text>}
          <Text style={s.contacts}>
            {contacts.map(({ label, href }, index) => (
              <Text key={href}>
                {index > 0 ? " · " : ""}
                <Link src={href!} style={s.link}>
                  {label}
                </Link>
              </Text>
            ))}
          </Text>
        </View>

        <Section>Summary</Section>
        <Text orphans={2} widows={2}>
          {renderPDFMarkdown(summary.trim())}
        </Text>
        <Section>Experience</Section>
        {experiences.map((job) => (
          <View key={job.company} style={s.entry}>
            <EntryHeader
              title={job.role.trim()}
              date={job.duration}
              context={[job.company, job.location, job.workType]
                .filter(Boolean)
                .join(" · ")}
            />
            <Bullets items={job.description} />
            <Stack items={job.stack} />
          </View>
        ))}

        <Section>Education</Section>
        {education.map((item) => (
          <View key={item.degree} style={s.entry}>
            <EntryHeader
              title={item.degree}
              context={item.institution}
              date={[item.start, item.end].filter(Boolean).join(" - ")}
            />
            <Bullets items={item.details} />
          </View>
        ))}

        <Section>Projects</Section>
        {projects.Personal.map((project) => (
          <View key={project.title} style={s.entry}>
            <EntryHeader title={project.title} context={project.role} />
            {project.resumeBio && (
              <Text style={s.paragraph} orphans={2} widows={2}>
                {renderPDFMarkdown(project.resumeBio)}
              </Text>
            )}
            <Stack items={project.stack} />
            {(project.live || project.source) && (
              <Text style={s.metadata}>
                {project.live && (
                  <Link src={project.live} style={s.link}>
                    Live
                  </Link>
                )}
                {project.live && project.source ? " · " : ""}
                {project.source && (
                  <Link src={project.source} style={s.link}>
                    Source
                  </Link>
                )}
              </Text>
            )}
          </View>
        ))}

        <Section>Skills</Section>
        {skills.map((group) => (
          <Text key={group.heading} style={s.skill} orphans={2} widows={2}>
            <Text style={s.title}>{group.heading}: </Text>
            {renderPDFMarkdown(group.items.join("; "))}
          </Text>
        ))}

        <View
          fixed
          style={s.footer}
          render={({ pageNumber }) => (
            <>
              <Text style={{ width: "80%", fontSize: 8.5, lineHeight: "10pt" }}>
                {basics.name}
              </Text>
              <Text
                style={{
                  width: "20%",
                  textAlign: "right",
                  fontSize: 8.5,
                  lineHeight: "10pt",
                }}
              >
                Page {pageNumber}
              </Text>
            </>
          )}
        />
      </Page>
    </Document>
  );
}
