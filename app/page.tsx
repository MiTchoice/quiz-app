'use client'
import Link from 'next/link'
import { COURSES } from '@/lib/data'

export default function Home() {
  return (
    <main className="min-h-screen bg-pattern" style={{ background: 'var(--navy)' }}>
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-40" />
        <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)' }}>
            <span style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em' }}>
              ADMISSION OPEN 2026
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Prove Your{' '}
            <span className="gold-text">Potential</span>
            <br />
            Unlock Your Future
          </h1>

          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto" style={{ color: 'rgba(250,247,240,0.65)' }}>
            Take our adaptive admission quiz to assess your aptitude and earn a place
            in one of our world-class programs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#courses" className="btn-gold text-lg px-10 py-4">
              Browse Courses →
            </a>
            <Link href="/admin" className="btn-ghost text-lg px-10 py-4">
              Admin Panel
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-5xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-3 gap-6">
          {[
            { value: '2,400+', label: 'Students Enrolled' },
            { value: '94%', label: 'Placement Rate' },
            { value: '10', label: 'Quiz Questions' },
          ].map((stat) => (
            <div key={stat.label} className="card p-6 text-center">
              <div className="font-display text-3xl font-bold gold-text mb-1">{stat.value}</div>
              <div className="text-sm" style={{ color: 'rgba(250,247,240,0.55)' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Courses */}
      <div id="courses" className="max-w-5xl mx-auto px-6 pb-24">
        <h2 className="font-display text-4xl font-bold text-center mb-3">
          Choose Your <span className="gold-text">Course</span>
        </h2>
        <p className="text-center mb-12" style={{ color: 'rgba(250,247,240,0.55)' }}>
          Select a course to begin the admission quiz
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {COURSES.map((course, i) => (
            <div key={course.id} className="card p-6 flex flex-col gap-4 fade-in-up"
              style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl"
                style={{ background: 'rgba(201,168,76,0.15)' }}>
                {['💻', '📊', '🎨'][i]}
              </div>

              <div>
                <h3 className="font-display text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(250,247,240,0.6)' }}>
                  {course.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full text-xs" style={{ background: 'rgba(201,168,76,0.1)', color: 'var(--gold)' }}>
                  {course.duration}
                </span>
                <span className="px-3 py-1 rounded-full text-xs" style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(250,247,240,0.6)' }}>
                  {course.level}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: 'rgba(201,168,76,0.15)' }}>
                <span className="text-xs" style={{ color: 'rgba(250,247,240,0.45)' }}>
                  Pass: {course.passingScore}%+
                </span>
                <Link href={`/quiz?course=${course.id}`} className="btn-gold py-2 px-5 text-sm">
                  Start Quiz
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Footer */}
      <footer className="border-t" style={{ borderColor: 'rgba(201,168,76,0.15)', background: 'rgba(20,28,48,0.5)' }}>
        <div className="max-w-5xl mx-auto px-6 py-8 text-center">
          <p style={{ color: 'rgba(250,247,240,0.6)', fontSize: '0.9rem' }}>
            Made by <span style={{ color: 'var(--gold)', fontWeight: 600 }}>MITRASEN YADAV</span> — M.Tech CSE, NITH
          </p>
        </div>
      </footer>    </main>
  )
}
