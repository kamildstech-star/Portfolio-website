import Signal from './projects/signal-desk.mdx';
import Ledger from './projects/ledger-and-loom.mdx';
import Relay from './projects/relay-room.mdx';
import type { ComponentType } from 'react';

export type Project = {
  slug:string; title:string; category:string; summary:string; stack:readonly string[];
  sample:boolean; art:string; alt:string; study:ComponentType;
  role?:string; demo?:string; repository?:string;
};
export const projects: readonly Project[] = [
  {slug:'signal-desk',title:'Signal Desk',category:'Operations dashboard',summary:'A proposed dashboard to help small teams spot what needs attention and see who’s on it.',stack:['React','TypeScript','PostgreSQL'],sample:true,art:'/signal.svg',alt:'Concept illustration of a dark operations dashboard with a mint activity chart and queue',study:Signal},
  {slug:'ledger-and-loom',title:'Ledger & Loom',category:'Commerce experience',summary:'A storefront concept that makes it easier to compare product variants and buy with confidence.',stack:['Next.js','Tailwind CSS','Commerce API'],sample:true,art:'/ledger.svg',alt:'Concept illustration of a warm editorial storefront with abstract textile product cards',study:Ledger},
  {slug:'relay-room',title:'Relay Room',category:'Collaboration tool',summary:'A shared workspace concept that keeps decisions, next steps, and handoffs together.',stack:['Vue','Laravel','SQL'],sample:true,art:'/relay.svg',alt:'Concept illustration of a purple collaboration board with three status columns and example task cards',study:Relay}
];
