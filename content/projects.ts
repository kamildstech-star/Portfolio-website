import TailorOS from './projects/tailoros.mdx';
import TokenGames from './projects/token-games.mdx';
import WebfixGuru from './projects/webfix-guru.mdx';
import PacketekNyc from './projects/packetek-nyc.mdx';
import type {ComponentType} from 'react';

export type Project = {
  slug:string; title:string; category:string; summary:string; stack:readonly string[];
  sample:boolean; art:string; alt:string; study:ComponentType; illustrated?:boolean; featured?:boolean;
  role?:string; demo?:string; repository?:string;
};
export const projects:readonly Project[]=[
  {slug:'tailoros',title:'TailorOS',category:'SaaS application',featured:true,summary:'A made-to-measure tailoring SaaS for a US client: a guided garment configurator with variants, measurements and body analysis, subscription plans, and a full admin panel for orders, factories, products and billing. Built with React and Supabase — I did most of the development, using Lovable.',stack:['React.js','Supabase','Lovable'],sample:false,art:'/tailoros-mockup.jpg',alt:'TailorOS mockup showing garment selection, admin dashboard, orders, trouser variants and subscription plan, with customer names blurred',study:TailorOS,role:'Primary application developer'},
  {slug:'token-games',title:'Token Games',category:'Frontend development',summary:'A gaming web application built with Vue.js on a Laravel and MySQL backend at DS Technologies. I was responsible for the frontend development.',stack:['Vue.js','Laravel','MySQL'],sample:false,illustrated:true,art:'/token-games-cover.svg',alt:'Illustrative Token Games cover with a graphic pattern and a game catalog layout',study:TokenGames,role:'Frontend developer'},
  {slug:'webfix-guru',title:'Web Fix Guru',category:'Service delivery OS',summary:'A service delivery system built with Nuxt.js, Laravel and MySQL: WhatsApp requests go through triage, approval and billing gates into a tracked task board, with client wallets, SLA monitoring and granular roles. I built almost all of it, except the WhatsApp integration.',stack:['Nuxt.js','Laravel','MySQL','WebSockets'],sample:false,art:'/webfix-guru-mockup.jpg',alt:'Web Fix Guru multi-screen mockup showing the task operations board, triage workspace, operations dashboard, projects, clients and roles screens, with client data blurred',study:WebfixGuru,role:'Primary developer — everything except the WhatsApp integration'},
  {slug:'packetek-nyc',title:'Packetek NYC',category:'Medical logistics',summary:'A medical logistics platform for New York — same-day prescription delivery with real-time tracking and live support, built in core PHP with MVC and OOP. I collaborated with the CodingFlock team on both frontend and backend.',stack:['Core PHP','MVC','OOP'],sample:false,art:'/packetek-nyc-mockup.jpg',alt:'Packetek NYC laptop mockup showing the same-day prescription delivery website',study:PacketekNyc,role:'Full-stack developer — frontend and backend, with the CodingFlock team'},
];
