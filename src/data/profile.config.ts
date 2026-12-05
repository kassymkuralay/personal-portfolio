export type ProjectId = 'gym-booking' | 'day-buddy' | 'university-management';

export interface ProfileConfig {
  /**
   * Portfolio owner full name displayed in Header, Home hero, and Footer.
   */
  fullName: string | null;

  /**
   * Short initials or label shown when no photograph is set.
   */
  monogram: string;

  /**
   * Relative path to the personal photograph in public/.
   */
  photoUrl: string | null;

  /**
   * Relative paths for project cover screenshots in public/projects/.
   * When null, the card renders the project diagram.
   */
  projectScreenshots: Record<ProjectId, string | null>;

  /**
   * Ordered gallery image paths for each project's detail modal.
   */
  projectGalleries: Record<ProjectId, string[]>;

  /**
   * Optional live deployment URLs for projects.
   */
  projectLiveUrls: Record<ProjectId, string | null>;

  /**
   * LinkedIn profile URL.
   */
  linkedinUrl: string | null;

  /**
   * Optional GitHub profile URL if desired later.
   */
  githubUrl: string | null;

  universityShort: string;
  cityLabel: {
    en: string;
    kk: string;
    ru: string;
  };
}

export const PROFILE_CONFIG: ProfileConfig = {
  fullName: 'Kassym Kuralay',
  monogram: 'KBTU · IS',
  photoUrl: './portrait.jpg',
  projectScreenshots: {
    'gym-booking': './projects/gym-dashboard.png',
    'day-buddy': './projects/daybuddy-feed.png',
    'university-management': './projects/java-cover.png',
  },
  projectGalleries: {
    'gym-booking': [
      './projects/gym-dashboard.png',
      './projects/gym-schedule.png',
      './projects/gym-bookings.png',
    ],
    'day-buddy': [
      './projects/daybuddy-feed.png',
      './projects/daybuddy-calendar.png',
      './projects/daybuddy-profile.png',
    ],
    'university-management': [],
  },
  projectLiveUrls: {
    'gym-booking': 'https://bis-project-five.vercel.app/',
    'day-buddy': null,
    'university-management': null,
  },
  linkedinUrl: 'https://www.linkedin.com/in/kuralay-kassym-a35417405',
  githubUrl: null,
  universityShort: 'KBTU',
  cityLabel: {
    en: 'Almaty, Kazakhstan',
    kk: 'Алматы, Қазақстан',
    ru: 'Алматы, Казахстан',
  },
};
