import { Page, PageHead } from '../components/layout/Page'
import { useContent } from '../content/store'

const TITLES = {
  privacy: 'Политика обработки персональных данных',
  consent: 'Согласие на обработку персональных данных',
} as const

/** /privacy and /consent — text comes from the admin panel (content.legal). */
export function LegalPage({ kind }: { kind: keyof typeof TITLES }) {
  const { legal, contact } = useContent()
  const text = legal[kind].trim()
  const paragraphs = text ? text.split(/\n\s*\n/) : []

  return (
    <Page>
      <PageHead kicker="Документы" title={TITLES[kind]} />
      <article className="mx-auto mt-14 mb-24 flex w-full max-w-3xl flex-col gap-4 px-6 text-[0.95rem] leading-relaxed text-ink-soft sm:px-10">
        {paragraphs.length > 0 ? (
          paragraphs.map((p, i) => (
            <p key={i} className="whitespace-pre-line">
              {p}
            </p>
          ))
        ) : (
          <p>
            Документ готовится к публикации. По вопросам обработки персональных данных пишите на{' '}
            <a href={`mailto:${contact.email}`} className="underline underline-offset-2 hover:text-ink">
              {contact.email}
            </a>
            .
          </p>
        )}
      </article>
    </Page>
  )
}
