import {z} from 'zod';
const schema=z.object({
 name:z.string().trim().min(2,'Enter at least 2 characters.').max(80,'Keep your name under 81 characters.').regex(/^[^\r\n]+$/,'Use a single line.'),
 email:z.email('Enter a valid email address.').max(254,'Enter a shorter email address.'),
 message:z.string().trim().min(20,'Enter at least 20 characters.').max(2500,'Keep your message under 2,501 characters.'),
 website:z.string().max(256).optional(),
}).strict();

type Message = {name:string;email:string;message:string};
export type Sender = (value:Message)=>Promise<boolean>;

export async function handleContact(request:Request,send?:Sender){
 const json=(status:number,body:object)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
 if(!request.headers.get('content-type')?.toLowerCase().startsWith('application/json'))return json(415,{status:'error'});
 let body:unknown;
 try{
  const reader=request.body?.getReader(); if(!reader)return json(400,{status:'error'});
  const decoder=new TextDecoder('utf-8',{fatal:true});
  let raw='',bytes=0;
  for(;;){
   const {done,value}=await reader.read(); if(done)break;
   bytes+=value.byteLength;
   if(bytes>16_384){await reader.cancel().catch(()=>{});return json(413,{status:'error'});}
   raw+=decoder.decode(value,{stream:true});
  }
  body=JSON.parse(raw+decoder.decode());
 }catch{return json(400,{status:'error'});}
 const parsed=schema.safeParse(body);
 if(!parsed.success)return json(400,{status:'validation',fields:parsed.error.flatten().fieldErrors});
 if(parsed.data.website)return json(400,{status:'error'});
 if(!send)return json(503,{status:'unavailable'});
 const {name,email,message}=parsed.data;
 try {
  if(await send({name,email,message}))return json(202,{status:'accepted'});
 }catch{}
 return json(502,{status:'error'});
}
