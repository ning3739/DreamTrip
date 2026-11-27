import { Outlet, createFileRoute, notFound } from '@tanstack/react-router'
import { MotionConfig } from 'motion/react'
import { isLang, t } from '../../content/i18n'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { PatternStrip } from '../../components/Decor'
import { useLang } from '../../lib/lang'
import { useScrollReveal } from '../../lib/reveal'

export const Route = createFileRoute('/$lang')({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound()
  },
  component: LangLayout,
})

function LangLayout() {
  const lang = useLang()
  useScrollReveal()
  return (
    // reducedMotion="user": Motion components skip transform animations when the OS asks for reduced motion.
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">
        {t(lang).skip}
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <PatternStrip />
      <Footer />
    </MotionConfig>
  )
}
