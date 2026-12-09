import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, HtmlContent, LocationMap, mapsUrl } from '@/components/site-shell';
import content from '@/lib/site-content.json';
import { pageMeta } from '@/lib/page-meta';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
export const Route=createFileRoute('/office-move')({head:()=>pageMeta('Office Move','The Parenting Institute has moved to 600 Hart Road, Suite 350, Barrington, IL 60010. Review the updated location before your appointment.'),component:OfficeMove});
function OfficeMove(){return <><PageIntro title="We have moved" eyebrow="Office information"/><div className="content-body"><HtmlContent html={content.announcement}/><div className="my-8"><Button variant="pill" asChild><a href={mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight/></a></Button></div><LocationMap/></div></>}
