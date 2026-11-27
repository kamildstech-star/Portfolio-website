import Link from 'next/link';
import {Button} from '@/components/ui/button';
export default function NotFound(){return <main id="main" tabIndex={-1} className="wrap not-found"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>This page isn’t here.</h1><p>The project may have moved. You can find everything currently featured in the work section.</p><Button asChild><Link href="/#work">Browse selected work</Link></Button></main>;}
