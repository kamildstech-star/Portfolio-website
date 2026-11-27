'use client';
import { motion, useReducedMotion } from 'motion/react';
import type {ReactNode} from 'react';
export function Entrance({children,delay=0,className}:{children:ReactNode;delay?:number;className?:string}){
 const reduce=useReducedMotion();
 return <motion.div className={className} initial={false} animate={reduce?undefined:{y:[9,0],opacity:[.88,1]}} transition={{duration:.42,delay,ease:'easeOut'}}>{children}</motion.div>;
}
export function Reveal({children,className,...props}:{children:ReactNode;className?:string;"aria-hidden"?:boolean|"true"|"false"}){
 const reduce=useReducedMotion();
 return <motion.div className={className} {...props} initial={false} whileInView={reduce?undefined:{y:[10,0],opacity:[.9,1]}} viewport={{once:true,amount:.18}} transition={{duration:.42,ease:'easeOut'}}>{children}</motion.div>;
}
