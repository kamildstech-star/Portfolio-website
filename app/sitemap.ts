export const dynamic='force-static';
import type {MetadataRoute} from 'next';
import {indexable,siteOrigin} from '@/content/portfolio';
import {projects} from '@/content/projects';
export default function sitemap():MetadataRoute.Sitemap {
 if(!indexable||!siteOrigin)return [];
 return ['/',...projects.map(x=>'/projects/'+x.slug)].map(path=>({url:new URL(path,siteOrigin).href}));
}
