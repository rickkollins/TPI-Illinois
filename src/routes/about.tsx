import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, HtmlContent } from '@/components/site-shell';
import content from '@/lib/site-content.json';
import { pageMeta } from '@/lib/page-meta';
export const Route=createFileRoute('/about')({head:()=>pageMeta('About Us','Meet the team at The Parenting Institute, providing clinical expertise, parenting support, and therapeutic services for families.'),component:About});
function About(){return <><PageIntro title="Meet our team" eyebrow="About us"/><div className="content-body">{content.team.map((p,i)=><article className="team-member" key={p.image}><img src={p.image} alt={(p.blocks[0]??'').split('</p>')[0]!.replace(/<[^>]+>/g,'').trim()} width="450" height="450" loading={i===0?'eager':'lazy'}/><div><h2>{(p.blocks[0]??'').split('</p>')[0]!.replace(/<[^>]+>/g,'').trim()}</h2>{(p.blocks[0]??'').includes('credential-lines')&&<HtmlContent html={(p.blocks[0]??'').slice((p.blocks[0]??'').indexOf('</p>')+4)} className='-mt-3 mb-4'/>}{p.blocks.slice(1).map((html,j)=><HtmlContent key={j} html={html} className={j===0&&p.blocks.length>2?'education':''}/>)}</div></article>)}</div></>}
