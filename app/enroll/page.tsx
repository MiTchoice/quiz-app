'use client'
import { useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { COURSES } from '@/lib/data'

function EnrollContent() {
  const params = useSearchParams()
  const router = useRouter()
  const courseId = params.get('course') || 'webdev-101'
  const score = params.get('score') || '0'
  const course = COURSES.find(c => c.id === courseId) || COURSES[0]

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    dob: '', gender: '', address: '', city: '',
    state: '', education: '', motivation: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [step, setStep] = useState(1)

  const update = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const validateStep1 = () => {
    const e: Record<string, string> = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.lastName.trim()) e.lastName = 'Required'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (!form.phone.trim() || form.phone.length < 10) e.phone = 'Valid phone required'
    if (!form.dob) e.dob = 'Required'
    if (!form.gender) e.gender = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validateStep2 = () => {
    const e: Record<string, string> = {}
    if (!form.address.trim()) e.address = 'Required'
    if (!form.city.trim()) e.city = 'Required'
    if (!form.state.trim()) e.state = 'Required'
    if (!form.education) e.education = 'Required'
    if (!form.motivation.trim() || form.motivation.length < 30) e.motivation = 'Please write at least 30 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2)
  }

  const handleSubmit = async () => {
    if (!validateStep2()) return
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1500))
    router.push(`/certificate?name=${encodeURIComponent(form.firstName + ' ' + form.lastName)}&course=${courseId}&score=${score}&email=${encodeURIComponent(form.email)}`)
  }

  const Field = ({ k, label, type = 'text', placeholder = '', options }: {
    k: string, label: string, type?: string, placeholder?: string, options?: string[]
  }) => (
    <div>
      <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'rgba(250,247,240,0.55)' }}>
        {label}
      </label>
      {options ? (
        <select className="input-field" value={form[k as keyof typeof form]} onChange={e => update(k, e.target.value)}
          style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid ${errors[k] ? '#ef4444' : 'rgba(201,168,76,0.25)'}` }}>
          <option value="">Select {label}</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input type={type} className="input-field" value={form[k as keyof typeof form]} placeholder={placeholder}
          onChange={e => update(k, e.target.value)}
          style={{ borderColor: errors[k] ? '#ef4444' : undefined }} />
      )}
      {errors[k] && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors[k]}</p>}
    </div>
  )

  return (
    <div className="min-h-screen bg-pattern py-12 px-6" style={{ background: 'var(--navy)' }}>
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4"
            style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}>
            <span className="text-green-400 text-xs font-semibold">✓ Quiz Passed — Score: {score}%</span>
          </div>
          <h1 className="font-display text-4xl font-bold mb-2">
            Enrollment <span className="gold-text">Form</span>
          </h1>
          <p style={{ color: 'rgba(250,247,240,0.55)' }}>{course.title}</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-8">
          {[1, 2].map(s => (
            <div key={s} className="flex items-center gap-3 flex-1">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                style={{
                  background: step >= s ? 'var(--gold)' : 'rgba(255,255,255,0.08)',
                  color: step >= s ? 'var(--navy)' : 'rgba(250,247,240,0.4)'
                }}>
                {s}
              </div>
              <span className="text-sm" style={{ color: step >= s ? 'var(--cream)' : 'rgba(250,247,240,0.35)' }}>
                {s === 1 ? 'Personal Info' : 'Academic Details'}
              </span>
              {s < 2 && <div className="flex-1 h-px" style={{ background: step > s ? 'var(--gold)' : 'rgba(255,255,255,0.1)' }} />}
            </div>
          ))}
        </div>

        <div className="card p-8 fade-in-up">
          {step === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Field k="firstName" label="First Name" placeholder="John" />
                <Field k="lastName" label="Last Name" placeholder="Doe" />
              </div>
              <Field k="email" label="Email Address" type="email" placeholder="john@example.com" />
              <Field k="phone" label="Phone Number" placeholder="+1 234 567 8900" />
              <div className="grid grid-cols-2 gap-4">
                <Field k="dob" label="Date of Birth" type="date" />
                <Field k="gender" label="Gender" options={['Male', 'Female', 'Non-binary', 'Prefer not to say']} />
              </div>
              <button className="btn-gold w-full py-4 mt-2" onClick={handleNext}>
                Continue →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <Field k="address" label="Street Address" placeholder="123 Main St" />
              <div className="grid grid-cols-2 gap-4">
                <Field k="city" label="City" placeholder="New York" />
                <Field k="state" label="State / Country" placeholder="NY, USA" />
              </div>
              <Field k="education" label="Highest Education" options={[
                'High School', 'Some College', "Associate's Degree",
                "Bachelor's Degree", "Master's Degree", 'PhD or higher'
              ]} />
              <div>
                <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: 'rgba(250,247,240,0.55)' }}>
                  Why do you want to join this course?
                </label>
                <textarea className="input-field" rows={4} value={form.motivation}
                  placeholder="Tell us about your goals and motivation..."
                  onChange={e => update('motivation', e.target.value)}
                  style={{ resize: 'none', borderColor: errors.motivation ? '#ef4444' : undefined }} />
                {errors.motivation && <p className="text-xs mt-1" style={{ color: '#ef4444' }}>{errors.motivation}</p>}
                <p className="text-xs mt-1" style={{ color: 'rgba(250,247,240,0.35)' }}>
                  {form.motivation.length}/30 minimum characters
                </p>
              </div>

              <div className="flex gap-3">
                <button className="btn-ghost flex-1 py-4" onClick={() => setStep(1)}>← Back</button>
                <button className="btn-gold flex-1 py-4" onClick={handleSubmit} disabled={submitting}>
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4" strokeDashoffset="10"/>
                      </svg>
                      Processing...
                    </span>
                  ) : 'Get My Certificate 🎓'}
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-center mt-6 text-xs" style={{ color: 'rgba(250,247,240,0.3)' }}>
          🔒 Your information is secure and will only be used for enrollment purposes
        </p>
      </div>
    </div>
  )
}

export default function EnrollPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{background:'var(--navy)'}}>
      <div style={{color:'var(--gold)'}}>Loading...</div>
    </div>}>
      <EnrollContent />
    </Suspense>
  )
}
