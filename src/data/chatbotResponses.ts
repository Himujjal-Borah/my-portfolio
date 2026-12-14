import type { BotIntent } from '@/types/chatbot'
import type { Project } from '@/data/projects'
import { projects } from '@/data/projects'
import { contactInfo, socialLinks } from '@/data/contact'
import { frontendSkills, backendSkills, tools } from '@/data/skills'
import { experienceItems, aboutInfo } from '@/data/experience'

/**
 * Every factual answer below is built directly from the same data files
 * that power the site (contact.ts, experience.ts, projects.ts, skills.ts),
 * so the chatbot can never drift out of sync with what visitors see.
 */

const email = contactInfo.find((c) => c.label === 'Email')?.value ?? ''
const location = contactInfo.find((c) => c.label === 'Location')?.value ?? 'Assam, India'

const workItem = experienceItems.find((e) => e.type === 'work')
const educationItems = experienceItems.filter((e) => e.type === 'education')
const internshipItems = experienceItems.filter((e) => e.type === 'internship')

function aboutText(): string {
  return `**Himujjal Borah** is a Software Developer from Assam, India.\n\n${aboutInfo.highlight}\n\n• **Education:** ${aboutInfo.education.degree} — ${aboutInfo.education.school}`
}

function workText(): string {
  if (!workItem) return ''
  const highlights = (workItem.highlights ?? []).map((h) => `• **${h.label}:** ${h.text}`).join('\n')
  return `**${workItem.title} @ ${workItem.subtitle}**\n${workItem.period}\n\n${workItem.description}${highlights ? `\n\n${highlights}` : ''}`
}

function skillsText(): string {
  const fe = frontendSkills.map((s) => `• ${s.name} (${s.level}%)`).join('\n')
  const be = backendSkills.map((s) => `• ${s.name} (${s.level}%)`).join('\n')
  const tl = tools.map((t) => `• ${t.name}`).join('\n')
  return `**Frontend**\n${fe}\n\n**Backend & Database**\n${be}\n\n**Tools & Technologies**\n${tl}`
}

function toolsText(): string {
  const tl = tools.map((t) => `• **${t.name}**`).join('\n')
  return `**Tools & Technologies**\n\n${tl}`
}

function projectsOverviewText(): string {
  const list = projects.map((p) => `• **${p.title}** — ${p.techStack.join(' + ')}`).join('\n')
  return `Here are **${projects.length} featured projects**:\n\n${list}\n\nAsk me about any of them for details!`
}

function projectText(p: Project): string {
  const links: string[] = []
  if (p.githubLink) links.push(`• **GitHub:** ${p.githubLink}`)
  if (p.liveLink) links.push(`• **Live demo:** ${p.liveLink}`)
  const linkBlock = links.length ? `\n\n${links.join('\n')}` : ''
  return `**${p.title}**\n\n${p.description}\n\n**Tech stack:** ${p.techStack.join(', ')}${linkBlock}`
}

function experienceText(): string {
  const workPart = workItem
    ? `**Work Experience**\n\n• **${workItem.title}** — ${workItem.subtitle} (${workItem.period})`
    : ''
  const internPart = internshipItems.map((e) => `• **${e.title}** — ${e.subtitle} (${e.period})`).join('\n')
  return `${workPart}\n\n**Internships**\n\n${internPart}`
}

function educationText(): string {
  const list = educationItems.map((e) => `• **${e.title}** — ${e.subtitle} (${e.period})`).join('\n')
  return `**Education**\n\n${list}`
}

function internshipsText(): string {
  const list = internshipItems.map((e) => `• **${e.title}** — ${e.subtitle} (${e.period})`).join('\n')
  return `**Internships**\n\n${list}`
}

function certificationsText(): string {
  const list = aboutInfo.certifications.map((c) => `• **${c.title}** — ${c.issuer} (${c.period})`).join('\n')
  return `**Certifications**\n\n${list}`
}

function contactText(): string {
  const lines = contactInfo.map((c) => `• **${c.label}:** ${c.value}`).join('\n')
  return `${lines}\n\nOr use the **Contact** section at the bottom of the page.`
}

function emailText(): string {
  return `📧 **${email}**\n\nFeel free to reach out for collaboration, freelance work, or just to say hi!`
}

function socialsText(): string {
  const list = socialLinks.map((s) => `• **${s.name}:** ${s.url.replace(/^https?:\/\//, '')}`).join('\n')
  return `**Find Himujjal online**\n\n${list}`
}

function locationText(): string {
  return `📍 **${location}**\n\nHe's open to remote opportunities and collaborations worldwide.`
}

function hireText(): string {
  return `Himujjal is open to exciting opportunities!\n\n• **Freelance** projects\n• **Collaborations**\n• **Full-time roles** in development & automation\n\nReach out at **${email}**!`
}

// Extra keywords for matching each project beyond its title.
const PROJECT_KEYWORDS: Record<string, string[]> = {
  'ai-chatbot': ['ai chatbot', 'chatbot', 'rag', 'pinecone', 'vector', 'semantic search', 'gemini'],
  'email-automation': ['email automation', 'automated reply', 'email workflow', 'email response', 'email reply', 'gmail'],
  'warehouse-management': ['warehouse', 'inventory', 'wms', 'ant design', 'management system'],
  'code-review-bot': ['code review', 'review bot', 'code quality', 'vulnerabilities', 'performance issues', 'bug'],
  'food-delivery': ['food delivery', 'food', 'restaurant', 'menu'],
}

const projectIntents: BotIntent[] = projects.map((p) => ({
  priority: 4,
  keywords: [p.title.toLowerCase(), ...(PROJECT_KEYWORDS[p.id] ?? [])],
  responses: [projectText(p)],
}))

export const BOT_RESPONSES: BotIntent[] = [
  ...projectIntents,

  // ----- Specific facts (priority 3) -----
  {
    priority: 3,
    keywords: ['email', 'e-mail', 'mail', 'email address', 'mail address'],
    responses: [emailText()],
  },
  {
    priority: 3,
    keywords: ['phone', 'phone number', 'telephone', 'call', 'contact number', 'mobile'],
    responses: [contactText()],
  },
  {
    priority: 3,
    keywords: ['contact', 'reach', 'message', 'connect', 'get in touch', 'how to reach', 'how to contact'],
    responses: [contactText()],
  },
  {
    priority: 3,
    keywords: ['github', 'linkedin', 'twitter', 'codepen', 'social', 'socials', 'social media', 'social links', 'profile link', 'code repository', 'repo'],
    responses: [socialsText()],
  },
  {
    priority: 3,
    keywords: ['location', 'city', 'country', 'state', 'assam', 'india', 'where are you from', 'where do you live', 'where are you located', 'where are you based', 'hometown'],
    responses: [locationText()],
  },
  {
    priority: 3,
    keywords: ['hire', 'hire him', 'job opportunity', 'freelance', 'collaborate', 'work together', 'recruit', 'open position', 'opportunity'],
    responses: [hireText()],
  },
  {
    priority: 3,
    keywords: ['cv', 'resume', 'download'],
    responses: ["📄 Download Himujjal's CV using the **Download CV** button in the hero section.\n\nIt covers his education, experience, skills and certifications."],
  },
  {
    priority: 3,
    keywords: ['current role', 'job', 'position', 'employment', 'working', 'company', 'spectrus', 'software developer', 'currently do', 'doing now', 'what do you do', 'where do you work', 'where does he work'],
    responses: [workText()],
  },
  {
    priority: 3,
    keywords: ['skills', 'what can you do', 'abilities', 'technologies', 'tech', 'programming', 'coding', 'development', 'stack', 'expertise', 'proficient', 'know'],
    responses: [skillsText()],
  },
  {
    priority: 3,
    keywords: ['tools', 'n8n', 'metabase', 'wordpress', 'automation', 'workflow', 'ai tools', 'tech stack'],
    responses: [toolsText()],
  },
  {
    priority: 3,
    keywords: ['projects', 'portfolio', 'work samples', 'what have you built', 'applications', 'apps', 'creations', 'build', 'built', 'project'],
    responses: [projectsOverviewText()],
  },
  {
    priority: 3,
    keywords: ['experience', 'work experience', 'professional experience'],
    responses: [experienceText()],
  },
  {
    priority: 3,
    keywords: ['internship', 'intern', 'training', 'bootcamp', 'udemy', 'pis it', 'elite computers'],
    responses: [internshipsText()],
  },
  {
    priority: 3,
    keywords: ['education', 'study', 'college', 'university', 'degree', 'btech', 'b.tech', 'diploma', 'academic', 'school', 'qualification', 'barak valley', 'nowgong', 'polytechnic', 'cse'],
    responses: [educationText()],
  },
  {
    priority: 3,
    keywords: ['certification', 'certificate', 'course', 'certified'],
    responses: [certificationsText()],
  },

  // ----- General "about" (priority 2) -----
  {
    priority: 2,
    keywords: ['about himujjal', 'who is himujjal', 'tell me about', 'about you', 'who are you', 'introduce', 'introduction', 'background', 'bio', 'profile', 'himujjal borah', 'yourself'],
    responses: [aboutText()],
  },

  // ----- Conversational (priority 1) -----
  {
    priority: 1,
    keywords: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'howdy', 'yo', 'namaste', 'sup'],
    responses: [
      "Hello! 👋 I'm Himujjal's AI assistant.\n\nHere's what you can ask me:\n\n• **Skills & Tools** — frontend, backend, n8n, WordPress\n• **Experience** — work, internships, education\n• **Projects** — AI, automation, full-stack\n• **Contact** — email, socials, CV\n\nWhat would you like to know?",
      "Hey there! 👋 I can tell you about Himujjal's:\n\n• **Work** at Spectrus Sustainable Solutions\n• **Skills & tools** like n8n and WordPress\n• **Projects** and **education**\n\nJust ask away!",
    ],
  },
  {
    priority: 1,
    keywords: ['thanks', 'thank you', 'bye', 'goodbye', 'see you', 'appreciate', 'helpful', 'great', 'awesome'],
    responses: [
      "You're welcome! 😊\n\nFeel free to ask about his **skills**, **experience** or **projects** anytime. Have a great day!",
      "Happy to help! 💙\n\nDon't hesitate to ask more about **Himujjal's work** or **contact details**. 👋",
    ],
  },
]

export const FALLBACK_RESPONSES = [
  `I'm not sure about that one yet. 🤔\n\nI can accurately answer questions about:\n\n• **Skills & Tools**\n• **Work Experience**\n• **Projects**\n• **Education**\n• **Contact**\n\nOr reach Himujjal directly at **${email}**.`,
  `Hmm, I don't have that covered.\n\nTry asking me about Himujjal's **skills**, **projects**, **experience**, **education** or **contact details** instead!`,
]
