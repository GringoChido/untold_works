import faq from '../data/faq.json';
import { SITE_URL } from '../site';
import type { Plate } from './ProblemBoard';

const answers = faq as unknown as Record<string, [string, string][]>;

export const faqFor = (path: string) => answers[path] ?? [];

/** FAQPage data built from the same text the page shows, so search and AI answer engines quote what a visitor reads. */
export const FaqSchema = ({ path }: { path: string }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    '@context': 'https://schema.org', '@type': 'FAQPage', '@id': `${SITE_URL}${path}#faq`,
    url: SITE_URL + path, inLanguage: 'en', isPartOf: { '@id': `${SITE_URL}${path}#webpage` },
    mainEntity: faqFor(path).map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  }).replace(/</g, '\\u003c') }} />
);

/** A chapter band of short, answer-first questions for a stop page. */
export const Faq = ({ path, title, intro, plate }: { path: string; title: string; intro: string; plate: Plate }) => {
  const id = `faq-${path.slice(1).replace(/\//g, '-')}-title`;
  return (
    <section className={`faq-band rb-band rb-band--${plate}`} aria-labelledby={id}>
      <div className="pb-head">
        <h2 id={id} className="rb-h2">{title}</h2>
        <p>{intro}</p>
      </div>
      <dl className="faq-list">
        {faqFor(path).map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}
      </dl>
      <FaqSchema path={path} />
    </section>
  );
};
