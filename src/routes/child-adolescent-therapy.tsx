import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { Phone } from 'lucide-react';
import { PageIntro } from '@/components/site-shell';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { pageMeta } from '@/lib/page-meta';
import familyImg from '@/assets/family-portrait.webp';
import violetaImg from '@/assets/violeta-picture.png';

export const Route = createFileRoute('/child-adolescent-therapy')({
  head: () => pageMeta('Child & Adolescent Therapy', 'Outpatient therapy for children and adolescents ages 5–17 in Barrington, looking at home, school, relationships, and major life changes.'),
  component: ChildTherapy,
});

const tel = 'tel:+18474830800;ext=102';
const noticing: [string, string][] = [
  ['Worry seems to be taking up more space.', 'Sometimes worry, stress, or uncertainty begins affecting more parts of everyday life.'],
  ['School has become harder to navigate.', 'Stress, routines, peer experiences, or changes in engagement can become part of the concern.'],
  ['Big emotions feel harder to manage.', 'A young person may be having more difficulty managing emotions, frustration, or changes around them.'],
  ['Friendships or confidence feel different.', 'Peer relationships, belonging, self-esteem, and social experiences may be part of what a family is noticing.'],
  ['A major change is affecting everyday life.', 'Grief, divorce, separation, family conflict, or another major transition can affect a young person in different ways.'],
];
const approach: [string, string, string][] = [
  ['Understand', 'Begin with the whole picture.', 'The clinician explores what brought your family in and what may be happening across home, school, relationships, and current life changes.'],
  ['Listen', 'Make room for both perspectives.', "Caregiver input and the young person's own experience help inform the assessment. The clinician meets with the young person in a developmentally appropriate way."],
  ['Determine direction', 'Choose an appropriate next step.', "The clinician considers the young person's needs and whether therapy at TPI is a good fit. Another assessment, consultation, or referral may be recommended."],
  ['Build from there', 'Shape care around the individual.', "When treatment at TPI is appropriate, the clinician plans therapy, caregiver involvement, and any family participation around the young person's needs."],
];
const team = [
  { img: '/__l5e/assets-v1/085cc1a1-722d-4f04-9de7-73fe23c9b6b9/DavidFinn-450x450-1.png', role: 'Practice team', name: 'David Finn, PSY.D.', sub: 'Clinical and forensic psychology', lead: 'Experience with complex families.', body: ['Dr. Finn founded Associates in Human Development Counseling in 2000. His background spans clinical and forensic psychology, including extensive work with complex family and court-involved matters.'] },
  { img: violetaImg, role: 'Main program therapist', name: 'Violeta Suarez Hidalgo, M.A., L.P.C.', sub: 'Counseling under supervision', lead: 'Understanding starts with listening.', body: ["Violeta holds a master's degree in forensic psychology and provides counseling in English and Spanish. Her work with individuals and families includes complex relationships and significant life transitions.", "Her approach begins with the caregiver's perspective and a developmentally appropriate assessment of the young person."] },
  { img: '/__l5e/assets-v1/c5146d56-37de-4f2f-8ca6-707afab5235d/MarkHagler-450x450.jpg', role: 'Practice team', name: 'Mark Hagler, L.C.P.C., L.S.O.E., L.S.O.T.P', sub: 'Licensed Clinical Professional Counselor · Licensed Sexual Offender Evaluator · Licensed Sexual Offender Treatment Provider', lead: 'A warm, direct approach.', body: ['Mark has been a Licensed Clinical Professional Counselor since 2001. His experience spans therapeutic schools, hospital care, and community mental health settings.', "His work combines clear communication with attention to each person's needs and therapeutic goals."] },
];
const steps: [string, string][] = [
  ['Reach out', 'Call TPI and let us know you are asking about child or adolescent therapy.'],
  ['Learn what comes next', 'A team member explains how to begin intake, including the information and forms needed for the next step.'],
  ['Understand the young person', "The assessment includes the caregiver's perspective and a developmentally appropriate meeting with the young person."],
  ['Determine the right next step', 'The clinician considers whether outpatient care at TPI is appropriate and recommends treatment, further assessment, or another next step.'],
];
const picture: [string, string][] = [
  ['Home', 'Family relationships, changes at home, routines, and major life transitions can all be part of what a young person is experiencing.'],
  ['School', 'School stress, routines, peer experiences, and changes in day-to-day functioning may be important parts of the larger picture.'],
  ['Relationships', 'Friendships, belonging, conflict, and connection with others can shape how a young person experiences everyday life.'],
];
const perspectives: [string, string][] = [
  ['Your perspective matters', 'You can share what you are noticing at home, at school, and in relationships, along with the concerns that brought you in.'],
  ['The young person has a voice', 'The clinician meets with children and adolescents in a developmentally appropriate way, giving their experiences and perspectives a place in the assessment.'],
  ['The clinician helps define the balance', 'The clinician discusses caregiver participation, communication, and privacy expectations with the family based on the individual case.'],
];
const faqs: [string, string][] = [
  ['How do I know whether therapy might be appropriate?', "You can start by sharing what you are noticing. A clinician considers the concerns, the young person's needs, and whether outpatient therapy at TPI may be an appropriate fit."],
  ['How are parents or caregivers involved?', "Caregiver involvement is planned with the treating clinician based on the young person's age, needs, circumstances, and treatment goals. Family sessions may be included when clinically appropriate."],
  ['Will I know what my child talks about in therapy?', "At the beginning of care, the clinician discusses caregiver communication, participation, and the young person's privacy based on the individual case. You can ask how information will be shared as part of that conversation."],
  ['Is telehealth available?', 'Telehealth may be considered when it is clinically appropriate, permitted, and available for the individual young person. The treating clinician determines whether it is an appropriate option.'],
  ['What if TPI is not the right fit?', 'If the clinician determines that another service, specialist, or level of care would be more appropriate, they may recommend another next step.'],
];

function CallButton() {
  return <Button asChild variant="pill" size="lg"><a href={tel} className="cat-call"><Phone /> Call (847) 483-0800, ext. 102</a></Button>;
}

function Num({ n }: { n: number }) { return <span className="cat-num">{String(n).padStart(2, '0')}</span>; }

function ChildTherapy() {
  const [tab, setTab] = useState(0);
  return <>
    <PageIntro eyebrow="Child & Adolescent Therapy" title="It helps to look at the whole picture." description="Outpatient therapy for children and adolescents ages 5–17, with care that looks at your child holistically and considers their home, school, relationships, community, and major life changes." />
    <div className="content-body">
      <section className="service-detail"><h2>Getting<br />started</h2><div className="prose"><img className="cat-hero" src={familyImg} alt="A multi-generational family standing together" width="600" height="337" /><CallButton /></div></section>

      <section className="service-detail"><h2>What are you noticing?</h2><div className="prose"><p>Sometimes the first sign that a young person may need support is simply that something has changed.</p>
        <ol className="cat-list">{noticing.map(([t, d], i) => <li key={t} className="cat-item reveal" style={{ animationDelay: `${i * 80}ms` }}><Num n={i + 1} /><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol></div></section>

      <section className="service-detail"><h2>Our<br />approach</h2><div className="prose"><ol className="cat-list">{approach.map(([t, s, d], i) => <li key={t} className="cat-item"><Num n={i + 1} /><div><h3>{t}</h3><p><strong>{s}</strong></p><p>{d}</p></div></li>)}</ol></div></section>

      <section className="service-detail"><h2>Practice<br />team</h2><div>{team.map(m => <div key={m.name} className="cat-member"><img src={m.img} alt={m.name} loading="lazy" /><div className="prose"><div className="eyebrow">{m.role}</div><h3>{m.name}</h3><p><em>{m.sub}</em></p><p><strong>{m.lead}</strong></p>{m.body.map(b => <p key={b}>{b}</p>)}</div></div>)}<div className="prose"><Link to="/about">More about our practice →</Link></div></div></section>

      <section className="service-detail"><h2>How to<br />begin</h2><div className="prose"><ol className="cat-list">{steps.map(([t, d], i) => <li key={t} className="cat-item"><Num n={i + 1} /><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol></div></section>

      <section className="service-detail"><h2>The young person</h2><div className="prose">
        <div className="nav-pills cat-tabs" role="tablist">{picture.map(([t], i) => <button key={t} role="tab" aria-selected={tab === i} data-status={tab === i ? 'active' : undefined} onClick={() => setTab(i)}>{t}</button>)}</div>
        <div key={tab} className="reveal" role="tabpanel"><div className="eyebrow">{String(tab + 1).padStart(2, '0')} / 03</div><h3>{picture[tab]?.[0]}</h3><p>{picture[tab]?.[1]}</p></div></div></section>

      <section className="service-detail"><h2>Understanding together</h2><div className="prose"><p>Two perspectives contribute to understanding: the caregiver's perspective and the young person's experience. Both help inform care.</p>
        <div className="cat-circles" aria-hidden="true"><span>Caregiver<br />perspective</span><span>Young person's<br />experience</span></div>
        {perspectives.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div></section>

      <section className="service-detail"><h2>A few things to know</h2><div className="prose">
        <dl className="cat-facts"><dt>Ages</dt><dd>Children and adolescents ages 5–17.</dd><dt>Where</dt><dd>In-person care in Barrington.</dd><dt>Telehealth</dt><dd>May be considered when clinically appropriate and available for the individual young person.</dd><dt>Getting started</dt><dd>Call <a href={tel}>(847) 483-0800, ext. 102</a> and ask about child or adolescent therapy.</dd></dl>
        <Accordion type="single" collapsible>{faqs.map(([q, a]) => <AccordionItem key={q} value={q}><AccordionTrigger className="cat-q">{q}</AccordionTrigger><AccordionContent><p>{a}</p></AccordionContent></AccordionItem>)}</Accordion></div></section>

      <section className="service-detail"><h2>Start with a conversation</h2><div className="prose"><h3>You don't have to have the whole picture figured out before you call.</h3><p>If something feels different and you are wondering whether therapy may help, start with a conversation.</p><CallButton /><p className="form-note" style={{ marginTop: 12 }}>Ask about child or adolescent therapy.</p></div></section>
    </div>
  </>;
}
