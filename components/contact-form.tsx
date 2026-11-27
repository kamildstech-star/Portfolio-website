'use client';
import {useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {Button} from './ui/button';
type Field='name'|'email'|'message';
type State='idle'|'pending'|'validation'|'error'|'unavailable'|'accepted';
const message:Record<State,string>={idle:'',pending:'Submitting your message…',validation:'Please check the highlighted fields.',error:'Your message could not be submitted. Please try again.',unavailable:'The contact form is temporarily unavailable.',accepted:'Thanks. Your message was accepted for sending.'};
const definitions=[{field:'name',label:'Name',hint:'Jane Smith',autocomplete:'name',min:2,max:80},{field:'email',label:'Email',hint:'jane@example.com',autocomplete:'email',min:1,max:254},{field:'message',label:'Message',hint:'Tell me a little about what you’re working on…',autocomplete:undefined,min:20,max:2500}] as const;
export function ContactForm({configured,email}:{configured:boolean;email?:string}){
 const [status,setStatus]=useState<State>(configured?'idle':'unavailable');
 const [errors,setErrors]=useState<Partial<Record<Field,string[]>>>({});
 const pending=useRef(false);
 const formRef=useRef<HTMLFormElement>(null);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(pending.current||!configured)return;
  pending.current=true; setErrors({});setStatus('pending');
  const form=e.currentTarget, data=Object.fromEntries(new FormData(form));
  try{
   const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15_000)});
   const payload=await response.json();
   if(response.status===202&&payload.status==='accepted'){setStatus('accepted');form.reset();}
   else if(payload.status==='validation'){
    const next=payload.fields??{};setErrors(next);setStatus('validation');
    const first=definitions.find(x=>next[x.field]?.length)?.field;
    if(first)requestAnimationFrame(()=>formRef.current?.querySelector<HTMLElement>('#contact-'+first)?.focus());
   }else if(response.status===503){setStatus('unavailable');}
   else{setStatus('error');}
  }catch{setStatus('error');}finally{pending.current=false;}
 }
 return <form className="contact-form" ref={formRef} onSubmit={submit} aria-label="Send a message" aria-busy={status==='pending'}>
  <fieldset disabled={status==='unavailable'||status==='pending'}>
   <div className="form-grid">{definitions.map(({field,label,hint,autocomplete,min,max})=>{
    const id='contact-'+field,error=errors[field]?.[0];
    const common={id,name:field,placeholder:hint,required:true,minLength:min,maxLength:max,'aria-invalid':Boolean(error),'aria-describedby':error?id+'-error':undefined};
    return <div className={field==='message'?'field field-wide':'field'} key={field}><label htmlFor={id}>{label}</label>{field==='message'?<textarea {...common} rows={4}/>:<input {...common} type={field==='email'?'email':'text'} autoComplete={autocomplete}/>}
    {error&&<small className="field-error" id={id+'-error'}>{error}</small>}</div>;
   })}</div>
   <div hidden aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div>
   <Button type="submit">{status==='pending'?'Submitting…':'Send message'}</Button>
  </fieldset>
  <p className="form-status" data-state={status} role="status" aria-live="polite">{message[status]}{status==='unavailable'&&email&&<> <a href={'mailto:'+email}>Email me instead.</a></>}</p>
 </form>;
}
