import { achievements } from "../data/achievements";
import experiencesSingapore from "../data/experiences.sg";
import { interests } from "../data/interests";
import { latest } from "../data/latest";
import skillsSingapore from "../data/skills.sg";
import speaking from "../data/speaking";
import { techStack } from "../data/techStack";
import { assets, getAsset, testimonialAvatarPaths } from "../domain/assets";
import {
  certifications as canonicalCertifications,
  education as canonicalEducation,
  experiences as canonicalExperiences,
  projects as canonicalProjects,
  publications as canonicalPublications,
  skills as canonicalSkills,
} from "../domain/professional-data";
import type { ProfessionalExperience } from "../domain/models";
import { getProfile, resumeAchievementLimits, resumeExcludedExperienceIds, type ProfileId } from "./profile-registry";
import { getResume, type ResumeId, type ProfessionalResumeId } from "./resume-registry";
import { composeAcademicCv, type AcademicCvViewModel } from "./academic-cv";
import type {
  CertificationViewModel,
  ExperienceViewModel,
  PortfolioViewModel,
  ProjectViewModel,
  ProjectsViewModel,
  ResumeViewModel,
} from "./view-models";

function composeExperience(item: ProfessionalExperience, forResume = false): ExperienceViewModel {
  const { id, logoAssetId, description, ...fields } = item;
  const points = description.map(point =>
    typeof point === "string" ? { text: point, resumePriority: "normal" } : point,
  );
  let selected = points;
  if (forResume) {
    const high = points.filter(point => point.resumePriority === "high");
    const normal = points.filter(point =>
      !point.resumePriority || point.resumePriority === "normal",
    );
    const limit = resumeAchievementLimits[id] ?? points.length;
    const chosen = new Set([...high, ...normal].slice(0, limit));
    selected = points.filter(point => chosen.has(point));
  }
  return {
    ...fields,
    description: selected.map(point => point.text),
    logo: logoAssetId ? getAsset(logoAssetId).path : "",
  };
}

const experienceVariants = {
  default: canonicalExperiences,
  singapore: experiencesSingapore,
};

const projects = Object.fromEntries(
  Object.entries(canonicalProjects).map(([category, items]) => [
    category,
    items.map<ProjectViewModel>((item) => ({
      title: item.title,
      role: item.role,
      description: item.description,
      resumeBio: item.resumeBio,
      stack: item.stack,
      live: item.live,
      source: item.source,
    })),
  ]),
) as ProjectsViewModel;

const publications = canonicalPublications.map((item) => ({
  title: item.title,
  platform: item.platform,
  date: item.date,
  description: item.description,
  link: item.link,
  showResume: item.showResume,
}));

const skills = canonicalSkills.map((item) => ({
  heading: item.heading,
  items: item.items,
}));

const malaysiaSkills = [
  skills[0],
  skills[1],
  skills[3],
  {
    ...skills[2],
    items: [...skills[2].items, "Version Control: Git"],
  },
  skills[4],
];

const education = canonicalEducation.map((item) => ({
  start: item.start,
  end: item.end,
  degree: item.degree,
  institution: item.institution,
  details: item.details,
}));

const certifications: CertificationViewModel[] = canonicalCertifications.map(
  (item) => ({
    title: item.title,
    issuer: item.issuer,
    date: item.date,
    credentialId: item.credentialId,
    skills: item.skills,
    link: item.link,
    file: item.assetId ? getAsset(item.assetId).path : undefined,
    showResume: item.showResume,
  }),
);

export function composePortfolio(profileId: ProfileId = "default"): PortfolioViewModel {
  return composeProfile(profileId, false);
}

function composeProfile(profileId: ProfileId, forResume: boolean): PortfolioViewModel {
  const profile = getProfile(profileId);
  const includes = (section: (typeof profile.includedSections)[number]) =>
    profile.includedSections.includes(section);

  return {
    profileId: profile.id,
    title: profile.title,
    description: profile.description,
    summary: profile.summary,
    experiences: includes("experience")
      ? experienceVariants[profile.filters.experienceVariant]
          .filter(item => !forResume || !resumeExcludedExperienceIds.has(item.id))
          .map(item => composeExperience(item, forResume))
      : [],
    projects: includes("projects")
      ? projects
      : { Personal: [], Experience: [], GitHub: [] },
    publications: includes("publications") ? publications : [],
    skills: !includes("skills")
      ? []
      : profile.filters.skillVariant === "singapore"
        ? skillsSingapore
        : profile.filters.skillVariant === "malaysia"
          ? malaysiaSkills
          : skills,
    education: includes("education") ? education : [],
    certifications: includes("certifications") ? certifications : [],
    achievements: includes("achievements") ? achievements : [],
    speaking: includes("speaking") ? speaking : [],
    interests: !forResume && includes("interests") ? interests : [],
    latest,
    techStack,
    profileImage: { src: assets.profile.path, alt: assets.profile.alt },
    testimonialAvatarPaths,
  };
}

export function composeResume(resumeId: "phd-academic"): AcademicCvViewModel;
export function composeResume(resumeId?: ProfessionalResumeId): ResumeViewModel;
export function composeResume(resumeId: ResumeId): ResumeViewModel | AcademicCvViewModel;
export function composeResume(resumeId: ResumeId = "default"): ResumeViewModel | AcademicCvViewModel {
  const resume = getResume(resumeId);
  if (resume.id === "phd-academic") return composeAcademicCv(resume.outputFilename, resume.sectionOrder);
  const profile = getProfile(resume.profileId);
  const portfolio = composeProfile(profile.id, true);
  const onlyResumeHighlights = profile.filters.resumeHighlightsOnly;
  const included = <Item extends { showResume?: boolean }>(items: Item[]) =>
    onlyResumeHighlights ? items.filter((item) => item.showResume === true) : items;

  return {
    ...portfolio,
    resumeId: resume.id,
    outputFilename: resume.outputFilename,
    metadata: resume.metadata,
    basics: profile.basics,
    resumeHighlights: {
      achievements: included(portfolio.achievements),
      publications: included(portfolio.publications),
      certifications: included(portfolio.certifications),
      speaking: included(portfolio.speaking),
    },
  };
}
