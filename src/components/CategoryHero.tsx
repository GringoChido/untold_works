import { projectCount, type Category } from '../data/categories';

export const CategoryHero = ({ category }: { category: Category }) => (
  <header className="wk-cat-hero">
    <p className="wk-cat-hero-meta"><span>{`Discipline ${category.index} / 04`}</span><span>{`${projectCount(category)} project records`}</span></p>
    <h1>{category.name}</h1>
    <div className="wk-cat-hero-body">
      <p className="wk-cat-hero-statement">{category.caption}</p>
      <div>
        <p className="wk-cat-hero-intro">{category.intro}</p>
        <ul className="pf-scope" aria-label="Areas of work">
          {category.layers.map((layer) => <li key={layer}>{layer}</li>)}
        </ul>
      </div>
    </div>
  </header>
);
