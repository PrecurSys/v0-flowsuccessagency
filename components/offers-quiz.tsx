'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'
import { quizQuestions, quizResults } from '@/lib/offers-data-v2'

export function OffersQuiz() {
  const [step, setStep] = useState(0)
  const [yesCount, setYesCount] = useState(0)
  const [done, setDone] = useState(false)

  const handleAnswer = (yes: boolean) => {
    const newCount = yes ? yesCount + 1 : yesCount
    if (step < quizQuestions.length - 1) {
      setYesCount(newCount)
      setStep(step + 1)
    } else {
      setYesCount(newCount)
      setDone(true)
    }
  }

  const reset = () => {
    setStep(0)
    setYesCount(0)
    setDone(false)
  }

  const result = quizResults[yesCount]
  const q = quizQuestions[step]

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:px-12 md:py-20">
      <ScrollReveal>
        <div className="rounded-3xl border border-line bg-white p-8 shadow-sm md:p-12">
          <p className="mb-2 text-[12px] font-medium uppercase tracking-[0.15em] text-brand">
            En 30 secondes
          </p>
          <h2 className="mb-8 font-serif text-[24px] leading-tight tracking-[-1px] text-ink md:text-[28px]">
            Votre presence en ligne est-elle au niveau ?
          </h2>

          {!done ? (
            <div>
              {/* Progress */}
              <div className="mb-6 flex gap-2">
                {quizQuestions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      i <= step ? 'bg-brand' : 'bg-line'
                    }`}
                  />
                ))}
              </div>

              {/* Question */}
              <p className="mb-8 text-[17px] font-medium leading-snug text-ink">
                {q.question}
              </p>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => handleAnswer(true)}
                  className="flex-1 cursor-pointer rounded-2xl border border-brand/20 bg-brand/[0.04] px-6 py-4 text-[15px] font-medium text-brand transition-colors hover:bg-brand/[0.08]"
                >
                  Oui
                </button>
                <button
                  onClick={() => handleAnswer(false)}
                  className="flex-1 cursor-pointer rounded-2xl border border-line bg-cream-bg px-6 py-4 text-[15px] font-medium text-ink-muted transition-colors hover:border-ink/20"
                >
                  Non
                </button>
              </div>

              <p className="mt-4 text-center text-[12px] text-ink-muted">
                Question {step + 1} sur {quizQuestions.length}
              </p>
            </div>
          ) : (
            <div className="text-center">
              {/* Result */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand/10 px-5 py-2 text-[13px] font-semibold text-brand">
                Votre profil : {result.label}
              </div>
              <p className="mb-6 text-[16px] leading-relaxed text-ink">
                {result.text}
              </p>
              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/rendez-vous"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-[15px] font-medium text-cream shadow-lg shadow-brand/20 transition-opacity hover:opacity-90"
                >
                  En parler — c&apos;est gratuit <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-[13px] font-medium text-ink-muted transition-colors hover:border-brand hover:text-brand"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Recommencer
                </button>
              </div>
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  )
}
