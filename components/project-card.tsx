import Image from 'next/image';
import Link from 'next/link';
import type {Project} from '@/content/projects';
export function ProjectCard({item,featured=false}:{item:Project;featured?:boolean}){
 return <article className={'project-card'+(featured?' project-featured':'')}>
  <div className="project-art"><Image src={item.art} alt={item.alt} width={800} height={440}/></div>
  <div className="project-copy"><div className="project-meta"><span>{item.category}</span>{item.sample&&<span className="sample">Sample concept</span>}</div>
   <h3><Link href={'/projects/'+item.slug}>{item.title}</Link></h3><p>{item.summary}</p>
   <ul className="tags">{item.stack.map(x=><li key={x}>{x}</li>)}</ul>
   <div className="project-links"><Link href={'/projects/'+item.slug} aria-label={'Read case study: '+item.title}>Read case study</Link>{item.demo&&<a href={item.demo}>Live demo</a>}{item.repository&&<a href={item.repository}>Repository</a>}</div>
  </div>
 </article>;
}
