import faq from './portfolioFaq.json'

export type PortfolioAnswer = { text: string; section?: string; linkLabel?: string }

const stopWords = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'do', 'does', 'did',
  'has', 'have', 'had', 'his', 'he', 'him', 'their', 'they', 'me', 'my', 'you',
  'your', 'venkat', 'gupta', 'venkateshwarlu', 'gundla', 's', 'at', 'in', 'on',
  'for', 'of', 'to', 'with', 'and', 'about', 'can', 'please', 'tell',
  'kindly', 'exactly', 'regarding', 'from'
])

const wordForms: Record<string, string> = {
  graduate: 'graduation', graduated: 'graduation', graduating: 'graduation',
  graduates: 'graduation', grad: 'graduation', graduation: 'graduation',
  schooling: 'education', educational: 'education', studies: 'study', studied: 'study',
  master: 'mtech', masters: 'mtech', bachelor: 'btech', bachelors: 'btech', undergraduate: 'btech',
  postgraduate: 'mtech', mtech: 'mtech', btech: 'btech',
  joined: 'start', join: 'start', joining: 'start', started: 'start', starting: 'start',
  dates: 'date', years: 'year', worked: 'work', working: 'work', works: 'work',
  built: 'build', building: 'build', builds: 'build', skills: 'skill',
  technologies: 'technology', tech: 'technology', tools: 'tool', projects: 'project',
  roles: 'role', jobs: 'role', job: 'role', designation: 'role', title: 'role',
  company: 'employer', companies: 'employer', employers: 'employer',
  awards: 'award', awarded: 'award', won: 'receive', received: 'receive',
  receiving: 'receive', engineers: 'engineer', engineering: 'engineer',
  led: 'lead', leads: 'lead', promoted: 'promotion', responsibilities: 'responsibility',
  questions: 'question', completed: 'complete', completion: 'complete',
  finish: 'complete', finished: 'complete', finishes: 'complete',
  databases: 'database', apis: 'api', nextjs: 'next', reactjs: 'react',
  nodejs: 'node', nestjs: 'nest', currently: 'current', left: 'leave', leaving: 'leave'
}

const intentWords = new Set(['what', 'when', 'where', 'why', 'how', 'who', 'which', 'much', 'many', 'long'])
const entities = new Set([
  'provate', 'epiq', 'pei', 'preqin', 'hexagon', 'intergraph', 'pill', 'cura',
  'sem', 'bits', 'cvr', 'narayana', 'btech', 'mtech', 'performer'
])

function normalize(value: string): string[] {
  return Array.from(new Set(value.toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\b([bm])\.?\s*tech\.?\b/g, '$1tech')
    .replace(/\bpass(?:ed|ing)?\s+out\b/g, 'graduation')
    .replace(/\b(next|react|node|nest)\.js\b/g, '$1')
    .replace(/['’]s\b/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim().split(/\s+/)
    .filter(word => word && !stopWords.has(word))
    .map(word => Object.prototype.hasOwnProperty.call(wordForms, word) ? wordForms[word] : word)))
}

const entries = faq.flatMap(group => group.items.map(item => {
  const employerDate = item.question.match(/^When did Venkat work at (.+)\?$/i)
  const dateVariants = employerDate
    ? [
        `When did he join ${employerDate[1]}`,
        `When did he start at ${employerDate[1]}`,
        `How long did he work at ${employerDate[1]}`
      ]
    : []
  return {
    ...item,
    section: group.section,
    linkLabel: group.linkLabel,
    phrases: [item.question, ...item.aliases, ...dateVariants].map(normalize)
  }
}))

const frequency = new Map<string, number>()
for (const entry of entries) {
  const unique = new Set(entry.phrases.flat())
  for (const word of unique) frequency.set(word, (frequency.get(word) ?? 0) + 1)
}

// Adjacent transpositions count as one edit, as in "graduatoin".
function editDistance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => i === 0 ? j : j === 0 ? i : 0))
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      )
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1)
      }
    }
  }
  return rows[a.length][b.length]
}

function correctSpelling(word: string): string {
  if (frequency.has(word) || word.length < 4 || word.length > 32) return word
  const limit = word.length >= 8 ? 2 : 1
  let closest = word
  let distance = limit + 1
  let tied = false
  for (const candidate of frequency.keys()) {
    if (Math.abs(candidate.length - word.length) > limit) continue
    const nextDistance = editDistance(word, candidate)
    if (nextDistance < distance) {
      closest = candidate
      distance = nextDistance
      tied = false
    } else if (nextDistance === distance) {
      tied = true
    }
  }
  return distance <= limit && !tied ? closest : word
}

function weight(word: string): number {
  if (intentWords.has(word)) return 0.5
  if (entities.has(word)) return 2.5
  return 1 + Math.log((entries.length + 1) / ((frequency.get(word) ?? 0) + 1))
}

function noAnswer(): PortfolioAnswer {
  return {
    text: 'I don’t have that detail in Venkat’s profile. You can ask about his education, career, projects, skills or awards, or contact him directly.',
    section: '#contact',
    linkLabel: 'View contact options'
  }
}

export function answerPortfolioQuestion(question: string): PortfolioAnswer {
  const normalized = normalize(question)
  if (!normalized.length) {
    return { text: 'Ask me about Venkat’s education, experience, skills or projects.' }
  }
  if (/^(hi|hello|hey)[!. ]*$/i.test(question.trim())) {
    return { text: 'Hi! Ask me about Venkat’s education, experience, skills or projects.' }
  }

  const query = Array.from(new Set(normalized.map(correctSpelling)))
  const exact = entries.find(entry => entry.phrases.some(phrase =>
    phrase.length === query.length && query.every(word => phrase.includes(word))
  ))
  if (exact) return { text: exact.answer, section: exact.section, linkLabel: exact.linkLabel }

  const content = query.filter(word => !intentWords.has(word))
  if (!content.length) return noAnswer()
  const namedEntities = query.filter(word => entities.has(word))
  const contentWeight = content.reduce((sum, word) => sum + weight(word), 0)
  const queryWeight = query.reduce((sum, word) => sum + weight(word), 0)
  let best: typeof entries[number] | undefined
  let bestScore = 0
  let bestCoverage = 0

  for (const entry of entries) {
    const entryWords = new Set(entry.phrases.flat())
    if (!namedEntities.every(word => entryWords.has(word))) continue
    // Reasons require a documented reason, not merely a related date or role.
    if (query.includes('why') && !entryWords.has('why')) continue

    for (const phrase of entry.phrases) {
      const matching = query.filter(word => phrase.includes(word))
      const contentMatch = content.filter(word => phrase.includes(word))
      if (!contentMatch.length) continue

      const coverage = contentMatch.reduce((sum, word) => sum + weight(word), 0) / contentWeight
      const overlap = matching.reduce((sum, word) => sum + weight(word), 0)
      const phraseWeight = phrase.reduce((sum, word) => sum + weight(word), 0)
      const similarity = (2 * overlap) / (queryWeight + phraseWeight)
      const score = 0.65 * coverage + 0.35 * similarity
      if (score > bestScore) {
        best = entry
        bestScore = score
        bestCoverage = coverage
      }
    }
  }

  // A nearby phrase must still cover the substance of the question.
  if (best && bestCoverage >= 0.6 && bestScore >= 0.58) {
    return { text: best.answer, section: best.section, linkLabel: best.linkLabel }
  }
  return noAnswer()
}
