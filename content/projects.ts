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
  {slug:'tailoros',title:'TailorOS',category:'SaaS application',featured:true,summary:'A tailor management application for a US client. Explore the order workflow and my role in application development at DS Technologies.',stack:['Tailor management','SaaS'],sample:false,illustrated:true,art:'/tailoros-cover.svg',alt:'Illustrative TailorOS cover with garment measurements and an order checklist',study:TailorOS,role:'Application development contributor'},
  {slug:'token-games',title:'Token Games',category:'Frontend development',summary:'A gaming-related web project at DS Technologies where I was responsible for frontend development.',stack:['Frontend development','Web application'],sample:false,illustrated:true,art:'/token-games-cover.svg',alt:'Illustrative Token Games cover with a graphic pattern and a game catalog layout',study:TokenGames,role:'Frontend development'},
  {slug:'webfix-guru',title:'Webfix Guru',category:'Client management CMS',summary:'A client management system for tracking requests from WhatsApp, assigning tasks, and following developer status.',stack:['WhatsApp','ClickUp','Task workflows'],sample:false,illustrated:true,art:'/webfix-cover.svg',alt:'Illustrative Webfix Guru cover with an incoming request queue and task statuses',study:WebfixGuru},
];
