import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  title: '2026 深度房贷计算器 - LPR 利率调整｜公积金贷款计算｜提前还款计算器',
  description: '专业的房贷模拟决策工具，支持 LPR 利率重定价、商贷 + 公积金组合贷、等额本息/等额本金、多次提前还款（减月供/减年限）全周期时间轴事件模拟。精准计算利息差异、还款周期变化，提供剩余本金趋势对比图和完整还款计划表。',
  keywords: ['房贷计算器', 'LPR 利率', '公积金贷款', '提前还款', '等额本息', '等额本金', '2026 房贷计算器', '商贷组合贷', '房贷利息计算', '购房贷款'],
  authors: [{ name: 'Deep Mortgage Calculator' }],
  creator: 'Deep Mortgage Calculator',
  openGraph: {
    title: '2026 深度房贷计算器 - LPR 利率调整｜公积金贷款计算｜提前还款计算器',
    description: '专业的房贷模拟决策工具，支持 LPR 利率重定价、组合贷、提前还款等多种场景',
    type: 'website',
    locale: 'zh_CN',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <head>
        {/* Google AdSense 自动广告 */}
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossOrigin="anonymous"></script>
        {/* DNS Prefetch for performance */}
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
