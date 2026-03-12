'use client'
import { useState, useEffect, useCallback, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { QUESTIONS, COURSES } from '@/lib/data'

const TOTAL_TIME = 15 * 60 // 15 minutes in seconds

function QuizContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const courseId = searchParams.get('course') || 'webdev-101'
  const course = COURSES.find(c => c.id === courseId) || COURSES[0]

  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(Array(QUESTIONS.length).fill(null))
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)

  const finishQuiz = useCallback((finalAnswers: (number | null)[]) => {
    const score = finalAnswers.reduce((acc, ans, i) =>
      ans === QUESTIONS[i].correct ? acc + 1 : acc, 0)
    const pct = Math.round((score / QUESTIONS.length) * 100)
    const passed = pct >= course.passingScore
    router.push(`/result?score=${pct}&course=${courseId}&passed=${passed}&correct=${score}&total=${QUESTIONS.length}`)
  }, [course.passingScore, courseId, router])

  useEffect(() => {
    if (!started || finished) return
    const t = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(t)
          setFinished(true)
          finishQuiz(answers)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [started, finished, answers, finishQuiz])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const timeProgress = (timeLeft / TOTAL_TIME) * 100
  const timerColor = timeLeft < 60 ? '#ef4444' : timeLeft < 180 ? '#f59e0b' : 'var(--gold)'

  const handleSelect = (idx: number) => {
    if (revealed) return
    setSelected(idx)
  }

  const handleNext = () => {
    if (selected === null) return
    const newAnswers = [...answers]
    newAnswers[current] = selected
    setAnswers(newAnswers)

    if (!revealed) {
      setRevealed(true)
      return
    }

    if (current + 1 >= QUESTIONS.length) {
      finishQuiz(newAnswers)
    } else {
      setCurrent(current + 1)
      setSelected(null)
      setRevealed(false)
    }
  }

  const q = QUESTIONS[current]
  const progress = ((current) / QUESTIONS.length) * 100

  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-pattern" style={{ background: 'var(--navy)' }}>
        <div className="max-w-lg w-full card p-10 text-center fade-in-up">
          <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-6"
            style={{ background: 'rgba(201,168,76,0.15)' }}>📋</div>
          <h1 className="font-display text-3xl font-bold mb-2">Admission Quiz</h1>
          <p className="mb-1" style={{ color: 'var(--gold)' }}>{course.title}</p>
          <p className="text-sm mb-8" style={{ color: 'rgba(250,247,240,0.55)' }}>
            You need {course.passingScore}% or higher to pass
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8 text-left">
            {[
              ['❓', 'Questions', `${QUESTIONS.length} MCQ`],
              ['⏱️', 'Time Limit', '15 minutes'],
              ['✅', 'Passing Score', `${course.passingScore}%+`],
              ['📜', 'On Passing', 'Certificate + Enrollment'],
            ].map(([icon, label, value]) => (
              <div key={label} className="p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }}>
                <div className="text-lg mb-1">{icon}</div>
                <div className="text-xs mb-1" style={{ color: 'rgba(250,247,240,0.45)' }}>{label}</div>
                <div className="text-sm font-semibold" style={{ color: 'var(--cream)' }}>{value}</div>
              </div>
            ))}
          </div>

          <button className="btn-gold w-full text-lg py-4" onClick={() => setStarted(true)}>
            Begin Quiz →
          </button>
          <Link href="/" className="block mt-4 text-sm" style={{ color: 'rgba(250,247,240,0.4)' }}>
            ← Back to courses
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-pattern" style={{ background: 'var(--navy)' }}>
      {/* Header bar */}
      <div className="sticky top-0 z-10 px-6 py-3 flex items-center justify-between"
        style={{ background: 'rgba(11,20,38,0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
        <Link href="/" className="font-display text-lg font-bold gold-text">EduQuest</Link>

        {/* Timer */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-full"
          style={{ background: 'rgba(255,255,255,0.06)', border: `1px solid ${timerColor}40` }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={timerColor} strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          <span className="font-mono text-sm font-semibold" style={{ color: timerColor }}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        </div>

        <div className="text-sm" style={{ color: 'rgba(250,247,240,0.5)' }}>
          Q {current + 1} / {QUESTIONS.length}
        </div>
      </div>

      {/* Progress */}
      <div className="w-full h-1" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>

      {/* Time progress */}
      <div className="w-full h-0.5" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <div style={{ width: `${timeProgress}%`, height: '100%', background: timerColor, transition: 'width 1s linear, background 0.3s' }} />
      </div>

      {/* Question */}
      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="fade-in-up" key={current}>
          {/* Question number badge */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: 'var(--gold)', color: 'var(--navy)' }}>
              {current + 1}
            </span>
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'rgba(250,247,240,0.4)' }}>
              Question {current + 1} of {QUESTIONS.length}
            </span>
          </div>

          <h2 className="font-display text-2xl font-bold mb-8 leading-relaxed">
            {q.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {q.options.map((opt, idx) => {
              let cls = 'option-btn'
              if (revealed) {
                if (idx === q.correct) cls += ' correct'
                else if (idx === selected && idx !== q.correct) cls += ' wrong'
                else cls += ' opacity-50'
              } else if (selected === idx) {
                cls += ' selected'
              }

              return (
                <button key={idx} className={cls} onClick={() => handleSelect(idx)} disabled={revealed}>
                  <span className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                    style={{
                      background: revealed
                        ? idx === q.correct ? '#22c55e' : idx === selected ? '#ef4444' : 'rgba(255,255,255,0.08)'
                        : selected === idx ? 'var(--gold)' : 'rgba(255,255,255,0.08)',
                      color: revealed ? '#fff' : selected === idx ? 'var(--navy)' : 'rgba(250,247,240,0.6)'
                    }}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                  {revealed && idx === q.correct && <span className="ml-auto text-green-400">✓</span>}
                  {revealed && idx === selected && idx !== q.correct && <span className="ml-auto text-red-400">✗</span>}
                </button>
              )
            })}
          </div>

          {/* Explanation */}
          {revealed && q.explanation && (
            <div className="p-4 rounded-lg mb-6 fade-in-up" style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)' }}>
              <p className="text-xs font-semibold mb-1" style={{ color: 'var(--gold)' }}>💡 Explanation</p>
              <p className="text-sm" style={{ color: 'rgba(250,247,240,0.75)' }}>{q.explanation}</p>
            </div>
          )}

          <button
            className="btn-gold w-full py-4 text-base"
            onClick={handleNext}
            disabled={selected === null}>
            {!revealed
              ? 'Check Answer'
              : current + 1 >= QUESTIONS.length
              ? 'View Results →'
              : 'Next Question →'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{background:'var(--navy)'}}>
      <div style={{color:'var(--gold)'}}>Loading quiz...</div>
    </div>}>
      <QuizContent />
    </Suspense>
  )
}
