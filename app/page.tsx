import type {Metadata} from 'next';
import {Code2, Braces, Database, Terminal, Layers3, Github, Linkedin, Mail, FileDown} from 'lucide-react';
import Link from 'next/link';
import {Button} from '@/components/ui/button';
import {portfolio,siteOrigin} from '@/content/portfolio';
import {projects} from '@/content/projects';
import {ProjectCard} from '@/components/project-card';
import {ContactForm} from '@/components/contact-form';
import {Entrance,Reveal} from '@/components/motion';
import {SectionHeading} from '@/components/section-heading';
export const metadata:Metadata=siteOrigin?{alternates:{canonical:new URL('/',siteOrigin).href}}:{};
const skillIcons=[Code2,Braces,Database,Terminal];
export default function Home(){
 const configured=Boolean(process.env.RESEND_API_KEY&&process.env.CONTACT_FROM_EMAIL&&process.env.CONTACT_TO_EMAIL);
 return <main id="main" tabIndex={-1} className="wrap home">
  <section className="hero" aria-label="Introduction">
   <div className="hero-copy">
    <Entrance><p className="eyebrow"><span/>{portfolio.name} / {portfolio.role}</p></Entrance>
    <Entrance delay={.06}><h1>Thoughtful interfaces.<br/><em>Reliable systems.</em></h1></Entrance>
    <Entrance delay={.12}><p className="hero-intro">{portfolio.intro}</p></Entrance>
    <Entrance delay={.17}><div className="hero-actions"><Button asChild><Link href="/#work">View Projects</Link></Button><Button asChild variant="outline"><Link href="/#contact">Contact Me</Link></Button></div></Entrance>
   </div>
   <Entrance className="hero-visual" delay={.09}>
    <div className="visual-top"><Layers3 aria-hidden size={17}/><span>FULL STACK DEVELOPMENT</span><span className="visual-light" aria-hidden/></div>
    <div className="stack-art" aria-hidden="true"><div className="orbit orbit-outer"/><div className="orbit orbit-inner"/><div className="stack-layer stack-data"/><div className="stack-layer stack-api"/><div className="stack-layer stack-ui"><Code2 size={53} strokeWidth={1.5}/></div></div>
    <div className="visual-bottom" aria-hidden="true"><span>INTERFACE</span><i/><span>LOGIC</span><i/><span>DATA</span></div>
   </Entrance>
  </section>
  <section id="work" className="page-section" aria-label="Selected work">
   <Reveal><SectionHeading label="Portfolio" title="Selected work" description="Three sample concepts that show how I think through interfaces, systems, and the tradeoffs between them."/></Reveal>
   <div className="project-grid">{projects.map((item,i)=><Reveal key={item.slug} className={i===0?'wide':''}><ProjectCard item={item} featured={i===0}/></Reveal>)}</div>
  </section>
  <section id="about" className="page-section" aria-label="About">
   <Reveal><SectionHeading label="About" title="How I work"/></Reveal>
   <Reveal className="about-grid"><div className="panel about-copy"><p>{portfolio.bio}</p>{portfolio.availability&&<p>{portfolio.availability}</p>}{portfolio.resume&&<Button asChild variant="outline"><a href={portfolio.resume} download><FileDown aria-hidden size={16}/>Download résumé</a></Button>}{portfolio.experience.length>0&&<ul>{portfolio.experience.map(e=><li key={e.organization+e.role}><strong>{e.role} · {e.organization}</strong><p>{e.period}</p><p>{e.summary}</p></li>)}</ul>}</div>
   <div className="panel about-aside"><span className="eyebrow">Across the stack</span><p>Start with the user’s task. Follow it through the system.</p><div className="mini-rule"/></div></Reveal>
  </section>
  <section id="skills" className="page-section" aria-label="Skills">
   <Reveal><SectionHeading label="Capabilities" title="Tools and skills"/></Reveal>
   <div className="skills-grid">{portfolio.skills.map((g,i)=>{const Icon=skillIcons[i]??Code2;return <Reveal key={g.title}><div className="panel skill"><Icon size={21} aria-hidden/><h3>{g.title}</h3><ul className="tags">{g.items.map(s=><li key={s}>{s}</li>)}</ul>{g.draft&&<span className="draft">Draft · to confirm</span>}</div></Reveal>;})}</div>
  </section>
  <section id="contact" className="page-section" aria-label="Contact">
   <Reveal className="contact-layout panel"><div><SectionHeading label="Contact" title="Let’s talk." description="Have a project, role, or idea in mind? I’d like to hear what you’re working on."/>
   <div className="contact-links">{portfolio.github&&<a href={portfolio.github}><Github size={17} aria-hidden/>GitHub</a>}{portfolio.linkedin&&<a href={portfolio.linkedin}><Linkedin size={17} aria-hidden/>LinkedIn</a>}{portfolio.email&&<a href={'mailto:'+portfolio.email}><Mail size={17} aria-hidden/>Email</a>}{portfolio.socials.map(x=><a key={x.url} href={x.url}>{x.label}</a>)}</div></div>
   <ContactForm configured={configured} email={portfolio.email}/></Reveal>
  </section>
 </main>;
}
