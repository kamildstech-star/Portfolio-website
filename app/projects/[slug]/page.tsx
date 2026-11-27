import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {projects} from '@/content/projects';
import {siteOrigin} from '@/content/portfolio';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.map(x=>({slug:x.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const item=projects.find(x=>x.slug===slug);
 if(!item)return {title:'Project not found'};
 const canonical=siteOrigin?new URL('/projects/'+slug,siteOrigin).href:undefined;
 return {title:item.title,description:item.summary,alternates:canonical?{canonical}:undefined,openGraph:{title:item.title,description:item.summary,type:'article',...(canonical?{url:canonical,images:[{url:'/share.png',alt:'Kamil’s developer portfolio'}]}:{})},twitter:{title:item.title,description:item.summary,card:canonical?'summary_large_image':'summary',...(canonical?{images:['/share.png']}:{})}};
}
export default async function ProjectPage({params}:Props){
 const {slug}=await params;const p=projects.find(x=>x.slug===slug);
 if(!p)notFound();
 const Study=p.study;
 return <main id="main" tabIndex={-1} className="wrap study"><Link className="back-link" href="/#work">Back to selected work</Link>
  <header className="study-header"><span className="eyebrow"><span/>{p.sample?'Sample concept':'Case study'} / {p.category}</span><h1>{p.title}</h1><p>{p.summary}</p>{p.role&&<p>Role: {p.role}</p>}<ul className="tags">{p.stack.map(x=><li key={x}>{x}</li>)}</ul></header>
  <figure className="study-art"><Image src={p.art} alt={p.alt} width={800} height={440} priority/><figcaption>{p.sample?'Concept illustration. Not a production screenshot.':p.illustrated?'Portfolio illustration. Not a production screenshot.':p.alt}</figcaption></figure>
  <article className="prose"><Study/></article>
  <div className="study-links">{p.demo&&<a href={p.demo}>Live demo</a>}{p.repository&&<a href={p.repository}>Source repository</a>}<Link className="back-link" href="/#work">Back to selected work</Link></div>
 </main>;
}
