import {Resend} from 'resend';
import {handleContact} from '@/lib/contact';
export const runtime='nodejs';

export async function POST(request:Request){
 const {RESEND_API_KEY:key,CONTACT_FROM_EMAIL:from,CONTACT_TO_EMAIL:to}=process.env;
 if(!key||!from||!to)return handleContact(request);
 return handleContact(request,async ({name,email,message})=>{
  const resend=new Resend(key);
  const result=await resend.emails.send({from,to,replyTo:email,subject:'New portfolio enquiry',text:['Name: '+name,'Email: '+email,'',message].join('\n')});
  return Boolean(result.data?.id && !result.error);
 });
}
