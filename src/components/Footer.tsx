import { useProjectEmail } from './ProjectInquiries';
import { Link } from 'react-router-dom';
import { EMAIL, HEADLINE, LINKEDIN_URL } from '../site';

export const Footer = () => {
  const email = useProjectEmail();
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
      <Link to="/" className="site-footer-wordmark" aria-label="Untold.works home">untold<span>.works</span></Link>
      <div className="site-footer-details">
      <div className="flex flex-col gap-1">
        <Link to="/about" className="text-[15px] font-semibold underline underline-offset-4">Joshua Semolik</Link>
        <span className="site-meta text-[13px]">{HEADLINE.split(' | ').map((part, i) => <span key={part} className="inline-block">{i > 0 && <span aria-hidden="true">&nbsp;|&nbsp;</span>}{part}</span>)}</span>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-7 gap-y-3 text-[14px] font-medium">
        <Link to="/work" className="underline underline-offset-4">Work</Link>
        <Link to="/studio" className="underline underline-offset-4">Studio</Link>
        <Link to="/about" className="underline underline-offset-4">About</Link>
        <Link to="/resume" className="underline underline-offset-4">Résumé</Link>
        <Link to="/contact" className="underline underline-offset-4">Contact</Link>
        <Link to="/privacy" className="underline underline-offset-4">Privacy</Link>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer me" className="underline underline-offset-4">LinkedIn <span aria-hidden="true">↗</span></a>
        <a href={email} className="underline underline-offset-4">{EMAIL} <span aria-hidden="true">↗</span></a>
      </div>
      </div>
      </div>
    </footer>
  );
};
