import { Sample } from './WebsiteSamples';
import './WebsiteBuilds.css';

const builds = [
  {
    name: 'National construction company',
    title: 'A builder with a national footprint.',
    overview: 'A hospital owner can explore your healthcare work, meet the people who delivered it and reach the office that would lead their project.',
    scope: [
      ['Company and divisions', 'The homepage opens on a signature build. From there, visitors can explore the company, leadership, safety practices and the distinct capabilities of the building, civil and infrastructure divisions.'],
      ['Markets and services', 'Healthcare, aviation, education and industrial clients each get a dedicated section. An airport authority can see how your team handles construction in an active terminal and which services you deliver in-house.'],
      ['Project portfolio', 'Visitors filter by market, region and delivery method. Each project brings together site photography, film, scope, the team’s role, construction challenges and documented results.'],
      ['Regions and offices', 'Each office has a local presence with its leaders, completed projects, current work, news and contacts. A regional director can publish an update that also appears on the company news page.'],
      ['Careers and trade partners', 'Field crews, graduates and experienced leaders can explore career paths and openings by region. Trade partners have a dedicated route to qualification requirements, local contacts and their sign-in.'],
      ['Business development portal', 'Inside the portal, teams search approved project sheets, technical capabilities and staff bios to assemble qualifications for a pursuit. The back end connects regional inquiries to the CRM and keeps internal files private.'],
    ],
  },
  {
    name: 'Retail franchise',
    title: 'One brand across every location.',
    overview: 'A national campaign leads customers to the nearest participating store. Local teams manage their own pages while headquarters directs the brand.',
    scope: [
      ['Corporate and brand site', 'The flagship site brings together the brand story, collections, services, company news and careers. Shared layouts carry the identity into each market and store.'],
      ['Store locator and local sites', 'Customers search by city, ZIP code or service. Each store gets a permanent page with hours, local photography, available services, directions and booking options.'],
      ['Products and commerce', 'A common product catalog draws on your inventory and commerce systems. Shoppers can check store availability, arrange pickup or schedule a showroom consultation where those options are offered.'],
      ['National and regional campaigns', 'Headquarters prepares the creative, offer rules and start dates. Regional teams choose participating locations. The same campaign can support local landing pages, paid media and in-store materials.'],
      ['Franchise development', 'Prospective operators explore the model, available markets and selection process. Applications go to franchise development, separate from customer service, local sales and employment requests.'],
      ['Franchisee and sales portals', 'Operators sign in for campaign assets, training and store updates. Local sales teams manage inquiries for their territory. The back end connects location records, permissions and CRM activity to regional reporting.'],
    ],
  },
  {
    name: 'Industrial manufacturer',
    title: 'From the factory to the dealer network.',
    overview: 'Engineers can specify a product, procurement can find a supplier and distributors can support the sale with current technical material.',
    scope: [
      ['Corporate and facilities', 'The corporate site introduces divisions, production capabilities, facilities and quality programs. Plant pages connect buyers and prospective employees to the right regional team.'],
      ['Industries and applications', 'Industry pages connect actual installations and operating requirements to relevant product families. A specifier can move from an application to the models designed for it.'],
      ['Technical product catalog', 'A searchable catalog compares dimensions, materials and configurations. Product records connect to drawings, certifications, installation guides and current data sheets.'],
      ['Sales and distribution', 'Buyers locate authorized distributors by territory and product line. Quote requests carry the product selections and application details into the correct account team’s CRM.'],
      ['Support and service', 'Customers search by product or model for manuals, parts and support. Regional service teams can publish updates linked to every affected product.'],
      ['Dealer portal and back end', 'Dealers sign in to find account-specific materials, build quotes and download launch assets. Integrations with product and ERP systems keep approved specifications and commercial terms aligned.'],
    ],
  },
] as const;

/** Original two-tone architectural prints for the three illustrative scopes. */
function Skyline({ industry }: { industry: number }) {
  return (
    <svg className="ws-skyline" viewBox="0 0 520 225" aria-hidden="true">
      <defs>
        <pattern id="ws-windows" width="15" height="14" patternUnits="userSpaceOnUse">
          <rect x="2" y="2" width="9" height="9" fill="#f2ebdd" />
        </pattern>
        <pattern id="ws-beams" width="26" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 1l13 12L26 1" stroke="currentColor" fill="none" strokeWidth="2.5" />
        </pattern>
        <pattern id="ws-ribs" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M2 0v6" stroke="#f2ebdd" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="520" height="225" fill="#d8b47f" />
      <circle cx={industry === 1 ? 135 : 388} cy="105" r="88" fill="#c96e48" />
      <path fill="#2a5c5f" d="M0 225V106h38V85h30v43h42v-24h28v32h66v-16h54V96h39v18h28V88h28v46h73V88h32v22h24V97h38v128Z" />
      {industry === 0 && <g fill="currentColor">
        <path d="M216 220V5h10v215M67 32h333l18 14H67z" fill="url(#ws-beams)" stroke="currentColor" strokeWidth="3" />
        <path d="M89 32 221 5l115 27m27 14v45m-5 0h10l-5 9z" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M75 46h52v16H75zM226 46h19v17h-19zM0 225v-56l113-22v78zm28-67V86h94v72z" />
        <path d="M32 89h87v72H32z" fill="url(#ws-windows)" />
        <path d="M120 225V77l73-19 52 20v147z" />
        <path d="M124 80l68-17v153h-68z" fill="url(#ws-ribs)" />
        <path d="M245 225v-78l63-23 145 26v75z" fill="#6b1e2f" />
        {[0, 1, 2, 3].map(i => <path key={i} transform={`translate(0 ${i * 22})`} d="M237 147l71-26 153 28v7l-153-27-71 25z" fill="#f2ebdd" />)}
        <path d="M278 225V100h5v125m26 0V99h5v126m30 0V106h5v119m30 0V113h5v112m30 0V119h5v106m30 0V125h5v100" />
        <path d="M0 225v-10h520v10M460 225v-51h60v51" />
      </g>}
      {industry === 1 && <g fill="currentColor">
        <path d="M0 225V93l250-59 270 60v131Z" />
        <path d="M250 34v191H0V93z" fill="#6b1e2f" />
        <path d="M0 96l250-58 270 59M0 143l250-31 270 30" stroke="#f2ebdd" strokeWidth="8" fill="none" />
        <path d="M18 150l214-26v88H18zm250-25 236 26v61H268z" fill="#2a5c5f" />
        {[53,95,139,183,311,355,399,443,485].map(x => <rect key={x} x={x} y="131" width="6" height="84" />)}
        <path d="M32 109l184-38v18L32 120zm240-37 160 34v13l-160-30z" fill="#d8b47f" />
        <path d="M0 225v-8l250-12 270 12v8z" fill="#f2ebdd" />
      </g>}
      {industry === 2 && <g fill="currentColor">
        <path d="M52 174 64 20h23l8 154m25 0 7-127h20l9 127" />
        <path d="M64 33h24m38 29h22" stroke="#f2ebdd" strokeWidth="8" />
        {[0,1,2,3].map(i => <g key={i} transform={`translate(${i * 130} 0)`}>
          <path d="M0 225v-88l130-58v146z" />
          <path d="M15 144l99-45v45Z" fill="#f2ebdd" />
          <path d="M4 155h122v70H4z" fill="url(#ws-ribs)" />
          <rect x="25" y="169" width="78" height="56" fill="#6b1e2f" />
        </g>)}
      </g>}
    </svg>
  );
}

export function WebsiteBuilds() {
  return <Sample
    plate="plate-ochre"
    title="Explore a full website build."
    prompt="Choose an industry to see how I’d organize the company’s public presence, the tools its people use and the systems behind both."
    label="Industry"
    options={builds.map(({ name, title, overview, scope }, index) => ({
      name,
      sheet: <>
        <p className="ws-imprint">Illustrative build · 0{index + 1}</p>
        <Skyline industry={index} />
        <h3>{title}</h3>
        <p>{overview}</p>
      </>,
      scope: <ol className="ws-build-scope" aria-label={`Website scope for a ${name.toLowerCase()}`}>
        {scope.map(([heading, detail]) => (
          <li key={heading}><h3>{heading}</h3><p>{detail}</p></li>
        ))}
      </ol>,
    }))}
  />;
}
