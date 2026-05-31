import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Background Check Tracker — HR Dashboard',
  description: 'Aggregate background check status from multiple providers, automate candidate updates, and flag delays. Built for HR teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="936d9989-7f3b-4309-bdc8-f205a82137ec"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
