/** Every route on the site. The six stops and their projects come from projects.json. */
import { readFileSync } from 'fs';
import { join } from 'path';

export const films = JSON.parse(readFileSync(join(import.meta.dirname, '..', 'src/data/films.json'), 'utf-8'));
export const stops = JSON.parse(readFileSync(join(import.meta.dirname, '..', 'src/data/projects.json'), 'utf-8'));
export const projects = stops.flatMap((stop) => stop.projects.map((project) => ({ ...project, home: stop.slug })));
export const stopRoutes = stops.map((stop) => '/' + stop.slug);

const projectRoutes = projects.map((project) => project.projectPage);
if (projects.length !== 31 || new Set(projectRoutes).size !== projectRoutes.length ||
    projectRoutes.some((route) => typeof route !== 'string' || !(route.startsWith('/work/') || stopRoutes.includes(route)))) {
  throw new Error('The chain needs 31 projects, each with one unique route.');
}

export const routes = [...new Set([
  '/',
  ...stopRoutes,
  ...projectRoutes,
  ...films.map((film) => film.watchPath),
  '/work/billiard-factory-and-c-l-bailey',
  '/work',
  '/studio/commercial',
  '/studio/catalog',
  '/studio/every-month',
  '/websites/rebuild',
  '/websites/launch',
  '/websites/musicians',
  '/websites/your-team',
  '/about',
  '/resume',
  '/contact',
  '/privacy',
])];

