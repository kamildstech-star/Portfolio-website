export const dynamic='force-static';
import type {MetadataRoute} from 'next';
import {indexable,siteOrigin} from '@/content/portfolio';
export default function robots(): MetadataRoute.Robots {
 return {rules:{userAgent:'*',...(indexable?{allow:'/'}:{disallow:'/'})},...((indexable&&siteOrigin)?{sitemap:new URL('/sitemap.xml',siteOrigin).href}:{})};
}
