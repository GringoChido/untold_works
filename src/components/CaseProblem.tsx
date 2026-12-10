import { useLocation } from 'react-router-dom';
import caseProblems from '../data/caseProblems.json';

const problems: Record<string, string> = caseProblems;

/** The problem a case solved, in one labelled line above its headline. */
export const CaseProblem = () => {
  const problem = problems[useLocation().pathname.replace(/\/$/, '')];
  return problem ? <p className="case-problem"><span>The problem</span> {problem}</p> : null;
};
