'use client'
import { useState } from 'react'
import Link from 'next/link'
import { QUESTIONS, Question, COURSES } from '@/lib/data'

export default function AdminPage() {
  const [questions, setQuestions] = useState<Question[]>(QUESTIONS)
  const [editing, setEditing] = useState<Question | null>(null)
  const [creating, setCreating] = useState(false)
  const [activeTab, setActiveTab] = useState<'questions' | 'courses'>('questions')
  const [search, setSearch] = useState('')
  const [saved, setSaved] = useState(false)

  const blank: Question = { id: Date.now(), question: '', options: ['', '', '', ''], correct: 0, explanation: '' }
  const [form, setForm] = useState<Question>(blank)

  const filtered = questions.filter(q => q.question.toLowerCase().includes(search.toLowerCase()))

  const startEdit = (q: Question) => { setEditing(q); setForm({ ...q }); setCreating(false) }
  const startCreate = () => { setCreating(true); setEditing(null); setForm({ ...blank, id: Date.now() }) }

  const handleSave = () => {
    if (!form.question.trim() || form.options.some(o => !o.trim())) return
    if (editing) {
      setQuestions(qs => qs.map(q => q.id === editing.id ? form : q))
    } else {
      setQuestions(qs => [...qs, form])
    }
    setEditing(null)
    setCreating(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleDelete = (id: number) => {
    if (confirm('Delete this question?')) {
      setQuestions(qs => qs.filter(q => q.id !== id))
    }
  }

  const isFormOpen = editing !== null || creating

  return (
    <div className="min-h-screen" style={{ background: 'var(--navy)' }}>
      {/* Sidebar */}
      <div className="flex">
        <aside className="w-64 min-h-screen p-6 flex-shrink-0"
          style={{ background: 'var(--navy-mid)', borderRight: '1px solid rgba(201,168,76,0.15)' }}>
          <Link href="/" className="flex items-center gap-2 mb-10">
            <span className="font-display text-xl font-bold gold-text">EduQuest</span>
          </Link>

          <nav className="space-y-1">
            {[
              { id: 'questions', icon: '❓', label: 'Questions' },
              { id: 'courses', icon: '📚', label: 'Courses' },
            ].map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id as any)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all text-sm"
                style={{
                  background: activeTab === t.id ? 'rgba(201,168,76,0.12)' : 'transparent',
                  color: activeTab === t.id ? 'var(--gold)' : 'rgba(250,247,240,0.55)',
                  border: activeTab === t.id ? '1px solid rgba(201,168,76,0.2)' : '1px solid transparent',
                }}>
                <span>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)', marginTop: '20px' }}>
            <Link href="/" className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg"
              style={{ color: 'rgba(250,247,240,0.4)' }}>
              ← Back to Site
            </Link>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-8">
          {activeTab === 'questions' && (
            <>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="font-display text-3xl font-bold">Question Bank</h1>
                  <p className="text-sm mt-1" style={{ color: 'rgba(250,247,240,0.45)' }}>
                    {questions.length} questions total
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {saved && (
                    <span className="text-green-400 text-sm flex items-center gap-1">✓ Saved</span>
                  )}
                  <button className="btn-gold py-2 px-5 text-sm" onClick={startCreate}>
                    + Add Question
                  </button>
                </div>
              </div>

              {/* Search */}
              <div className="mb-6">
                <input className="input-field max-w-sm" placeholder="Search questions..."
                  value={search} onChange={e => setSearch(e.target.value)} />
              </div>

              {/* Form */}
              {isFormOpen && (
                <div className="card p-6 mb-6 fade-in-up">
                  <h3 className="font-display text-xl font-bold mb-5 gold-text">
                    {editing ? 'Edit Question' : 'New Question'}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'rgba(250,247,240,0.55)' }}>
                        Question Text
                      </label>
                      <textarea className="input-field" rows={2}
                        value={form.question} onChange={e => setForm(f => ({ ...f, question: e.target.value }))}
                        placeholder="Enter your question..." style={{ resize: 'none' }} />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'rgba(250,247,240,0.55)' }}>
                        Answer Options (click radio to mark correct)
                      </label>
                      <div className="space-y-2">
                        {form.options.map((opt, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <button onClick={() => setForm(f => ({ ...f, correct: i }))}
                              className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center transition-all"
                              style={{
                                background: form.correct === i ? 'var(--gold)' : 'rgba(255,255,255,0.08)',
                                border: `2px solid ${form.correct === i ? 'var(--gold)' : 'rgba(255,255,255,0.2)'}`
                              }}>
                              {form.correct === i && <div className="w-2 h-2 rounded-full" style={{ background: 'var(--navy)' }} />}
                            </button>
                            <input className="input-field" value={opt}
                              placeholder={`Option ${String.fromCharCode(65 + i)}`}
                              onChange={e => {
                                const opts = [...form.options]
                                opts[i] = e.target.value
                                setForm(f => ({ ...f, options: opts }))
                              }} />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'rgba(250,247,240,0.55)' }}>
                        Explanation (optional)
                      </label>
                      <textarea className="input-field" rows={2}
                        value={form.explanation || ''} onChange={e => setForm(f => ({ ...f, explanation: e.target.value }))}
                        placeholder="Explain the correct answer..." style={{ resize: 'none' }} />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button className="btn-gold py-2 px-6" onClick={handleSave}>
                        {editing ? 'Save Changes' : 'Add Question'}
                      </button>
                      <button className="btn-ghost py-2 px-6" onClick={() => { setEditing(null); setCreating(false) }}>
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Questions list */}
              <div className="space-y-3">
                {filtered.map((q, i) => (
                  <div key={q.id} className="card p-5 flex items-start gap-4 group">
                    <span className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--gold)' }}>
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium mb-2" style={{ color: 'var(--cream)' }}>{q.question}</p>
                      <div className="flex flex-wrap gap-2">
                        {q.options.map((opt, oi) => (
                          <span key={oi} className="text-xs px-2 py-1 rounded"
                            style={{
                              background: oi === q.correct ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.05)',
                              color: oi === q.correct ? '#22c55e' : 'rgba(250,247,240,0.5)',
                              border: oi === q.correct ? '1px solid rgba(34,197,94,0.3)' : '1px solid transparent'
                            }}>
                            {String.fromCharCode(65 + oi)}: {opt}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 rounded-lg text-xs transition-all" onClick={() => startEdit(q)}
                        style={{ background: 'rgba(201,168,76,0.1)', color: 'var(--gold)' }}>✏️</button>
                      <button className="p-2 rounded-lg text-xs transition-all" onClick={() => handleDelete(q.id)}
                        style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>🗑️</button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'courses' && (
            <>
              <div className="mb-6">
                <h1 className="font-display text-3xl font-bold">Courses</h1>
                <p className="text-sm mt-1" style={{ color: 'rgba(250,247,240,0.45)' }}>{COURSES.length} active courses</p>
              </div>
              <div className="grid gap-4">
                {COURSES.map(c => (
                  <div key={c.id} className="card p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-display text-xl font-bold mb-1">{c.title}</h3>
                        <p className="text-sm mb-3" style={{ color: 'rgba(250,247,240,0.55)' }}>{c.description}</p>
                        <div className="flex gap-4 text-xs" style={{ color: 'rgba(250,247,240,0.45)' }}>
                          <span>⏱ {c.duration}</span>
                          <span>📊 {c.level}</span>
                          <span>🎯 Pass: {c.passingScore}%</span>
                        </div>
                      </div>
                      <Link href={`/quiz?course=${c.id}`} className="btn-ghost py-2 px-4 text-xs">
                        Preview Quiz
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}
