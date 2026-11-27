'use client';

import {useRef,useState} from 'react';
import {Check,Copy,Mail} from 'lucide-react';
import {Button} from './ui/button';

export function ContactEmailActions({email}:{email:string}){
 const [state,setState]=useState<'idle'|'copied'|'manual'>('idle');
 const address=useRef<HTMLElement>(null);
 const compose=new URL('https://mail.google.com/mail/');
 compose.search=new URLSearchParams({view:'cm',fs:'1',to:email}).toString();

 async function copyEmail(){
  try{
   await navigator.clipboard.writeText(email);
   setState('copied');
  }catch{
   const selection=window.getSelection();
   if(selection&&address.current){
    const range=document.createRange();
    range.selectNodeContents(address.current);
    selection.removeAllRanges();
    selection.addRange(range);
   }
   setState('manual');
  }
 }

 return <div className="contact-primary">
  <div className="contact-actions">
   <Button asChild><a href={compose.href} target="_blank" rel="noopener noreferrer" aria-label="Open in Gmail (opens in a new tab)"><Mail size={17} aria-hidden/>Open in Gmail</a></Button>
   <Button type="button" variant="outline" onClick={copyEmail}>{state==='copied'?<Check size={16} aria-hidden/>:<Copy size={16} aria-hidden/>}Copy email</Button>
  </div>
  <p className="contact-address"><span ref={address}>{email}</span></p>
  <p className="contact-copy-status" role="status">{state==='copied'?'Email address copied.':state==='manual'?'Clipboard access is unavailable. You can copy the address above manually.':''}</p>
 </div>;
}
