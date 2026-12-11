import { useEffect } from 'react'
import { pick, site } from '../content'
import { briefText } from '../content/brief'
import { useLanguage } from '../lib/useLanguage'
import { BriefWizard } from '../components/brief/BriefWizard'
import { Footer } from '../components/Footer'
import { Whatsapp } from '../components/Icons'
import { Navbar } from '../components/Navbar'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { SkipLink } from '../components/SkipLink'

export function Brief() {
  const { language } = useLanguage()

  useEffect(() => {
    document.title =
      language === 'es'
        ? `Brief de proyecto — ${site.name}`
        : `Project brief — ${site.name}`
  }, [language])

  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="contenido" className="pb-20 pt-28 sm:pt-32">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              as="h1"
              eyebrow={pick(briefText.eyebrow, language)}
              title={pick(briefText.title, language)}
              description={pick(briefText.intro, language)}
            />
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500">
              {pick(briefText.note, language)}
            </p>
          </Reveal>

          <BriefWizard />

          <p className="mt-10 flex flex-col items-center justify-center gap-2 text-center text-sm text-slate-400 sm:flex-row">
            <span>
              {language === 'es'
                ? '¿Prefieres responder por WhatsApp?'
                : 'Prefer to answer on WhatsApp?'}
            </span>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-accent-300 transition hover:text-accent-300/80"
            >
              <Whatsapp className="h-4 w-4" />
              {language === 'es' ? 'Escríbeme' : 'Message me'}
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
