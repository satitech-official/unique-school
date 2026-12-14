import type { MetadataRoute } from "next";
const routes=['','about','contact','gallery','sports','admission','academics','student-life','facilities','faq','news','events','notices','achievements','faculty','transport','downloads','mandatory-disclosure','privacy-policy'];
export default function sitemap():MetadataRoute.Sitemap{return routes.map((route,i)=>({url:`https://unique-school-preview.vercel.app/${route}`,lastModified:new Date(),changeFrequency:i?'monthly':'weekly',priority:i?0.7:1}))}
