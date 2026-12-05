import {ProjectId} from '../data/profile.config';

export type LanguageCode = 'kk' | 'ru' | 'en';

export type RouteId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'activities'
  | 'contact';

export type ProjectCategoryId = 'all' | 'web' | 'prototype' | 'oop';

export type CourseworkCategoryId = 'all' | 'software' | 'systems' | 'foundations';

export type SkillCategoryId = 'programming' | 'frontend' | 'design' | 'databases';

export interface RouteMeta {
  title: string;
  description: string;
}

export interface TimelineStage {
  index: string;
  stage: string;
  institution: string;
  summary: string;
}

export interface SubjectEntry {
  id: string;
  name: string;
  category: Exclude<CourseworkCategoryId, 'all'>;
  categoryLabel: string;
  focus: string;
}

export interface ProjectEntry {
  id: ProjectId;
  index: string;
  category: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  summary: string;
  academicContext: string;
  stack: string[];
  highlights: string[];
  architectureNote: string;
  galleryCaptions: string[];
}

export interface SkillSubgroup {
  id: 'python' | 'cpp' | 'java';
  title: string;
  context: string;
  description: string;
  items: string[];
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  context: string;
  description: string;
  items: string[];
  subgroups?: SkillSubgroup[];
}

export interface ActivityEntry {
  id: string;
  category: string;
  title: string;
  description: string;
}

export interface FutureGoal {
  index: string;
  title: string;
  description: string;
}

export interface PortfolioTranslations {
  languageName: string;
  languageShort: string;
  accessibility: {
    skipToContent: string;
    primaryNav: string;
    mobileNavToggle: string;
    mobileNavClose: string;
    languageSwitcher: string;
    themeToggleToDark: string;
    themeToggleToLight: string;
    projectFilterGroup: string;
    courseworkFilterGroup: string;
    skillCategoryTabs: string;
    caseStudyTabs: string;
    closeModal: string;
    closeLightbox: string;
    previousImage: string;
    nextImage: string;
    openFullSize: string;
    portraitCaption: string;
  };
  brand: {
    wordmark: string;
    defaultOwnerLabel: string;
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    activities: string;
    contact: string;
  };
  preferences: {
    lightMode: string;
    darkMode: string;
  };
  meta: Record<RouteId, RouteMeta>;
  home: {
    kicker: string;
    headline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    scrollExplore: string;
    portraitPlaceholderTitle: string;
    portraitPlaceholderNote: string;
    portraitConfiguredAlt: string;
    overviewHeading: string;
    overviewPillars: {
      index: string;
      label: string;
      title: string;
      description: string;
    }[];
    featuredHeading: string;
    featuredSubheading: string;
    viewAllProjects: string;
    futurePreviewKicker: string;
    futurePreviewTitle: string;
    futurePreviewDescription: string;
    futurePreviewLink: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    institutionCard: {
      universityLabel: string;
      universityName: string;
      majorLabel: string;
      majorName: string;
      standingLabel: string;
      standingValue: string;
      previousSchoolLabel: string;
      previousSchoolName: string;
    };
    courseworkHeading: string;
    courseworkIntro: string;
    courseworkCategories: {
      id: CourseworkCategoryId;
      label: string;
    }[];
    completedHeading: string;
    completedCoursework: SubjectEntry[];
    currentHeading: string;
    currentCoursework: Omit<SubjectEntry, 'category'>[];
    timelineHeading: string;
    timelineIntro: string;
    timeline: TimelineStage[];
    futureHeading: string;
    futureLead: string;
    futureGoals: FutureGoal[];
  };
  projects: {
    kicker: string;
    title: string;
    lead: string;
    filters: {
      id: ProjectCategoryId;
      label: string;
    }[];
    tabs: {
      overview: string;
      features: string;
      technologies: string;
      gallery: string;
    };
    countLabel: string;
    inspectButton: string;
    liveProjectButton: string;
    closeDetailsButton: string;
    highlightsHeading: string;
    architectureHeading: string;
    contextHeading: string;
    stackHeading: string;
    galleryHeading: string;
    fullSizeHint: string;
    illustrationBadge: string;
    illustrationCaption: string;
    emptyState: string;
    items: ProjectEntry[];
  };
  skills: {
    kicker: string;
    title: string;
    lead: string;
    categories: SkillCategory[];
  };
  activities: {
    kicker: string;
    title: string;
    lead: string;
    extracurricularHeading: string;
    extracurricularLead: string;
    extracurricularList: ActivityEntry[];
    achievementsHeading: string;
    achievementsLead: string;
    achievementsList: ActivityEntry[];
    interestsHeading: string;
    interestsLead: string;
    interests: {
      title: string;
      note: string;
    }[];
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    linkedinHeading: string;
    linkedinDescription: string;
    linkedinActionActive: string;
    linkedinPendingLabel: string;
    linkedinPendingTitle: string;
    linkedinPendingHelp: string;
    privacyHeading: string;
    privacyStatement: string;
    privacyPoints: string[];
  };
  footer: {
    navigationTitle: string;
    academicNote: string;
  };
}
