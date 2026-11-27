'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {Menu,X} from 'lucide-react';
const links=[['Work','work'],['Capabilities','skills'],['About','about'],['Experience','experience'],['Contact','contact']];
export function Navigation({name}:{name:string}){
 const [open,setOpen]=useState(false);
 const trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  if(!open)return;
  const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus();}};
  window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);
 },[open]);
 return <header className="header"><div className="wrap header-inner">
  <Link href="/" className="logo" onClick={()=>setOpen(false)}>{name}<span>.</span></Link>
  <nav aria-label="Main navigation" className="desktop-nav">{links.map(([label,id])=><Link key={id} href={'/#'+id}>{label}</Link>)}</nav>
  <button ref={trigger} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-nav" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)}>{open?<X aria-hidden/>:<Menu aria-hidden/>}</button>
  <nav id="mobile-nav" aria-label="Mobile navigation" className="mobile-nav" data-open={open} inert={!open}><div>{links.map(([label,id])=><Link key={id} href={'/#'+id} onClick={()=>setOpen(false)}>{label}</Link>)}</div></nav>
  <Link className="nav-cta button button-primary" href="/#contact">Get in touch</Link>
 </div></header>;
}
