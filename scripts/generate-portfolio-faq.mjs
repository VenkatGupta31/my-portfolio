import { readFile, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const bank = JSON.parse(await readFile(new URL('src/app/data/portfolioFaq.json', root), 'utf8'))
const sections = bank.map(group =>
  `## ${group.category}\n\n` + group.items.map((item, index) =>
    `### ${index + 1}. ${item.question}\n\n${item.answer}\n`
  ).join('\n')
)
const document = '# Portfolio assistant question bank\n\n' +
  'Answers are based on the current CV and portfolio contact details. Edit `src/app/data/portfolioFaq.json` to update the assistant, then run `node scripts/generate-portfolio-faq.mjs` to refresh this document.\n\n' +
  sections.join('\n')

await writeFile(new URL('docs/portfolio-faq.md', root), document)
