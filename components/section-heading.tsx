export function SectionHeading({label,title,description}:{label:string;title:string;description?:string}){
 return <div className="section-heading"><div className="eyebrow"><span/> {label}</div><h2 tabIndex={-1}>{title}</h2>{description&&<p>{description}</p>}</div>;
}
