import { useState } from 'react'
import { Link, NavLink, Route, Routes, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, BookOpen, Bot, Code2, Database, Github, Layers3, LockKeyhole, Menu, Network, Puzzle, Search, ShieldCheck, Sparkles, Terminal, UserRound, X } from 'lucide-react'

type Lang = 'en' | 'zh'
const copy: Record<Lang, any> = {
  en: {
    nav: ['Product', 'Architecture', 'Developers', 'Docs'],
    eyebrow: 'PERSONAL MEMORY INFRASTRUCTURE FOR AI AGENTS',
    lead: 'A memory layer for', accent: 'AI Agents.',
    sub: 'One persistent memory. Multiple agents. A shared understanding.',
    start: 'Get started', explore: 'Explore docs',
    fk: 'THE FOUNDATION', ft: 'One memory. A whole ecosystem.',
    fs: 'A shared foundation for the agents that work with you.',
    features: [
      ['Shared memory', 'Multiple local agents can access the same personal memory.'],
      ['Local-first', 'Your memory stays on your device, in a database you control.'],
      ['Scoped memory', 'Personal, Project, and Agent-private boundaries.'],
      ['Hybrid retrieval', 'Search with full text, vectors, or both.'],
      ['Memory formation', 'Turn incoming events into durable memories asynchronously.'],
      ['Open integration', 'Connect through HTTP API or MCP.']
    ],
    arch: 'ARCHITECTURE', at: 'A shared memory for your AI ecosystem',
    as: 'Independent agents. One common memory layer. No need to merge tools, sessions, or workflows.',
    learn: 'Explore architecture', dev: 'FOR DEVELOPERS',
    dt: 'Build with memory. Not around it.',
    ds: 'A Go-based local service with HTTP and MCP interfaces, designed to fit into the tools you already use.',
    quick: 'Quick start', docs: 'Documentation',
    footer: 'Open source. Local first. A more connected AI world.',
    local: 'Designed for one person, one computer, and one local memory space.',
    disclaimer: 'Hippora does not provide hosted accounts, team tenancy, or cloud synchronization.',
    pt: 'Memory that moves with your agents',
    ps: 'A persistent local memory foundation for the AI tools you choose to use.',
    art: 'One local foundation. Clear memory boundaries.',
    ars: 'A single-user model that keeps memory shared where it should be—and private where it must be.',
    dvt: 'A small surface area. Clear integration points.',
    dvs: 'Run Hippora as a local service and connect agents through stable interfaces.',
    doct: 'Start building with Hippora',
    docsSub: 'Run locally, connect your agents, and explore the interfaces.'
  },
  zh: {
    nav: ['产品', '架构', '开发者', '文档'],
    eyebrow: '面向 AI Agent 的个人记忆基础设施',
    lead: '为 AI Agent 构建', accent: '共享记忆层。',
    sub: '一份持久记忆。多个 Agent。一套共享认知。',
    start: '快速开始', explore: '浏览文档',
    fk: '核心能力', ft: '一份记忆，连接整个 Agent 生态。',
    fs: '为与你协作的多个 Agent 提供统一的记忆基础。',
    features: [
      ['共享记忆', '多个本地 Agent 可以访问同一份个人长期记忆。'],
      ['本地优先', '记忆保留在你自己的设备与数据库中。'],
      ['范围隔离', '支持 Personal、Project 与 Agent-private 边界。'],
      ['混合检索', '结合全文检索、向量检索，或两者一起使用。'],
      ['异步记忆形成', '将接入事件异步转化为长期记忆。'],
      ['开放集成', '通过 HTTP API 或 MCP 接入 Agent。']
    ],
    arch: '系统架构', at: '为你的 AI Agent 生态提供共享记忆',
    as: 'Hippora 为相互独立的 Agent 提供共同记忆层，同时保留各自的工具、会话与工作流。',
    learn: '了解系统架构', dev: '面向开发者',
    dt: '让 Agent 使用记忆，而不是重复建设记忆。',
    ds: '基于 Go 的本地服务，通过 HTTP 与 MCP 接口融入现有 Agent 工具链。',
    quick: '快速开始', docs: '开发文档',
    footer: '开源 · 本地优先 · 让 AI 世界更紧密连接',
    local: '为一个人、一台电脑、一份本地记忆空间而设计。',
    disclaimer: 'Hippora 不提供托管账号、团队租户或云端同步。',
    pt: '让记忆跟随你的 Agent',
    ps: '为你选择的 AI 工具提供持久、本地、可共享的记忆基础。',
    art: '一个本地基础，多层清晰边界。',
    ars: '面向单用户的记忆模型：该共享的共享，该隔离的隔离。',
    dvt: '接入简单，边界清晰。',
    dvs: 'Hippora 作为本地服务运行，Agent 可以通过标准接口接入。',
    doct: '从 Hippora 开始构建',
    docsSub: '在本地运行服务，连接你的 Agent，并探索接入接口。'
  }
}
const featureIcons = [Network, ShieldCheck, Layers3, Search, Sparkles, Puzzle]
function Logo() { return <span className="brand"><b>H</b> Hippora</span> }

function Diagram({ zh }: { zh: boolean }) {
  const names = zh ? ['对话 Agent', '编程 Agent', '个人 Agent', '更多 Agent'] : ['Chat Agent', 'Coding Agent', 'Personal Agent', 'More Agents']
  const cards: any[] = [[Bot, 'Claude / ChatGPT'], [Code2, 'Cursor / Copilot'], [UserRound, 'Pi / Custom'], [Layers3, 'And more']]
  return <div className="diagram">
    <div className="agents">{cards.map(([Icon, sub], i) => <div className="agent" key={i}><Icon /><b>{names[i]}</b><small>{sub}</small></div>)}</div>
    <div className="wires"><i /><i /><i /><i /></div>
    <div className="memory"><b>H</b><span><strong>Hippora</strong><small>{zh ? '共享记忆层' : 'Shared Memory Layer'}</small></span></div>
    <div className="services"><span><Sparkles />{zh ? '记忆形成' : 'Memory Formation'}</span><span><Search />{zh ? '混合检索' : 'Hybrid Retrieval'}</span><span><Layers3 />{zh ? '范围控制' : 'Scope Control'}</span></div>
    <div className="storage"><Database />{zh ? '本地 SQLite 存储' : 'Local SQLite Storage'}</div>
  </div>
}

function NetworkArt() {
  return <div className="network-art">
    <div className="orbit a" /><div className="orbit b" /><div className="orbit c" />
    <svg viewBox="0 0 600 460">{Array.from({ length: 25 }, (_, i) => <line key={i} x1={30 + (i * 71) % 530} y1={30 + (i * 43) % 390} x2={30 + ((i * 71 + 177) % 530)} y2={30 + ((i * 43 + 121) % 390)} />)}</svg>
    {Array.from({ length: 30 }, (_, i) => <i key={i} style={{ left: `${8 + (i * 37) % 84}%`, top: `${9 + (i * 53) % 82}%`, animationDelay: `${(i % 8) * -.4}s` }} />)}
    <div className="core"><span>H</span><small>SHARED MEMORY</small></div>
    <label className="artlabel l1">PERSONAL CONTEXT ↗</label><label className="artlabel l2">AGENT NETWORK ✳</label>
  </div>
}

function App() {
  const [lang, setLang] = useState<Lang>('en')
  const [menu, setMenu] = useState(false)
  const t = copy[lang], zh = lang === 'zh'
  const paths = ['/product', '/architecture', '/developers', '/docs']
  const info: any = {
    product: { k: zh ? '产品能力' : 'PRODUCT', title: t.pt, sub: t.ps, items: zh ? [
      ['共享记忆空间', '多个本地 Agent 访问同一份长期记忆，而不是各自积累互不相通的上下文。'],
      ['清晰的记忆范围', 'Personal / Global 默认共享；Project 按项目上下文隔离；Agent-private 仅对指定 Agent 可见。'],
      ['检索与形成', '通过事件接入、异步记忆形成，以及全文、向量和混合检索建立可持续使用的记忆。']
    ] : [
      ['Shared memory space', 'Multiple local agents use one persistent memory instead of disconnected context.'],
      ['Explicit memory scopes', 'Personal / Global is shared; Project is bounded by project context; Agent-private stays with its agent.'],
      ['Retrieval and formation', 'Events, asynchronous memory formation, and full-text, vector, or hybrid retrieval make memory useful over time.']
    ] },
    architecture: { k: 'ARCHITECTURE', title: t.art, sub: t.ars, items: [
      ['Agent interfaces', 'Agents connect to one local Hippora instance through HTTP API or MCP.'],
      ['Memory scope policy', 'Logical visibility boundaries across Personal, Project, and Agent-private memory.'],
      ['Local persistence', 'One SQLite database stores memories, sources, event queue, and persistent vector index.']
    ] },
    developers: { k: 'FOR DEVELOPERS', title: t.dvt, sub: t.dvs, items: [
      ['HTTP API', 'Ingest events, manage memories, and retrieve context.'],
      ['MCP Server', 'Connect MCP-compatible agent clients over stdio.'],
      ['Go project', 'A modular Go codebase with CLI tools and automated tests.']
    ] },
    docs: { k: 'DOCUMENTATION', title: t.doct, sub: t.docsSub, items: [
      ['1. Prepare', 'Install a Go toolchain compatible with the version declared in go.mod.'],
      ['2. Configure', 'Copy config.example.yaml to ~/.hippora/config.yaml and configure your model gateway if needed.'],
      ['3. Run and connect', 'Start the HTTP service, then connect agents through HTTP API or MCP.']
    ] }
  }
  const header = <header className="header">
    <Link to="/" className="logo"><Logo /></Link>
    <nav className={menu ? 'nav open' : 'nav'}>{paths.map((p, i) => <NavLink key={p} to={p} onClick={() => setMenu(false)}>{t.nav[i]}</NavLink>)}</nav>
    <div className="actions"><button onClick={() => setLang(zh ? 'en' : 'zh')}>{zh ? '中文 / EN' : 'EN / 中文'}</button><a className="github" href="https://github.com/GenisourceStudio/HipporaMem" target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a></div>
    <button className="mobile" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
  </header>
  const home = <>
    <section className="hero wrap"><div className="hero-copy">
      <div className="eyebrow"><i />{t.eyebrow}</div><motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>Hippora<span>.</span></motion.h1>
      <h2>{t.lead} <em>{t.accent}</em></h2><p>{t.sub}</p>
      <div className="buttons"><Link className="btn light" to="/docs">{t.start}<ArrowRight /></Link><Link className="btn outline" to="/architecture"><BookOpen />{t.explore}</Link></div>
      <div className="note">●　OPEN SOURCE · LOCAL FIRST · SINGLE USER</div>
    </div><NetworkArt /></section>
    <section className="features wrap"><div className="kicker">{t.fk}</div><h2>{t.ft}</h2><p className="muted">{t.fs}</p>
      <div className="featuregrid">{t.features.map((f: string[], i: number) => { const Icon = featureIcons[i]; return <article key={f[0]}><Icon /><h3>{f[0]}</h3><p>{f[1]}</p></article> })}</div>
    </section>
    <section className="split wrap"><div className="copy"><div className="kicker">{t.arch}</div><h2>{t.at}</h2><p>{t.as}</p><Link className="textlink" to="/architecture">{t.learn}<ArrowUpRight /></Link></div><Diagram zh={zh} /></section>
    <section className="split dev wrap"><div className="code"><div className="dots">● <i>●</i> <b>●</b><span>quickstart.go</span></div><pre><em>// Connect to your local Hippora service</em>{'\n'}client := hippora.NewClient("http://127.0.0.1:8787"){'\n\n'}memories, err := client.Search(ctx, query){'\n'}if err != nil {'{'}{'\n'}  log.Fatal(err){'\n'}{'}'}</pre><small>GO · HTTP API</small></div><div className="copy"><div className="kicker">{t.dev}</div><h2>{t.dt}</h2><p>{t.ds}</p><div className="buttons"><Link className="btn light" to="/docs">{t.quick}<ArrowRight /></Link><Link className="textlink" to="/developers">{t.docs}<ArrowUpRight /></Link></div></div></section>
    <section className="closing wrap"><h2>{zh ? '让每一次协作，都从上一次记忆开始。' : 'Let every new session begin with what you already know.'}</h2><Link className="btn light" to="/docs">{t.start}<ArrowRight /></Link></section>
  </>
  const page = (key: string) => {
    const c = info[key]
    return <main className="inner wrap"><div className="kicker">{c.k}</div><h1>{c.title}</h1><p className="inner-sub">{c.sub}</p>
      {key === 'architecture' && <Diagram zh={zh} />}
      <div className="infogrid">{c.items.map((v: string[], i: number) => <article key={v[0]}><small>0{i + 1}</small><h3>{v[0]}</h3><p>{v[1]}</p></article>)}</div>
      {key === 'docs' && <div className="docbox"><Terminal /><div><h3>{zh ? '查看完整安装与配置说明' : 'Read the full setup guide'}</h3><p>{zh ? '详细命令、配置项与 API 示例请查看 HipporaMem 仓库 README。' : 'For commands, configuration, and API examples, see the HipporaMem README.'}</p></div><a href="https://github.com/GenisourceStudio/HipporaMem" target="_blank" rel="noreferrer">Open GitHub ↗</a></div>}
      <div className="scope"><LockKeyhole />{t.local} {t.disclaimer}</div>
      <div className="innercta"><h2>{zh ? '准备好连接你的 Agent 了吗？' : 'Ready to connect your agents?'}</h2><Link className="btn light" to="/docs">{t.start}<ArrowRight /></Link></div>
    </main>
  }
  return <div className="app">{header}<Routes><Route path="/" element={home} /><Route path="/product" element={page('product')} /><Route path="/architecture" element={page('architecture')} /><Route path="/developers" element={page('developers')} /><Route path="/docs" element={page('docs')} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>
    <footer className="footer"><div><Logo /><p>{t.footer}</p></div><nav>{paths.map((p, i) => <Link key={p} to={p}>{t.nav[i]}</Link>)}<a href="https://github.com/GenisourceStudio/HipporaMem">GitHub ↗</a></nav><small>© 2026 Hippora · Apache-2.0 <span>MEMORY EMPOWERS AI</span></small></footer>
  </div>
}
export default App