import type { Fact, Project } from './types';

/** What the archive and the discipline pages say about each record: client, role and status, from its facts. */

const factValue = (facts: Fact[], labels: string[]) => {
  const value = facts.find((fact) => labels.includes(fact.label))?.value.replace(/\s*[↗→]$/, '').trim();
  return value && value !== 'View' ? value : undefined;
};

/** Artist and company records whose name is the client. */
const namedClients = new Set([
  '/work/lalah-hathaway',
  '/work/elena-pinderhughes',
  '/work/kibok-coffee',
  '/work/casa-schuck',
  '/work/qmillion',
  '/work/second-son-productions',
  '/work/regal-billiards',
  '/work/lexington-billiards-and-spas',
  '/work/blue-note-los-angeles',
]);

/** Clients the case copy establishes where the record has no Client or Artist fact. */
const clientOverride: Record<string, string> = {
  '/work/robtober': 'Robert Glasper',
  '/work/art-science-and-r-r-now-release-films': 'Robert Glasper',
  '/work/black-radio-experience': 'Blue Note Jazz Festival, Napa',
  '/work/c-l-bailey-factory-event': 'C.L. Bailey',
  '/work/savor-chef-series': 'Savor',
  '/work/home-field': 'Billiard Factory',
  '/work/preferred-customer-event': 'Billiard Factory',
  '/work/landing-pages': 'Billiard Factory',
  '/work/season-opener': 'Billiard Factory',
  '/work/labor-day-sale': 'Billiard Factory',
};

/** Noxguard's scope fact follows its case wording. */
const roleOverride: Record<string, string> = {
  '/work/noxguard': 'Rebrand, website, photo/video and marketing-process work',
};

/** Records whose status sits in a differently labelled fact. Past planned dates read as prepared, not as run. */
const statusOverride: Record<string, string> = {
  '/work/succabone-supper-club': 'Site live; social kit prepared',
  '/work/c-l-bailey-factory-event': 'Prepared for Oct 16–31, 2026',
  '/work/preferred-customer-event': 'Prepared for Oct 15, 2026',
  '/work/messes-happen': 'Prepared for an October 2026 TV window',
  '/work/home-field': 'Ran Sep 14–Oct 11, 2026',
  '/work/season-opener': 'Ran Aug 5–15, 2026',
  '/work/labor-day-sale': 'Went live Aug 17, 2026',
  '/work/landing-pages': 'Ten pages, eight live',
};

export const recordClient = (project: Project) =>
  factValue(project.facts, ['Client', 'Artist', 'Part of']) ?? clientOverride[project.projectPage] ?? (namedClients.has(project.projectPage) ? project.name : undefined);

export const recordRole = (project: Project) =>
  roleOverride[project.projectPage] ?? factValue(project.facts, ['Role', 'Credit', 'What we did']);

export const recordStatus = (project: Project) =>
  statusOverride[project.projectPage] ?? factValue(project.facts, ['Status']);
