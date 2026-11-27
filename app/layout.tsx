import type {Metadata} from 'next';
import '@fontsource-variable/geist';
import './globals.css';
import {indexable,portfolio,siteOrigin} from '@/content/portfolio';
import {Navigation} from '@/components/navigation';

export const metadata:Metadata={
 title:{default:portfolio.metadata.title,template:'%s | '+portfolio.name},
 description:portfolio.metadata.description,
 metadataBase:siteOrigin?new URL(siteOrigin):undefined,
 robots:{index:indexable,follow:indexable},
 openGraph:{siteName:portfolio.name+' · Portfolio',title:portfolio.metadata.title,description:portfolio.metadata.description,type:'website',...(siteOrigin?{images:[{url:'/share.png',width:1200,height:630,alt:portfolio.name+', '+portfolio.role}]}:{})},
 twitter:{card:siteOrigin?'summary_large_image':'summary',title:portfolio.metadata.title,description:portfolio.metadata.description,...(siteOrigin?{images:['/share.png']}:{})},
};
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><a href="#main" className="skip-link">Skip to content</a><Navigation name={portfolio.firstName}/>{children}<footer className="footer"><div className="wrap footer-inner"><span>© {new Date().getFullYear()} {portfolio.name}</span><div aria-label="Elsewhere">{portfolio.github&&<a href={portfolio.github}>GitHub</a>}{portfolio.linkedin&&<a href={portfolio.linkedin}>LinkedIn</a>}{portfolio.socials.map(x=><a key={x.url} href={x.url}>{x.label}</a>)}</div></div></footer></body></html>;
}
