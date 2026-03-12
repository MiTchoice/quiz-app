'use client'
import { Suspense, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { COURSES } from '@/lib/data'

function CertificateContent() {
  const params = useSearchParams()
  const certRef = useRef<HTMLDivElement>(null)

  const name = params.get('name') || 'Student Name'
  const courseId = params.get('course') || 'webdev-101'
  const score = params.get('score') || '0'
  const email = params.get('email') || ''
  const course = COURSES.find(c => c.id === courseId) || COURSES[0]
  const certId = `EQ-${Date.now().toString(36).toUpperCase()}`
  const issueDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

  const handlePrint = () => window.print()

  const handleDownload = async () => {
    try {
      const html2canvas = (await import('html2canvas')).default
      const jsPDF = (await import('jspdf')).default
      const el = certRef.current
      if (!el) return
      const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#FAF7F0' })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
      const pw = pdf.internal.pageSize.getWidth()
      const ph = pdf.internal.pageSize.getHeight()
      pdf.addImage(imgData, 'PNG', 0, 0, pw, ph)
      pdf.save(`EduQuest-Certificate-${name.replace(' ', '-')}.pdf`)
    } catch (e) {
      handlePrint()
    }
  }

  return (
    <div className="min-h-screen bg-pattern py-12 px-6" style={{ background: 'var(--navy)' }}>
      {/* Actions */}
      <div className="no-print max-w-4xl mx-auto mb-8 fade-in-up">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold">
              Your <span className="gold-text">Certificate</span> is Ready! 🎓
            </h1>
            <p className="text-sm mt-1" style={{ color: 'rgba(250,247,240,0.5)' }}>
              Enrollment confirmed for {email}
            </p>
          </div>
          <div className="flex gap-3">
            <button className="btn-ghost py-3 px-6" onClick={handlePrint}>🖨️ Print</button>
            <button className="btn-gold py-3 px-6" onClick={handleDownload}>⬇️ Download PDF</button>
          </div>
        </div>
      </div>

      {/* Certificate */}
      <div ref={certRef} className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl fade-in-up"
        style={{ background: 'linear-gradient(135deg, #FAF7F0 0%, #F0EBE0 100%)', color: '#1a1a2e' }}>

        {/* Top gold bar */}
        <div className="h-3" style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C97A, #C9A84C)' }} />

        <div className="p-14 relative">
          {/* Corner decorations */}
          <div className="absolute top-8 left-8 w-16 h-16 opacity-20">
            <svg viewBox="0 0 64 64" fill="none">
              <rect x="0" y="0" width="40" height="2" fill="#C9A84C"/>
              <rect x="0" y="0" width="2" height="40" fill="#C9A84C"/>
              <rect x="8" y="8" width="24" height="2" fill="#C9A84C" opacity="0.5"/>
              <rect x="8" y="8" width="2" height="24" fill="#C9A84C" opacity="0.5"/>
            </svg>
          </div>
          <div className="absolute top-8 right-8 w-16 h-16 opacity-20" style={{ transform: 'scaleX(-1)' }}>
            <svg viewBox="0 0 64 64" fill="none">
              <rect x="0" y="0" width="40" height="2" fill="#C9A84C"/>
              <rect x="0" y="0" width="2" height="40" fill="#C9A84C"/>
              <rect x="8" y="8" width="24" height="2" fill="#C9A84C" opacity="0.5"/>
              <rect x="8" y="8" width="2" height="24" fill="#C9A84C" opacity="0.5"/>
            </svg>
          </div>
          <div className="absolute bottom-8 left-8 w-16 h-16 opacity-20" style={{ transform: 'scaleY(-1)' }}>
            <svg viewBox="0 0 64 64" fill="none">
              <rect x="0" y="0" width="40" height="2" fill="#C9A84C"/>
              <rect x="0" y="0" width="2" height="40" fill="#C9A84C"/>
            </svg>
          </div>
          <div className="absolute bottom-8 right-8 w-16 h-16 opacity-20" style={{ transform: 'scale(-1,-1)' }}>
            <svg viewBox="0 0 64 64" fill="none">
              <rect x="0" y="0" width="40" height="2" fill="#C9A84C"/>
              <rect x="0" y="0" width="2" height="40" fill="#C9A84C"/>
            </svg>
          </div>

          {/* Institution */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-2">
              <div className="w-px h-8" style={{ background: 'rgba(201,168,76,0.4)' }} />
              <span className="font-display text-2xl font-bold tracking-widest" style={{ color: '#0B1426' }}>
                EduQuest
              </span>
              <div className="w-px h-8" style={{ background: 'rgba(201,168,76,0.4)' }} />
            </div>
            <p className="text-xs tracking-[0.3em] uppercase" style={{ color: '#C9A84C' }}>
              Institute of Excellence
            </p>
          </div>

          {/* Seal */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full flex items-center justify-center relative"
              style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)', boxShadow: '0 4px 20px rgba(201,168,76,0.4)' }}>
              <span className="text-3xl">🎓</span>
              <div className="absolute inset-0 rounded-full" style={{ border: '3px solid rgba(255,255,255,0.4)' }} />
            </div>
          </div>

          {/* Certificate title */}
          <div className="text-center mb-8">
            <h2 className="font-display text-xl tracking-[0.15em] uppercase mb-1" style={{ color: '#666', fontSize: '0.9rem' }}>
              Certificate of Admission
            </h2>
            <div className="w-24 h-px mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }} />
          </div>

          {/* This certifies */}
          <p className="text-center text-sm mb-2" style={{ color: '#777', fontStyle: 'italic' }}>
            This is to certify that
          </p>
          <h1 className="font-display text-5xl font-bold text-center mb-2" style={{ color: '#0B1426', lineHeight: 1.1 }}>
            {name}
          </h1>
          <div className="w-48 h-0.5 mx-auto mb-6" style={{ background: '#C9A84C' }} />

          <p className="text-center text-sm mb-2" style={{ color: '#777', fontStyle: 'italic' }}>
            has successfully passed the admission assessment and is hereby enrolled in
          </p>
          <p className="font-display text-2xl font-bold text-center mb-1" style={{ color: '#0B1426' }}>
            {course.title}
          </p>
          <p className="text-center text-sm mb-8" style={{ color: '#888' }}>
            {course.level} · {course.duration}
          </p>

          {/* Stats row */}
          <div className="flex justify-center gap-16 mb-10">
            {[
              { label: 'Admission Score', value: `${score}%` },
              { label: 'Certificate ID', value: certId },
              { label: 'Issue Date', value: issueDate },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="font-display text-lg font-bold" style={{ color: '#C9A84C' }}>{s.value}</div>
                <div className="text-xs mt-1" style={{ color: '#999' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Signature area */}
          <div className="flex justify-between items-end px-8">
            <div className="text-center">
              <div className="w-32 h-px mb-2" style={{ background: '#C9A84C' }} />
              <p className="text-xs" style={{ color: '#888' }}>Director of Admissions</p>
              <p className="text-xs font-semibold" style={{ color: '#0B1426' }}>EduQuest Institute</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-1">⭐</div>
              <p className="text-xs" style={{ color: '#C9A84C', letterSpacing: '0.1em' }}>VERIFIED</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-px mb-2" style={{ background: '#C9A84C' }} />
              <p className="text-xs" style={{ color: '#888' }}>Academic Registrar</p>
              <p className="text-xs font-semibold" style={{ color: '#0B1426' }}>EduQuest Institute</p>
            </div>
          </div>
        </div>

        {/* Bottom gold bar */}
        <div className="h-3" style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C97A, #C9A84C)' }} />
      </div>

      {/* Next steps */}
      <div className="no-print max-w-4xl mx-auto mt-8">
        <div className="card p-6">
          <h3 className="font-display text-xl font-bold mb-4">🚀 Next Steps</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: '📧', title: 'Check Email', desc: `Confirmation sent to ${email || 'your email'}` },
              { icon: '📅', title: 'Orientation', desc: 'Classes begin next Monday at 9 AM' },
              { icon: '💬', title: 'Join Discord', desc: 'Connect with your cohort members' },
            ].map(s => (
              <div key={s.title} className="p-4 rounded-xl text-center" style={{ background: 'rgba(255,255,255,0.04)' }}>
                <div className="text-2xl mb-2">{s.icon}</div>
                <p className="font-semibold text-sm mb-1">{s.title}</p>
                <p className="text-xs" style={{ color: 'rgba(250,247,240,0.5)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-6">
          <Link href="/" className="text-sm" style={{ color: 'rgba(250,247,240,0.4)' }}>← Back to Home</Link>
        </div>
      </div>
    </div>
  )
}

export default function CertificatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center" style={{background:'var(--navy)'}}>
      <div style={{color:'var(--gold)'}}>Generating certificate...</div>
    </div>}>
      <CertificateContent />
    </Suspense>
  )
}
