import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { Geist, Geist_Mono } from 'next/font/google'
import { dark } from '@clerk/ui/themes'
import { Toaster } from '@/components/ui/sonner'
import AppShell from '@/components/AppShell'
import './globals.css'
import { UpgradeDialougeProvider } from '../components/upgradeDialouge'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Outpost',
  description: 'Your AI-powered collaborative workspace',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider
      appearance={{
        theme: dark,
        variables: {
          colorPrimary: 'oklch(0.74 0.16 55)',
        },
      }}
    >
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      >
        <body className="min-h-full flex flex-col">
          <UpgradeDialougeProvider>
            <AppShell>{children}</AppShell>
          </UpgradeDialougeProvider>
          <Toaster richColors />
        </body>
      </html>
    </ClerkProvider>
  )
}