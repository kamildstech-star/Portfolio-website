import type {CSSProperties} from 'react';

const marks = [
 {id:'html', motion:['9px','-10px','15s','-3s','-14deg'], shape:<><path d="M5 3h22l-2 23-9 3-9-3Z"/><path d="M20 10h-8l-.4 5h6.8l-.5 6-2.9 1-3-1"/></>},
 {id:'css', motion:['-8px','10px','19s','-11s','12deg'], shape:<><path d="M5 3h22l-2 23-9 3-9-3Z"/><path d="M11.5 10h9l-4.9 5h4.2l-.6 6-3.2 1-4-1"/></>},
 {id:'js', motion:['8px','-11px','17s','-9s','8deg'], shape:<><rect x="4" y="4" width="24" height="24" rx="3"/><path d="M14 13v8a2.5 2.5 0 0 1-5 0m15-6c-.7-1.2-1.6-1.8-2.8-1.8-1.4 0-2.4.8-2.4 2 0 3 5.7 2 5.7 5.3 0 1.4-1.3 2.3-2.9 2.3-1.3 0-2.5-.6-3.2-1.7"/></>},
 {id:'bootstrap', motion:['9px','9px','21s','-5s','-10deg'], shape:<><path d="M8 5h16a3 3 0 0 1 3 3v3c0 2 1.3 3.5 3 4.2v1.6c-1.7.7-3 2.2-3 4.2v3a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-3c0-2-1.3-3.5-3-4.2v-1.6c1.7-.7 3-2.2 3-4.2V8a3 3 0 0 1 3-3Z"/><path d="M13 10.5h4a2.75 2.75 0 0 1 0 5.5h-4m0 5.5h5a2.75 2.75 0 0 0 0-5.5h-1M13 10.5v11"/></>},
 {id:'php', motion:['10px','-8px','18s','-6s','-9deg'], shape:<><ellipse cx="16" cy="16" rx="14.25" ry="10"/><text x="16.3" y="18.6" textAnchor="middle" fill="currentColor" stroke="none" fontSize="9.6" fontStyle="italic" fontWeight="750">php</text></>},
 {id:'laravel', motion:['-10px','-8px','16s','-8s','10deg'], shape:<path d="m3 6 6-3.4 6 3.4v13.5l6-3.5V9l5-2.9 5 2.9v7l-5 2.9v6.3l-11 6.2-12-6.8Zm0 0 6 3.5 6-3.5m-6 3.5V22l6 3.4 11-6.5m-11 .6 6 3.5m0-14 5 2.9 5-2.9m-5 2.9v7m-11 6.5v6"/>},
 {id:'lovable', motion:['7px','-10px','20s','-13s','12deg'], shape:<path fill="currentColor" stroke="none" d="M4 10.8a6.8 6.8 0 1 1 13.6 0V14h3.6a6.8 6.8 0 1 1 0 13.6H4Z"/>},
] as const;

export function HeroSkillOrnaments() {
 return <div className="hero-skill-field" aria-hidden="true">
  {marks.map(({id,motion:[dx,dy,speed,delay,tilt],shape})=>
   <span key={id} className={`hero-skill hero-skill--${id}`} style={{'--dx':dx,'--dy':dy,'--speed':speed,'--delay':delay,'--tilt':tilt} as CSSProperties}>
    <svg viewBox="0 0 32 32" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{shape}</svg>
   </span>
  )}
 </div>;
}
