import { useEffect, useRef, useState } from "react";
import { certifications, domains, earlyExperience, education, experience, profile, projects, type Lang, type Project } from "./content";

const sections = [
  { id: "sobre", pt: "Sobre", en: "About" },
  { id: "experiencia", pt: "Experiência", en: "Experience" },
  { id: "projetos", pt: "Projetos", en: "Projects" },
  { id: "formacao", pt: "Formação", en: "Education" },
  { id: "contato", pt: "Contato", en: "Contact" },
];
const filters = [
  { id: "all", pt: "Todos", en: "All" },
  { id: "full", pt: "Full stack", en: "Full stack" },
  { id: "front", pt: "Frontend", en: "Frontend" },
  { id: "back", pt: "Backend", en: "Backend" },
  { id: "tools", pt: "Ferramentas", en: "Tools" },
];

function Icon({ name, size = 18 }: { name: "arrow" | "down" | "sun" | "moon" | "copy" | "check" | "menu" | "close" | "external" | "github"; size?: number }) {
  const paths = {
    arrow: <><path d="M4 12h15M12 5l7 7-7 7" /></>,
    down: <><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" /></>,
    moon: <path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z" />,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V4H4v12h4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    menu: <><path d="M4 8h16M4 16h16" /></>,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    external: <><path d="M6 18 18 6M8 6h10v10" /></>,
    github: <><path d="M9 19c-4 1.2-4-2-5-2.5M15 22v-3.5c0-1 .3-1.5-.5-2.1 3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5S18 2.6 15.5 4a12 12 0 0 0-7 0C6 2.6 5 3 5 3a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.5 10c0 5 3 6.2 6 6.5-.6.5-.6 1.3-.5 2.1V22" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function External({ href, children, className = "text-link" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<Icon name="external" size={16} /></a>;
}
function SectionTitle({ number, label, title, subtitle }: { number: string; label: string; title: string; subtitle?: string }) {
  return <div className="section-heading"><div className="eyebrow"><span>{number}</span><span className="mini-line"/>{label}</div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>;
}
function HeroTitle({ first, last }: { first: string; last: string }) {
  const [lensMap, setLensMap] = useState("");
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const canvas = document.createElement("canvas");
    const size = 256;
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const map = ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (x + 0.5 - size / 2) / (size / 2);
        const dy = (y + 0.5 - size / 2) / (size / 2);
        const r = Math.hypot(dx, dy);
        // Orbital refraction: radial bending plus a small tangential twist.
        const u = dx / Math.max(r, 0.001);
        const v = dy / Math.max(r, 0.001);
        const strength = Math.exp(-Math.pow((r - 0.49) / 0.25, 2)) * Math.max(0, 1 - r) * 1.6;
        const twist = strength * 0.38;
        const offset = 4 * (y * size + x);
        map.data[offset] = Math.round(128 - 115 * (u * strength - v * twist));
        map.data[offset + 1] = Math.round(128 - 115 * (v * strength + u * twist));
        map.data[offset + 2] = 128;
        map.data[offset + 3] = 255;
      }
    }
    ctx.putImageData(map, 0, 0);
    setLensMap(canvas.toDataURL("image/png"));
  }, []);
  const move = (event: React.PointerEvent<HTMLHeadingElement>) => {
    if (event.pointerType === "touch" || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const title = event.currentTarget;
    const rect = title.getBoundingClientRect();
    title.style.setProperty("--lens-x", (event.clientX - rect.left) + "px");
    title.style.setProperty("--lens-y", (event.clientY - rect.top) + "px");
    title.style.setProperty("--lens-title-width", rect.width + "px");
    title.dataset.lensActive = "true";
  };
  return <h1 className="hero-title" onPointerEnter={move} onPointerMove={move}
    onPointerLeave={(event) => { delete event.currentTarget.dataset.lensActive; }}
    onPointerCancel={(event) => { delete event.currentTarget.dataset.lensActive; }}>
    {first}<br/><em>{last}</em>
    <span className="title-lens" aria-hidden="true">
      {lensMap && <svg className="lens-filter" width="0" height="0" aria-hidden="true"><defs>
        <filter id="hero-gravity" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={lensMap} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale="36" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </defs></svg>}
      <span className="lens-glass"><span className="lens-field" style={lensMap ? { filter: "url(#hero-gravity)" } : undefined}>
        <span className="lens-copy">{first}<br/><em>{last}</em></span>
      </span></span>
      <span className="lens-horizon"/>
      <span className="lens-rim"/>
      <span className="lens-orbit"/>
    </span>
  </h1>;
}
function ProjectVisual({ project, lang }: { project: Project; lang: Lang }) {
  if (project.image) return <div className="project-visual image-visual"><img loading="lazy" src={"/static/images/"+project.image} alt={project.name}/><div className="image-caption"><span>PROJECT / {project.name}</span><Icon name="external" size={15}/></div></div>;
  if (project.visual==="civic") return <div className="project-visual civic-visual"><img loading="lazy" src="/static/images/reclame-cidade-logo.png" alt="Reclame Cidade"/><div className="visual-foot"><span>CIVIC TECH</span><span>{lang==="pt"?"Projeto autoral":"Independent project"}</span></div></div>;
  if(project.visual==="terminal") return <div className="project-visual terminal-visual" aria-hidden="true"><div className="terminal-window"><div className="terminal-bar"><i/><i/><i/><span>terminal</span></div><div className="terminal-body"><span className="terminal-comment"># React workflow</span><br/><span className="terminal-prompt">$</span> npm install rc-commands<br/><br/><span className="terminal-ok">✓</span> components<br/><span className="terminal-ok">✓</span> automation<br/><span className="terminal-ok">✓</span> consistent structure</div></div></div>;
  return <div className="project-visual code-visual" aria-hidden="true"><div className="code-panel"><span className="terminal-comment">{"{ REST API }"}</span><div><b>GET</b><span>/resources</span></div><div><b>POST</b><span>/resources</span></div><div><b>PATCH</b><span>/resources/:id</span></div><div><b>200</b><span>OK</span></div></div><div className="visual-foot"><span>API / DATA</span><span>{project.stack[0]}</span></div></div>;
}
function App() {
  const [lang, setLang] = useState<Lang>(() => localStorage.getItem("henrik-lang")==="en"?"en":"pt");
  const [dark,setDark] = useState(()=>localStorage.getItem("henrik-theme")==="dark");
  const [mobileMenu,setMobileMenu]=useState(false);
  const [selectedDomain,setSelectedDomain]=useState(0);
  const [filter,setFilter]=useState("all");
  const [openJobs,setOpenJobs]=useState<string[]>(["Intellux"]);
  const [showEarly,setShowEarly]=useState(false);
  const [currentProject,setCurrentProject]=useState<Project|null>(null);
  const [activeSection,setActiveSection]=useState("inicio");
  const [progress,setProgress]=useState(0);
  const [copied,setCopied]=useState(false);
  const dialogRef=useRef<HTMLDialogElement>(null);
  const copyTimer=useRef<number|undefined>(undefined);
  const say=(pt:string,en:string)=>lang==="pt"?pt:en;
  const cvHref=lang==="pt"?"/static/documents/curriculo-henrik.pdf":"/static/documents/resume-henrik.pdf";
  useEffect(()=>{ document.documentElement.lang=lang==="pt"?"pt-BR":"en"; localStorage.setItem("henrik-lang",lang); document.title=say("Henrik Santos | Desenvolvedor Full Stack","Henrik Santos | Full Stack Developer"); },[lang]);
  useEffect(()=>{document.documentElement.dataset.theme=dark?"dark":"light"; document.querySelector('meta[name="theme-color"]')?.setAttribute("content",dark?"#242925":"#f3f0e8"); localStorage.setItem("henrik-theme",dark?"dark":"light");},[dark]);
  useEffect(()=>{
    const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?Math.min(1,window.scrollY/max):0);const ids=["inicio",...sections.map(s=>s.id)];let id="inicio";for(const s of ids){const el=document.getElementById(s);if(el&&el.getBoundingClientRect().top<=150)id=s;}setActiveSection(id);};
    update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update);};
  },[]);
  useEffect(()=>{const dialog=dialogRef.current;if(currentProject&&dialog&&!dialog.open)dialog.showModal(); else if(!currentProject&&dialog?.open)dialog.close();},[currentProject]);
  useEffect(()=>()=>{if(copyTimer.current!==undefined)window.clearTimeout(copyTimer.current)},[]);
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(profile.email);setCopied(true);if(copyTimer.current)clearTimeout(copyTimer.current);copyTimer.current=window.setTimeout(()=>setCopied(false),2200);}catch{window.location.href="mailto:"+profile.email;}};
  const shown=projects.filter(p=>filter==="all"||p.category===filter).sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  const toggleJob=(company:string)=>setOpenJobs(prev=>prev.includes(company)?prev.filter(x=>x!==company):[...prev,company]);
  return <>
    <a className="skip-link" href="#main">{say("Pular para o conteúdo","Skip to content")}</a>
    <div className="scroll-meter" style={{transform:"scaleX("+progress+")"}} aria-hidden="true"/>
    <header className="site-header"><div className="header-inner">
      <a href="#inicio" className="brand" aria-label="Henrik Santos"><span className="brand-icon">hs<span>.</span></span><span className="brand-name">Henrik<span> Santos</span></span></a>
      <nav className={"nav "+(mobileMenu?"open":"")} aria-label={say("Navegação principal","Main navigation")}>
        {sections.map(s=><a key={s.id} href={"#"+s.id} className={activeSection===s.id?"active":""} onClick={()=>setMobileMenu(false)}>{s[lang]}</a>)}
      </nav>
      <div className="header-controls">
        <button className="language-btn" type="button" onClick={()=>setLang(lang==="pt"?"en":"pt")} aria-label={say("Alterar idioma para inglês","Switch to Portuguese")}><span className={lang==="pt"?"selected-language":""}>PT</span><i>/</i><span className={lang==="en"?"selected-language":""}>EN</span></button>
        <button className="icon-button theme-btn" type="button" onClick={()=>setDark(!dark)} aria-label={say(dark?"Ativar tema claro":"Ativar tema escuro",dark?"Enable light theme":"Enable dark theme")}><Icon name={dark?"sun":"moon"}/></button>
        <button className="icon-button menu-button" type="button" aria-expanded={mobileMenu} aria-label={say("Abrir menu","Open menu")} onClick={()=>setMobileMenu(!mobileMenu)}><Icon name={mobileMenu?"close":"menu"} /></button>
      </div>
    </div></header>
    <main id="main" className="page">
      <section id="inicio" className="hero wrap">
        <div className="hero-text">
          <div className="eyebrow hero-kicker"><i className="status-dot"/>{say("DESENVOLVEDOR FULL STACK · BRASIL","FULL STACK DEVELOPER · BRAZIL")}</div>
          <HeroTitle first={say("Software com","Software with")} last={say("propósito.","purpose.")}/>
          <p className="hero-intro">{say("Olá, sou Henrik Santos. Construo aplicações, APIs e produtos digitais que tornam processos complexos mais simples.","Hi, I'm Henrik Santos. I build applications, APIs and digital products that make complex processes simpler.")}</p>
          <div className="hero-actions"><a className="button primary" href="#projetos">{say("Conheça meu trabalho","Explore my work")}<Icon name="arrow"/></a><a className="button secondary" href={cvHref} download>{say("Currículo","Résumé")}<Icon name="down"/></a></div>
          <div className="hero-meta"><span>{say("Atualmente","Currently")} <strong>Intellux</strong></span><span className="meta-divider"/><span>{say("Fundador","Founder")} <strong>Reclame Cidade</strong></span></div>
        </div>
        <div className="hero-bottom"><span>01 / 06</span><a href="#sobre">{say("Role para explorar","Scroll to explore")} <span>↓</span></a><span>{say("Pindamonhangaba, São Paulo","São Paulo, Brazil")}</span></div>
      </section>

      <section id="sobre" className="wrap section about-section"><SectionTitle number="01" label={say("PERFIL","PROFILE")} title={say("Engenharia com intenção.","Engineering with intention.")}/>
        <div className="about-layout"><div className="about-copy"><p className="lead">{say("Trabalho na interseção entre produto, engenharia de software e infraestrutura.","I work at the intersection of product, software engineering and infrastructure.")}</p><p>{say("Na Intellux, desenvolvo uma plataforma de marketing digital com múltiplas redes sociais, automações e IA generativa para texto, imagem e áudio. Também sou fundador do Reclame Cidade, uma plataforma cívica que conecta cidadãos e demandas de serviços públicos.","At Intellux, I develop a digital marketing platform with multiple social networks, automation and generative AI for text, image and audio. I also founded Reclame Cidade, a civic platform connecting citizens and public-service issues.")}</p><p>{say("Gosto de entender o sistema por inteiro: da experiência do usuário e das regras de negócio à modelagem de dados, integrações e implantação.","I enjoy understanding systems end to end: from user experience and business logic to data modelling, integrations and deployment.")}</p><div className="text-links"><External href={profile.linkedin}>LinkedIn</External><External href={profile.github}>GitHub</External></div></div>
          <div className="expertise-grid">{domains.map((domain,i)=><button type="button" key={domain.number} onClick={()=>setSelectedDomain(i)} className={"expertise-card "+(selectedDomain===i?"selected":"")} aria-pressed={selectedDomain===i}><span className="eyebrow">{domain.number} / {say("ÁREA","AREA")}</span><strong>{domain.name[lang]}</strong><p>{domain.description[lang]}</p><span className="skill-list">{domain.stack.slice(0,3).join(" · ")}</span></button>)}</div></div>
        <div className="stack-detail" aria-live="polite"><span className="eyebrow">{say("TECNOLOGIAS /","TECHNOLOGIES /")} {domains[selectedDomain].number}</span><div className="chips">{domains[selectedDomain].stack.map(s=><span key={s}>{s}</span>)}</div></div>
      </section>

      <section id="experiencia" className="wrap section"><SectionTitle number="02" label={say("TRAJETÓRIA","CAREER")} title={say("Onde construí.","Where I've built.")} subtitle={say("Uma trajetória de produtos, plataformas e desenvolvimento de ponta a ponta.","A journey across products, platforms and end-to-end development.")}/>
        <div className="timeline">{experience.map((job,i)=>{const opened=openJobs.includes(job.company);return <article key={job.company} className={"job "+(opened?"job-open":"")}><button type="button" className="job-header" aria-expanded={opened} aria-controls={"job-"+i} onClick={()=>toggleJob(job.company)}><span className="job-date">{job.period[lang]}{job.current&&<i className="status-dot"/>}</span><span className="job-heading"><strong>{job.company}</strong><span>{job.role[lang]}</span></span><span className="job-type">{job.type[lang]}</span><span className="plus">{opened?"−":"+"}</span></button><div id={"job-"+i} className="job-content" hidden={!opened}><p className="job-summary">{job.summary[lang]}</p><ul>{job.details.map((d,index)=><li key={index}>{d[lang]}</li>)}</ul><div className="chips">{job.stack.map(s=><span key={s}>{s}</span>)}</div>{job.url&&<External href={job.url}>{say("Conheça a plataforma","Explore platform")}</External>}</div></article>})}</div>
        <button className="early-button" type="button" onClick={()=>setShowEarly(!showEarly)} aria-expanded={showEarly}>{say("Experiências anteriores à tecnologia","Earlier professional experience")}<span>{showEarly?"−":"+"}</span></button>
        {showEarly&&<div className="early-jobs">{earlyExperience.map(job=><div key={job.company}><strong>{job.company}</strong><span>{job.role[lang]}</span><small>{job.period[lang]}</small></div>)}</div>}
      </section>

      <section id="projetos" className="wrap section"><SectionTitle number="03" label={say("TRABALHOS","WORK")} title={say("Ideias que ganharam forma.","Ideas brought to life.")} subtitle={say("Projetos autorais, experiências técnicas e estudos. Explore por área.","Independent products, technical experiments and studies. Explore by area.")}/>
        <div className="project-controls"><div className="filters" role="group" aria-label={say("Filtros de projetos","Project filters")}>{filters.map(f=><button type="button" key={f.id} aria-pressed={filter===f.id} onClick={()=>setFilter(f.id)} className={filter===f.id?"selected":""}>{f[lang]}</button>)}</div><span className="result-count" aria-live="polite">{String(shown.length).padStart(2,"0")} {say("projetos","projects")}</span></div>
        <div className="project-grid">{shown.map(p=><article className="project-card" key={p.id}><button className="project-open" type="button" onClick={()=>setCurrentProject(p)} aria-label={say("Ver detalhes de ","View details for ")+p.name}><ProjectVisual project={p} lang={lang}/></button><div className="project-info"><div className="project-topline"><span className="eyebrow">{filters.find(f=>f.id===p.category)?.[lang]}</span><button className="circle-arrow" type="button" onClick={()=>setCurrentProject(p)} aria-label={say("Detalhes de ","Details for ")+p.name}><Icon name="external"/></button></div><h3>{p.name}</h3><p>{p.summary[lang]}</p><div className="chips">{p.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div></div><div className="project-links">{p.url&&<External href={p.url}>{say("Visitar","Visit")}</External>}{p.repo&&<External href={p.repo}>{say("Código","Code")}</External>}<button className="text-link" type="button" onClick={()=>setCurrentProject(p)}>{say("Detalhes","Details")}<Icon name="arrow" size={14}/></button></div></article>)}</div>
        <div className="all-repos"><External href={profile.github+"?tab=repositories"}>{say("Todos os repositórios no GitHub","All repositories on GitHub")}</External></div>
      </section>

      <section id="formacao" className="wrap section"><SectionTitle number="04" label={say("APRENDIZADO","LEARNING")} title={say("Evolução contínua.","Always learning.")}/>
        <div className="education-layout"><div><h3 className="small-heading">{say("Formação acadêmica","Education")}</h3>{education.map(item=><article className="education-item" key={item.place}><span className="eyebrow">{item.period}</span><strong>{item.title[lang]}</strong><p>{item.place} · {item.detail[lang]}</p></article>)}</div><div><h3 className="small-heading">{say("Certificações selecionadas","Selected certifications")}</h3>{certifications.map(c=><article className="cert-item" key={c.provider+c.title}><div><strong>{typeof c.title==="string"?c.title:c.title[lang]}</strong><p>{c.provider} · {typeof c.date==="string"?c.date:c.date[lang]}</p></div>{c.link&&<External href={c.link}>{c.provider==="Google"?say("Perfil de credenciais","Credential profile"):say("Credencial","Credential")}</External>}</article>)}</div></div>
      </section>

      <section id="contato" className="wrap section contact-section"><div className="contact-panel"><div><div className="eyebrow"><span>05</span><span className="mini-line"/>{say("CONTATO","CONTACT")}</div><h2>{say("Vamos conversar.","Let's talk.")}</h2><p>{say("Projetos, tecnologia e boas ideias. Me encontre pelos canais abaixo.","Projects, technology and good ideas. Reach me through the channels below.")}</p></div><div className="contact-actions"><button type="button" className="email-button" onClick={copyEmail}><span><small>{say("E-MAIL","EMAIL")}</small><strong>{profile.email}</strong></span><Icon name={copied?"check":"copy"}/></button><span className="copy-feedback" role="status">{copied?say("E-mail copiado.","Email copied."):"\u00a0"}</span><div className="contact-links"><a className="button primary" href={"mailto:"+profile.email}>{say("Enviar e-mail","Send email")}<Icon name="arrow"/></a><a className="button secondary" href={cvHref} download>{say("Baixar currículo","Download résumé")}<Icon name="down"/></a></div><div className="text-links"><External href={profile.linkedin}>LinkedIn</External><External href={profile.github}>GitHub</External></div></div></div></section>
    </main>
    <footer className="wrap footer"><div><a className="brand-icon" href="#inicio" aria-label={say("Voltar ao topo","Back to top")}>hs<span>.</span></a><span>© {new Date().getFullYear()} Henrik Santos</span></div><a href="#inicio">{say("Voltar ao topo","Back to top")} ↑</a></footer>
    <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onClose={()=>setCurrentProject(null)} onClick={e=>{if(e.target===dialogRef.current)setCurrentProject(null)}}>
      {currentProject&&<div className="dialog-inner"><div className="dialog-heading"><span className="eyebrow">{filters.find(f=>f.id===currentProject.category)?.[lang]}</span><button type="button" className="icon-button" onClick={()=>setCurrentProject(null)} aria-label={say("Fechar","Close")}><Icon name="close"/></button></div><ProjectVisual project={currentProject} lang={lang}/><h2 id="project-dialog-title">{currentProject.name}</h2><p>{currentProject.detail[lang]}</p><div className="chips">{currentProject.stack.map(s=><span key={s}>{s}</span>)}</div><div className="dialog-actions">{currentProject.url&&<External className="button primary" href={currentProject.url}>{say("Visitar projeto","Visit project")}</External>}{currentProject.repo&&<External className="button secondary" href={currentProject.repo}>{say("Ver código","See code")}</External>}</div></div>}
    </dialog>
  </>;
}

export default App;
