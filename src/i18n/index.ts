import {en} from './en';
import {kk} from './kk';
import {ru} from './ru';
import {LanguageCode, PortfolioTranslations} from './types';

export const TRANSLATIONS: Record<LanguageCode, PortfolioTranslations> = {
  kk,
  ru,
  en,
};

export const SUPPORTED_LANGUAGES: {code: LanguageCode; short: string; label: string}[] = [
  {code: 'kk', short: 'ҚАЗ', label: 'Қазақша'},
  {code: 'ru', short: 'РУС', label: 'Русский'},
  {code: 'en', short: 'ENG', label: 'English'},
];

export type {
  ActivityEntry,
  CourseworkCategoryId,
  FutureGoal,
  LanguageCode,
  PortfolioTranslations,
  ProjectCategoryId,
  ProjectEntry,
  RouteId,
  RouteMeta,
  SkillCategory,
  SkillCategoryId,
  SkillSubgroup,
  SubjectEntry,
  TimelineStage,
} from './types';
