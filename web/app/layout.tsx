import type { Metadata, Viewport } from 'next'
import { Montserrat, Open_Sans, Playfair_Display } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })
const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-open-sans' })
const playfairDisplay = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Mahesh Auto Garage | Royal Enfield Custom Builds & Auto Parts in Vadodara',
  description: 'Premium Royal Enfield custom builds, engine tuning, genuine auto parts & accessories in Vadodara. Since 2003. 100% customer satisfaction. Get a custom quote today!',
  keywords: 'Royal Enfield, custom builds, auto parts, Vadodara, motorcycle garage, engine tuning, bike modification',
  openGraph: {
    title: 'Mahesh Auto Garage | Royal Enfield Specialists in Vadodara',
    description: 'Precision Builds. Genuine Parts. Ultimate Ride Experience. Since 2003.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${montserrat.variable} ${openSans.variable} ${playfairDisplay.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
