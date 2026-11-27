type External = {label:string; url:string};
type SkillGroup = {title:string; items:readonly string[]; draft:boolean};
type Portfolio = {
  name:string; role:string; intro:string; bio:string; email?:string; github?:string;
  linkedin?:string; socials:readonly External[]; resume?:string; skills:readonly SkillGroup[];
  experience:readonly {role:string; organization:string; period:string; summary:string}[];
  availability?:string; siteUrl?:string; metadata:{ title:string; description:string };
};
export const portfolio: Portfolio = {
  name:'Kamil', role:'Full Stack Developer',
  intro:'I build for both sides of the stack, connecting the interface people use with the systems that make it work.',
  bio:'I’m Kamil, a full stack developer. My approach starts with what people need to get done, then traces that path through the UI, the API, and the data behind it. I like making the important states obvious: what’s loading, what went wrong, and what happens next.',
  github:'https://github.com/kamildstech-star', socials:[], experience:[],
  skills:[
    {title:'Frontend',items:['React','Vue'],draft:false},
    {title:'Backend',items:['Laravel'],draft:false},
    {title:'Data',items:['SQL','Schema design'],draft:true},
    {title:'Development tools',items:['Git','Automated testing'],draft:true},
  ],
  metadata:{title:'Kamil | Full Stack Developer',description:'Kamil’s full stack developer portfolio. Explore interface and system design through three clearly labeled concept case studies.'},
};
export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || portfolio.siteUrl;
export const indexable = Boolean(siteOrigin) && process.env.SITE_INDEXABLE === 'true' && process.env.VERCEL_ENV !== 'preview';
