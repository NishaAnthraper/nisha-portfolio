// All the words on the site. Edit here; the pages read from these lists.
// <Ph> marks copy still to write.
import type { ReactNode } from 'react'
import { Ph } from '../components/Ph'
import { Icon, type IconName } from '../components/Icons'
import type { ThumbName } from '../components/Thumb'

export type TabId = 'lead' | 'ai' | 'res'

export const TABS: { id: TabId; name: string; icon: IconName }[] = [
  { id: 'lead', name: 'Leadership', icon: 'lead' },
  { id: 'ai', name: 'AI products', icon: 'ai' },
  { id: 'res', name: 'Research', icon: 'res' },
]

/** One step of the player at the top of a case. side: [label, note, highlighted?] */
export type Step = { n: string; t: string; p: string; side: [string, string, 1?][] }

export type Case = {
  slug: string
  tab: TabId
  label: string
  domain: string
  year: string
  read: string
  thumb: ThumbName
  title: string
  summary: string
  card: string
  facts: [string, string][]
  did: string[]
  steps: Step[]
  glance?: [string, string][]
  /** [icon, name, line, chapter it links to] */
  phases?: [IconName, string, string, number][]
  chapters: { h: string; body: ReactNode }[]
}

/** A row on the home page that has no case page (yet). */
export type Extra = {
  tab: TabId
  label: string
  domain: string
  year: string
  thumb: ThumbName
  title?: string
  card?: string
  ph?: true
}

export const CASES: Case[] = [
  {
    slug: 'claude-design-program',
    tab: 'lead',
    label: 'Claude Design Program',
    domain: 'AI enablement',
    year: '2026',
    read: '7 min',
    thumb: 'program',
    title: 'Scaling AI-assisted design across BMS',
    summary:
      'Teams across BMS bring requests to the program. I decide where each belongs, one of six designers builds the proof of concept, and each success goes to the team that asked, with a roadmap to scale.',
    card: 'Teams bring requests, six designers build the proofs of concept, and every success goes to the team that asked for it, with a roadmap to scale.',
    facts: [
      ['Role', 'Program lead, with 6 program designers'],
      ['For', 'Teams across BMS that request proofs of concept'],
    ],
    did: ['Intake and triage', 'Designer matching', 'Proof-of-concept strategy', 'Success measures', 'Roadmaps and handover', 'Team leadership'],
    steps: [
      { n: 'Intake', t: 'A team brings a request', p: 'Requests come from every part of BMS, each with its own goal and its own idea of what success looks like.', side: [['New request', 'Brand team', 1], ['What they want to make', 'In their words'], ['What success looks like', 'Agreed up front']] },
      { n: 'Triage', t: 'Decide where it belongs', p: 'Not every request is a Claude Design job. Some need more build work, so each one goes to the right kind of build before anyone starts.', side: [['Claude Design', 'Selected', 1], ['Standalone app', 'More build work'], ['Claude MCP connector', 'More build work']] },
      { n: 'Match', t: 'Match the designer', p: 'Six program designers come from different BMS teams. Each request goes to the one whose background fits it best.', side: [['Program designer', 'Best fit', 1], ['UX lead on the proof of concept', 'Owns the build'], ['Me', 'Roadmap and strategy']] },
      { n: 'Build and judge', t: 'Build it, then judge it against what was agreed', p: 'The designer builds and demos the proof of concept. We measure it against the original request and the success measure agreed with the team.', side: [['User adoption', 'Measure', 1], ['A/B test on real work', 'Measure', 1], ['Conversion to MVP', 'Measure', 1]] },
      { n: 'Hand over', t: 'Hand it to the team that asked', p: 'A proof of concept that meets its measure goes to the requesting team, onboarded onto Claude Design, with every project file, a roadmap and a scalability plan.', side: [['Project files', 'Team owns them', 1], ['Roadmap and scalability plan', 'Included', 1], ['Designer as UX lead', 'When needed']] },
    ],
    glance: [
      ['The problem', 'Requests came from every part of BMS. Without a filter, the program becomes the bottleneck and teams get the wrong kind of build.'],
      ['My part', 'I run the program: I triage each request, assign the designer, and consult on the roadmap from proof of concept to MVP.'],
      ['How it is measured', 'Per product: user adoption, A/B tests on real work, and conversion to MVP.'],
      ['With AI', 'Each proof of concept is built in Claude Design, and the requesting team is onboarded onto it, so the work keeps going after the handover.'],
    ],
    phases: [
      ['in', 'Intake', 'A team brings a request and what success looks like.', 0],
      ['split', 'Triage', 'Claude Design, a standalone app, or an MCP connector.', 2],
      ['match', 'Match', 'The program designer who fits the request best.', 2],
      ['build', 'Build and judge', 'A demo, measured against what was agreed.', 2],
      ['hand', 'Hand over', 'Files, roadmap and scalability plan to the team.', 2],
    ],
    chapters: [
      {
        h: 'Context',
        body: (
          <>
            <p>Teams across BMS reach out with requests. The challenge is deciding which ones belong in Claude Design and which need something else, and then taking each from request to a team that can own it, without the program becoming the bottleneck.</p>
            <p><Ph>Add: what prompted the program. The opportunity, the gap, or the ask.</Ph></p>
          </>
        ),
      },
      {
        h: 'My role and scope',
        body: (
          <>
            <p>I run the program. Teams across BMS bring me requests, and I decide whether each is right for Claude Design or needs more build work, such as a standalone app or a Claude MCP connector.</p>
            <p>I lead a team of six program designers from different BMS teams, along with a global team and consulting UX partners. The six come from different teams on purpose, so the rollout has a voice in each. I assign each request to the designer who fits it best, and I act as the roadmap and strategy consultant on every proof of concept.</p>
          </>
        ),
      },
      {
        h: 'Key decisions',
        body: (
          <>
            <h3 className="subtitle">Decide where each request belongs</h3>
            <p>When a team reaches out, I decide whether it suits Claude Design or needs more build work, such as a standalone app or a Claude MCP connector, so each request goes to the right kind of build.</p>
            <h3 className="subtitle">Match the request to the designer</h3>
            <p>I assign each proof of concept to the program designer who fits it best.</p>
            <h3 className="subtitle">Judge success against what was agreed</h3>
            <p>The designer builds and demos the proof of concept, and we gauge it against the original request and what was agreed with the requesting team.</p>
            <h3 className="subtitle">Hand it over to the team that asked</h3>
            <p>Once a proof of concept meets its measure of success, it goes to the requesting team with a roadmap and a scalability plan. The team is onboarded and receives all the project files, so they own it. The designer who built it stays on as UX lead when required, and I stay on as roadmap and strategy consultant.</p>
            <div className="banner">
              <Icon name="grid" />
              <span className="label">The principle</span>The program never owns the work. The teams own it, with the right designer and the right roadmap.
            </div>
          </>
        ),
      },
      {
        h: 'Proofs of concept',
        body: (
          <>
            <p>A selection of the program’s proofs of concept.</p>
            <div className="t-wrap">
            <table className="t">
              <thead>
                <tr><th>Proof of concept</th><th>The request</th><th>Outcome</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Podcast cover art generator</td>
                  <td><Ph>What the team asked for, in one sentence.</Ph></td>
                  <td><Ph>The result against the agreed measure, with a number.</Ph></td>
                  <td><span className="tag">Scaling</span></td>
                </tr>
                <tr>
                  <td>Drug name generator</td>
                  <td><Ph>What the team asked for, in one sentence.</Ph> Must comply with pharma regulatory requirements and standards.</td>
                  <td><Ph>The result against the agreed measure, with a number.</Ph></td>
                  <td><span className="tag">Handed over</span></td>
                </tr>
                <tr>
                  <td>Marketing materials design and build</td>
                  <td>Design and build of marketing materials such as emails, banners and web, using a Claude Design and Claude Code workflow. Must comply with pharma regulatory requirements and standards.</td>
                  <td><Ph>The result against the agreed measure, with a number.</Ph></td>
                  <td><span className="tag">Email, banners · MVP</span><span className="tag">Web · In progress</span></td>
                </tr>
              </tbody>
            </table>
            </div>
          </>
        ),
      },
      {
        h: 'Results',
        body: (
          <>
            <p>Multiple proof-of-concept projects ran across teams. Each one that met its measure of success was handed to the team that requested it, with a roadmap and a scalability plan. The requesting teams own the products, and the designer who built each one is available as UX lead when needed.</p>
            <p><Ph>Add one concrete figure: teams reached, proofs of concept converted to MVP, adoption rate, or a result from an A/B test.</Ph></p>
          </>
        ),
      },
      {
        h: 'Reflection',
        body: (
          <>
            <p>The goal was never for the program to own the work. It was for the teams to own it, with the right designer and the right roadmap. That means my role is to build capability that outlasts my involvement.</p>
            <p><Ph>Add one thing you would do differently, or what the program taught you.</Ph></p>
          </>
        ),
      },
      {
        h: "What this case doesn't cover",
        body: (
          <>
            <p>This case shows how the program runs, redrawn without internal material. It doesn’t show:</p>
            <ul>
              <li>Screens and data from the proofs of concept. They belong to the teams that own them.</li>
              <li><Ph>Add anything else you are leaving out, and why.</Ph></li>
            </ul>
          </>
        ),
      },
    ],
  },
  {
    slug: 'decision-intelligence',
    tab: 'ai',
    label: 'Personal build',
    domain: 'AI experiences',
    year: '2026',
    read: '5 min',
    thumb: 'di',
    title: 'A decision layer for enterprise product leadership',
    summary:
      'Product decisions are shaped by conversations scattered across workstreams. I designed and built a tool, with Claude, that makes months of them searchable in seconds, every answer cited.',
    card: 'A tool that stores, summarizes and queries conversations across every stakeholder type, so decisions rest on the full picture. Every answer is cited.',
    facts: [
      ['Role', 'Designed and built end to end, with Claude'],
      ['Timeline', '6 weeks'],
    ],
    did: ['Product design', 'Retrieval design', 'React', 'Node.js', 'PostgreSQL with vector search'],
    steps: [
      { n: 'Import', t: 'Every conversation comes in tagged', p: 'Each transcript is imported and tagged by person, role, topic and date.', side: [['Transcript', 'Imported', 1], ['Person · role', 'Tagged'], ['Topic · date', 'Tagged']] },
      { n: 'Summarize', t: 'A structured summary on import', p: 'The model writes a 300 to 400 word summary: main topics, key data points, decisions made and open questions.', side: [['Main topics', 'Summary', 1], ['Decisions made', 'Summary', 1], ['Open questions', 'Summary', 1]] },
      { n: 'Chunk', t: 'Split where the topic shifts', p: 'Transcripts are broken into segments at each topic shift, which makes retrieval more precise.', side: [['Segment 1', 'Roadmap'], ['Segment 2', 'Compliance', 1], ['Segment 3', 'Staffing']] },
      { n: 'Search', t: 'Three layers of search', p: 'A question runs through semantic vector search, full-text search and a keyword fallback.', side: [['Vector', 'Layer 1', 1], ['Full-text', 'Layer 2', 1], ['Keyword', 'Fallback', 1]] },
      { n: 'Answer', t: 'An answer grounded in sources', p: 'The model writes an answer from the source material, with a citation for each claim.', side: [['Answer', 'Synthesized', 1], ['Citation', 'Opens the transcript'], ['Graph view', 'People and themes']] },
    ],
    chapters: [
      {
        h: 'Context',
        body: (
          <>
            <p>Leading UX and product in an enterprise means every decision is downstream of a conversation, with engineering, leadership, compliance, operations and more. The challenge isn’t access to those conversations. It’s that they fragment across workstreams, pile up faster than anyone can synthesize them, and the signal disappears between meetings.</p>
            <p>The cost was decisions made without the full picture, and the overhead of rebuilding context every time things shifted. Project management tools track tasks, not the conversations behind them.</p>
          </>
        ),
      },
      {
        h: 'My role and scope',
        body: <p>I designed and shipped the full-stack application myself, as a personal build, with Claude as my development partner throughout.</p>,
      },
      {
        h: 'Key decisions',
        body: (
          <>
            <p>A React frontend, a Node.js backend and a PostgreSQL database with vector search. Every conversation is imported and tagged by person, role, topic and date. On import, the model writes a structured summary and stores it beside the raw transcript, and the transcript is chunked at each topic shift.</p>
            <p>A question runs a three-layer search: semantic vector search, full-text search and a keyword fallback. The model then writes an answer grounded in the source material, with citations. A graph view maps relationships across people and themes, and a notes section holds real-time observations.</p>
          </>
        ),
      },
      {
        h: 'Results',
        body: (
          <>
            <p>Months of cross-functional conversations are queryable in seconds, and every answer is grounded in cited sources. Prep time dropped, because I now walk into a conversation already knowing what has been said and what is unresolved.</p>
            <p>The tool is built to scale across the team, so everyone works from the same understanding of requirements.</p>
          </>
        ),
      },
      {
        h: 'Reflection',
        body: <p>I owned what to build; Claude carried the engineering. For a design organization, that changes what a team can deliver. As a director, my job becomes building that fluency across the team.</p>,
      },
    ],
  },
  {
    slug: 'avalara',
    tab: 'res',
    label: 'Avalara',
    domain: 'UX research',
    year: '2023',
    read: '5 min',
    thumb: 'ava',
    title: 'Why adoption stalled on an enterprise learning platform',
    summary:
      "Avalara's learning platform was live, but adoption was uneven and no one knew why. A study across 500+ users gave every department one evidence base, and fixes shipped for all three user groups.",
    card: 'A mixed-methods study across 500+ users gave every department one evidence base. Improvements shipped for all three user groups.',
    facts: [
      ['Role', 'Lead UX researcher, team of 2'],
      ['Timeline', '2 months'],
    ],
    did: ['Heuristic evaluation', 'Survey, 512 responses', '18 moderated sessions', 'Synthesis', 'Roadmap action plan'],
    steps: [
      { n: 'Evaluate', t: 'Heuristic evaluation', p: 'All three consoles reviewed: Learner, Manager and Administrator.', side: [['Learner console', 'Reviewed', 1], ['Manager console', 'Reviewed', 1], ['Administrator console', 'Reviewed', 1]] },
      { n: 'Survey', t: '512 survey responses', p: 'A cross-section of the global workforce, for statistical confidence.', side: [['512', 'Responses', 1], ['Roles', 'All three'], ['Regions', 'Global']] },
      { n: 'Sessions', t: '18 moderated sessions', p: '10 Learners, 5 Administrators and 3 Managers, to find the why.', side: [['Learners', '10', 1], ['Administrators', '5', 1], ['Managers', '3', 1]] },
      { n: 'Plan', t: 'A plan mapped to adoption goals', p: 'Quantitative and qualitative synthesis ran in parallel and ended in a prioritized action plan.', side: [['Discoverability', 'Learners', 1], ['Tracking access', 'Managers', 1], ['Content guidance', 'Administrators', 1]] },
    ],
    chapters: [
      {
        h: 'Context',
        body: (
          <>
            <p>WorkRamp was the unified learning platform at Avalara, a fintech company, replacing a set of departmental systems for its global workforce. It was live, but adoption was uneven and the reasons weren’t understood.</p>
            <p>Stakeholders had different theories and priorities, so the first task was aligning on a shared research agenda.</p>
          </>
        ),
      },
      {
        h: 'My role and scope',
        body: <p>I was the lead UX researcher on a team of two. I designed the study and directed the work, with the WorkRamp team and the leads of each department, so every group saw its concerns in the study.</p>,
      },
      {
        h: 'Key decisions',
        body: (
          <>
            <p>Each method answered what the others couldn’t. A heuristic evaluation covered the product. A survey with 512 responses gave statistical confidence. Eighteen moderated sessions gave the why.</p>
            <p>The output was a prioritized action plan mapped to adoption goals: a decision the product team could act on, not a report that would sit unread.</p>
          </>
        ),
      },
      {
        h: 'Results',
        body: (
          <>
            <ul>
              <li>Learners bypassed filters because they weren’t visible, defaulted to quick search, and didn’t know more modules existed.</li>
              <li>Managers engaged little because access restrictions didn’t match their responsibilities.</li>
              <li>Administrators lacked in-platform guidance for creating content, which left gaps in quality and coverage.</li>
            </ul>
            <p>
              Improvements shipped in all three areas. The <a href="https://drive.google.com/file/d/1e9bgen_LS5fNlznwhnjdLPuqWBLnDSCm/view">full study</a> covers the design, instruments and synthesis.
            </p>
          </>
        ),
      },
      {
        h: 'Reflection',
        body: <p>Evidence doesn’t align an organization on its own; people do. I now begin any study by asking who has to act on the result, and I bring them in before the first interview.</p>,
      },
    ],
  },
]

export const EXTRA: Extra[] = [
  { tab: 'lead', label: 'BMS design system', domain: 'Design systems', year: '2026', thumb: 'ds', title: 'A design system three teams, and their AI tools, build from', card: 'Tokens pulled from Figma, a DESIGN.md, an npm package and a skill file, so corporate, enterprise and commercial teams and their AI tools build from one system.' },
  { tab: 'ai', label: 'Bristol Myers Squibb', domain: 'AI products', year: '2026', thumb: 'ph', ph: true },
]

/** The address of a case page. */
export function caseHref(slug: string) {
  return '/work/' + slug
}

export const ALL: (Case | Extra)[] = [...CASES, ...EXTRA]
export const isCase = (c: Case | Extra): c is Case => 'slug' in c

/** The four highlight cards under the hero. */
export const STATS = [
  { l: 'Scale · AI-ready design system', n: '80%', p: 'Of Flagship and Growth brands, across markets, on my system', go: caseHref('claude-design-program'), c: 'Read the case' },
  { l: 'Speed · Content production', n: '15 to ½ day', p: 'From brief to review-ready asset, agency versus in-house', go: caseHref('claude-design-program'), c: 'Read the case' },
  { l: 'Reach · AI design', n: '3', p: 'Designer-less business functions I enabled to design with AI', go: caseHref('claude-design-program'), c: 'Read the case' },
  { l: 'Adoption · Proofs of concept', n: '4 of 5', p: 'Proofs of concept now owned and run by the teams that asked', go: caseHref('claude-design-program'), c: 'Read the case' },
]

export const EMAIL = 'hello@nishatanthraper.com'
export const LINKEDIN = 'https://linkedin.com/in/nishatanthraper'
export const MEDIUM = 'https://medium.com/@nishatanthraper'

export const EXPERIENCE = [
  { c: 'Bristol Myers Squibb', r: 'Associate Director, UI-UX · United States', y: '2026 to now', d: 'Leading UX for AI products and the Claude Design Program. Owns a design system three teams build from.', cur: true },
  { c: 'Bristol Myers Squibb', r: 'Senior Manager, UI-UX Content Lead · United States', y: '2024 to 2026' },
  { c: 'University of Maryland, Baltimore County', r: 'Graduate Research Associate', y: '2023 to 2024' },
  { c: 'Avalara', r: 'UX Researcher, internship', y: '2023' },
  { c: 'Machani Group', r: 'UX Research Lead and Design', y: '2018 to 2021' },
  { c: 'BI WORLDWIDE India', r: 'Product Designer', y: '2016 to 2018' },
  { c: 'Digiteyes Marketing', r: 'Graphic Designer', y: '2015 to 2016' },
]

/** [year, kind, title, where] */
export const WRITING: [string, string, string, string][] = [
  ['2024', 'Paper', 'Co-designing a Peer Mentoring System for Computing Transfer Students', "CHI '24"],
  ['2024', 'Article', 'Unlocking Insights: Data Exploration for UX Researchers', 'Medium'],
  ['2023', 'Talk', 'Designing for Ambiguity: UX in Regulated Environments', 'UX Insider Conference'],
  ['2023', 'Article', 'When the Brief Is Wrong: How to Reframe Before You Redesign', 'Medium'],
  ['2022', 'Talk', 'Research as a Leadership Practice', 'Women in UX Summit'],
]
