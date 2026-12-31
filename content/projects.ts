import TailorOS from './projects/tailoros.mdx';
import TokenGames from './projects/token-games.mdx';
import WebfixGuru from './projects/webfix-guru.mdx';
import type {ComponentType} from 'react';

export type Project = {
  slug:string; title:string; category:string; summary:string; stack:readonly string[];
  sample:boolean; art:string; alt:string; study:ComponentType; illustrated?:boolean; featured?:boolean;
  role?:string; demo?:string; repository?:string;
};
export const projects:readonly Project[]=[
  {slug:'tailoros',title:'TailorOS',category:'SaaS application',featured:true,summary:'A tailor management SaaS for a US client, built with React and Supabase. I did most of the application development, using Lovable in an AI-assisted workflow.',stack:['React.js','Supabase','Lovable'],sample:false,illustrated:true,art:'/tailoros-cover.svg',alt:'Illustrative TailorOS cover with garment measurements and an order checklist',study:TailorOS,role:'Primary application developer'},
  {slug:'token-games',title:'Token Games',category:'Frontend development',summary:'A gaming web application built with Vue.js on a Laravel and MySQL backend at DS Technologies. I was responsible for the frontend development.',stack:['Vue.js','Laravel','MySQL'],sample:false,illustrated:true,art:'/token-games-cover.svg',alt:'Illustrative Token Games cover with a graphic pattern and a game catalog layout',study:TokenGames,role:'Frontend developer'},
  {slug:'webfix-guru',title:'Webfix Guru',category:'Client management CMS',summary:'A client management system built with Nuxt.js, Laravel and MySQL that turns WhatsApp requests into assigned, tracked tasks. I built almost all of it, except the WhatsApp integration.',stack:['Nuxt.js','Laravel','MySQL'],sample:false,illustrated:true,art:'/webfix-cover.svg',alt:'Illustrative Webfix Guru cover with an incoming request queue and task statuses',study:WebfixGuru,role:'Primary developer — everything except the WhatsApp integration'},
];
