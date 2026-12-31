type External = {label:string; url:string};
type SkillGroup = {title:string; items:readonly string[]; draft?:boolean};
type Portfolio = {
  name:string; firstName:string; role:string; intro:string; bio:string; location?:string; email?:string; phone?:{display:string; international:string};
  github?:string; linkedin?:string; socials:readonly External[]; resume?:string; skills:readonly SkillGroup[];
  experience:readonly {role:string; organization:string; period:string; summary:string}[];
  education:readonly {program:string; school:string; period:string}[];
  availability?:string; siteUrl?:string; metadata:{title:string; description:string};
};
export const portfolio: Portfolio = {
  name:'Kamil Shehzad', firstName:'Kamil', role:'Full Stack Developer', location:'Faisalabad, Pakistan',
  intro:'Full-stack developer with 3+ years of experience building responsive interfaces, integrating APIs, and maintaining web applications.',
  bio:'I’m a full-stack developer based in Faisalabad, Pakistan. I work across PHP and Laravel on the backend and React or Vue on the frontend. At DS Technologies, I’ve contributed to SaaS and web applications, developed responsive interfaces, and worked on API integrations and application maintenance.',
  email:'kamalshehzad857766@gmail.com', github:'https://github.com/kamildstech-star', linkedin:'https://www.linkedin.com/in/kamil-shehzad-570924263/',
  phone:{display:'+92-3041142642',international:'+923041142642'},
  resume:'/kamil-shehzad-resume.pdf', socials:[],
  experience:[
    {organization:'DS Technologies (Pvt.)',role:'Full Stack Developer',period:'Mar 2025 – Present',summary:'Contributed to SaaS and web applications including TailorOS and Token Games, with work across responsive frontend features, API integrations, and application maintenance. Used Claude, Codex, Antigravity, and Gemini Flash in AI-assisted development workflows.'},
    {organization:'Coding Flock',role:'PHP Laravel Developer',period:'Jun 2024 – Mar 2025',summary:'Developed and maintained Laravel features for Packetek and built custom, responsive layouts for other projects.'},
    {organization:'The Right Way Systems',role:'PHP Developer',period:'Apr 2023 – May 2024',summary:'Worked on dynamic web applications using core PHP, MySQL, and frontend technologies, with a focus on object-oriented programming and maintenance.'},
    {organization:'Seeraht Research Center',role:'React.js Intern',period:'Nov 2022 – Mar 2023',summary:'Supported website design and development of dynamic websites.'},
  ],
  education:[{program:'BS Computer Science',school:'GC University, Faisalabad',period:'2018–2022'}],
  skills:[
    {title:'Frontend',items:['React.js','Next.js','Vue.js','Nuxt.js','TypeScript','JavaScript','Tailwind CSS','HTML','CSS','Bootstrap','jQuery','AJAX']},
    {title:'Backend',items:['PHP','Laravel','OOP','MVC','REST API integration','Roles & permissions (RBAC)','WebSockets']},
    {title:'Database & services',items:['MySQL','Supabase']},
    {title:'Development tools',items:['Git','GitHub','Lovable','Claude','OpenAI Codex','Google Antigravity','Gemini Flash']},
  ],
  metadata:{title:'Kamil Shehzad | Full Stack Developer',description:'Kamil Shehzad is a full-stack developer working with Laravel, React, and Vue on SaaS applications, responsive interfaces, and API integrations.'},
};
export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || portfolio.siteUrl;
export const indexable = Boolean(siteOrigin) && process.env.SITE_INDEXABLE === 'true' && process.env.VERCEL_ENV !== 'preview';
