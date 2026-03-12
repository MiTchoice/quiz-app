'use client'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { COURSES } from '@/lib/data'

function ResultContent() {
  const params = useSearchParams()
  const score = parseInt(params.get('score') || '0')
  const courseId = params.get('course') || 'webdev-101'
  const passed = params.get('passed') === 'true'
  const correct = parseInt(params.get('correct') || '0')
  const total = parseInt(params.get('total') || '10')
  const course = COURSES.find(c => c.id === courseId) || COURSES[0]

  const circumference = 2 * Math.PI * 54
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-pattern" style={{ background: 'var(--navy)' }}>
      <div className="max-w-lg w-full fade-in-up">
        {/* Score card */}
        <div className="card p-10 text-center mb-6">
          {/* Circular score */}
          <div className="relative w-36 h-36 mx-auto mb-6">
            <svg width="144" height="144" className="-rotate-90">
              <circle cx="72" cy="72" r="54" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8"/>
              <circle cx="72" cy="72" r="54" fill="none"
                stroke={passed ? 'var(--gold)' : '#ef4444'}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1.5s ease' }}/>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-4xl font-bold" style={{ color: passed ? 'var(--gold)' : '#ef4444' }}>
                {score}%
              </span>
              <span className="text-xs mt-1" style={{ color: 'rgba(250,247,240,0.45)' }}>Score</span>
            </div>
          </div>

          <div className="text-4xl mb-3">{passed ? '🎉' : '😔'}</div>
          <h1 className="font-display text-3xl font-bold mb-2">
            {passed ? 'Congratulations!' : 'Better Luck Next Time'}
          </h1>
          <p className="mb-2" style={{ color: passed ? 'var(--gold)' : '#ef4444' }}>
            {passed ? 'You passed the admission quiz!' : 'You did not meet the passing criteria.'}
          </p>
          <p className="text-sm" style={{ color: 'rgba(250,247,240,0.5)' }}>
            {course.title}
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { label: 'Correct', value: correct, color: '#22c55e' },
              { label: 'Wrong', value: total - correct, color: '#ef4444' },
              { label: 'Pass Mark', value: `${course.passingScore}%`, color: 'var(--gold)' },
            ].map(s => (
              <div key={s.label} className="p-3 rounded-lg text-center" style={{ background: 'rgba(255,255,255,0.04)' }}>
                <div className="font-display text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs mt-1" style={{ color: 'rgba(250,247,240,0.45)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        {passed ? (
          <div className="space-y-3">
            <Link href={`/enroll?course=${courseId}&score=${score}`} className="btn-gold w-full py-4 text-base text-center block">
              📝 Complete Enrollment →
            </Link>
            <Link href={`/quiz?course=${courseId}`} className="btn-ghost w-full py-3 text-center block text-sm">
              Retake Quiz
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            <Link href={`/quiz?course=${courseId}`} className="btn-gold w-full py-4 text-base text-center block">
              🔄 Retake Quiz
            </Link>
            <Link href="/" className="btn-ghost w-full py-3 text-center block text-sm">
              ← Choose Different Course
            </Link>
          </div>
        )}

        {/* Feedback message */}
        <div className="mt-6 p-4 rounded-lg text-center" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <p className="text-sm" style={{ color: 'rgba(250,247,240,0.5)' }}>
            {score >= 90 ? '🌟 Exceptional performance! You show great mastery.' :
             score >= 75 ? '💪 Strong result! You have solid foundational knowledge.' :
             score >= 60 ? '👍 Good effort! Review a few topics before starting.' :
             score >= 40 ? '📚 Keep studying! You\'re on the right track.' :
             '💡 Don\'t give up! Review the fundamentals and try again.'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{background:'var(--navy)'}}>
      <div style={{color:'var(--gold)'}}>Loading results...</div>
    </div>}>
      <ResultContent />
    </Suspense>
  )
}
