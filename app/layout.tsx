import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EduQuest — Course Admission Portal',
  description: 'Take the admission quiz and enroll in your dream course',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
