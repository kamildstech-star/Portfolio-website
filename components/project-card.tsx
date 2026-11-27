import Image from 'next/image';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import type {Project} from '@/content/projects';

export function ProjectCard({item,index}:{item:Project;index:number}){
 const href='/projects/'+item.slug;
 return <article className="project-card">
  <Link className="project-art" href={href} aria-label={'Open case study: '+item.title} data-project={item.slug}>
   <Image src={item.art} alt={item.alt} width={800} height={440} preload={index===0}/>
   <div className="project-overlay"><div><div className="project-meta">{item.featured?'Featured case study / ':''}{item.category}{item.sample?' / Sample concept':item.illustrated?' / Illustrated cover':''}</div><h3>{item.title}</h3></div><span className="project-icon" aria-hidden="true"><ArrowUpRight size={21}/></span></div>
  </Link>
  <div className="project-copy"><p>{item.summary}</p><ul className="tags">{item.stack.map(x=><li key={x}>{x}</li>)}</ul>
   {(item.demo||item.repository)&&<div className="project-links">{item.demo&&<a href={item.demo}>Live demo</a>}{item.repository&&<a href={item.repository}>Repository</a>}</div>}
  </div>
 </article>;
}
