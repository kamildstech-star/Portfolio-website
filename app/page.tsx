import type {Metadata} from 'next';
import Image from 'next/image';
import {Braces,Database,FileDown,Github,Layers3,Linkedin,Phone,Server} from 'lucide-react';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {portfolio,siteOrigin} from '@/content/portfolio';
import {projects} from '@/content/projects';
import {ProjectCard} from '@/components/project-card';
import {ContactForm} from '@/components/contact-form';
import {ContactEmailActions} from '@/components/contact-email-actions';
import {Entrance,Reveal} from '@/components/motion';
import {SectionHeading} from '@/components/section-heading';
import {HeroSkillOrnaments} from '@/components/hero-skill-ornaments';

export const metadata:Metadata=siteOrigin?{alternates:{canonical:new URL('/',siteOrigin).href}}:{};
const capabilities=[
 {title:'Frontend interfaces',description:'Responsive layouts and clear interactions, from the first screen to the less obvious loading and error states.',Icon:Layers3},
 {title:'Backend & APIs',description:'Considered API contracts and application logic that keep the frontend and backend in sync.',Icon:Server},
 {title:'Data & workflows',description:'Data models that reflect how a product works and make important states easier to reason about.',Icon:Database},
 {title:'Testing & handoff',description:'Test the important flows and document the decisions that will matter to the next developer.',Icon:Braces},
];
const faqs=[
 ['How do you start a project?','I start by getting clear on who it’s for, what they need to do, and the constraints we already know. Then I outline the smallest useful version and the flows worth testing first.'],
 ['Can you work across frontend and backend?','Yes. I work on interfaces and the application logic behind them. The API contract is where I make sure both sides agree about data, failures, and permissions.'],
 ['What will I find in a case study?','You’ll find the project context and my role where it’s documented. Where a cover uses real product screens, client names, emails and rates are blurred; other covers are illustrations made for this portfolio.'],
] as const;
export default function Home(){
 const configured=Boolean(process.env.RESEND_API_KEY&&process.env.CONTACT_FROM_EMAIL&&process.env.CONTACT_TO_EMAIL);
 return <main id="main" tabIndex={-1} className="home">
  <section className="hero wrap" aria-label="Introduction">
   <HeroSkillOrnaments/>
   <div className="hero-copy">
    <Entrance><p className="hero-kicker">{portfolio.role} / Portfolio</p></Entrance>
    <Entrance delay={.055}><h1>I build SaaS apps<br className="hero-break"/> <em>with Laravel, React &amp; Vue.</em></h1></Entrance>
    <Entrance delay={.115}><p className="hero-intro"><strong>{portfolio.name}.</strong> {portfolio.intro}</p></Entrance>
    <Entrance delay={.175}><div className="hero-actions"><Button asChild><Link href="/#work">View selected work</Link></Button>{portfolio.resume&&<Button asChild variant="outline"><a href={portfolio.resume} download><FileDown size={16} aria-hidden/> Download résumé</a></Button>}</div></Entrance>
    <Entrance delay={.21}><div className="hero-tools" aria-label="Selected tools"><span>Tools I use</span>{['Laravel','React.js','Vue.js'].map(tool=><span key={tool}>{tool}</span>)}</div></Entrance>
   </div>
   <Entrance className="hero-visual" delay={.1}>
    <div className="hero-photo"><Image src="/kamil-shehzad-portrait.webp" alt="Portrait of Kamil Shehzad" width={1100} height={1100} sizes="(max-width: 760px) 90vw, 47vw" preload unoptimized/></div>
   </Entrance>
  </section>
  <div className="discipline-band"><div className="wrap"><ul aria-label="Areas of focus"><li><span>3+ years</span><small>Web development experience</small></li><li><span>4 products</span><small>SaaS, gaming, service delivery and medical logistics</small></li><li><span>React + Vue</span><small>Two frontend ecosystems</small></li><li><span>Full-stack</span><small>Laravel APIs to the interface</small></li></ul></div></div>
  <section id="work" className="work page-section" aria-label="Selected work">
   <div className="wrap">
    <Reveal className="work-heading"><SectionHeading label="Portfolio" title="Selected work"/><p>Start with TailorOS, then explore my frontend work on Token Games, the client workflows behind Web Fix Guru, and medical logistics with Packetek NYC.</p></Reveal>
    <div className="project-grid">{projects.map((item,i)=><Reveal className={i>=2?'project-wide':undefined} key={item.slug}><ProjectCard item={item} index={i}/></Reveal>)}</div>
   </div>
  </section>
  <section id="skills" className="capabilities page-section" aria-label="Capabilities">
   <div className="wrap">
    <Reveal className="work-heading"><SectionHeading label="Capabilities" title="What I can help build"/><p>From the interface someone sees to the logic and data that make it work.</p></Reveal>
    <div className="capability-grid">{capabilities.map(({Icon,title,description})=><Reveal className="capability" key={title}><Icon size={25} strokeWidth={1.55} aria-hidden/><h3>{title}</h3><p>{description}</p></Reveal>)}</div>
    <Reveal className="toolkit"><h3>Skills</h3><dl>{portfolio.skills.map(group=><div key={group.title}><dt>{group.title}</dt><dd><ul className="tags">{group.items.map(tool=><li key={tool}>{tool}</li>)}</ul></dd></div>)}</dl></Reveal>
   </div>
  </section>
  <section id="about" className="wrap page-section split-section" aria-label="About">
   <Reveal className="about-visual" aria-hidden="true"><div className="about-panel"><div><span>Interface</span><Layers3 size={18}/></div><div><span>Application</span><Server size={18}/></div><div><span>Data</span><Database size={18}/></div></div></Reveal>
   <Reveal className="about-copy"><SectionHeading label="About" title="How I work"/><p>{portfolio.bio}</p>{portfolio.availability&&<p>{portfolio.availability}</p>}{portfolio.resume&&<Button asChild variant="outline"><a href={portfolio.resume} download><FileDown aria-hidden size={16}/>Download résumé</a></Button>}</Reveal>
  </section>
  <section id="experience" className="wrap page-section split-section experience-section" aria-label="Experience and education">
   <Reveal><SectionHeading label="Experience" title="Where I’ve worked"/><p className="experience-aside">{portfolio.location}</p></Reveal>
   <Reveal className="experience-list"><ol>{portfolio.experience.map(e=><li key={e.organization}><p className="timeline-date">{e.period}</p><h3>{e.role}</h3><p className="timeline-org">{e.organization}</p><p>{e.summary}</p></li>)}</ol>
    <div className="education"><h3>Education</h3>{portfolio.education.map(e=><p key={e.program}><strong>{e.program}</strong><br/>{e.school} · {e.period}</p>)}</div>
   </Reveal>
  </section>
  <section className="wrap page-section split-section faq-section" aria-label="Project questions">
   <Reveal><SectionHeading label="Process" title="A few common questions"/></Reveal>
   <Reveal className="faq-list">{faqs.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</Reveal>
  </section>
  <section id="contact" className="contact-section page-section" aria-label="Contact">
   <Reveal className={`wrap contact-layout${configured?'':' contact-layout--direct'}`}><div><SectionHeading label="Contact" title="Let’s talk." description="For full-stack roles or questions about my work, email or call me."/>
   {portfolio.email&&<ContactEmailActions email={portfolio.email}/>}
   <div className="contact-links">{portfolio.phone&&<a href={'tel:'+portfolio.phone.international}><Phone size={17} aria-hidden/><span>{portfolio.phone.display}</span></a>}{portfolio.github&&<a href={portfolio.github}><Github size={17} aria-hidden/>GitHub</a>}{portfolio.linkedin&&<a href={portfolio.linkedin}><Linkedin size={17} aria-hidden/>LinkedIn</a>}{portfolio.socials.map(x=><a key={x.url} href={x.url}>{x.label}</a>)}</div></div>
   {configured&&<ContactForm configured={configured} email={portfolio.email}/>}</Reveal>
  </section>
 </main>;
}
