'use client'

import { useEffect, useState } from 'react'

interface AdSenseProps {
  slot: string
  format?: 'auto' | 'fluid' | 'rectangle'
  layout?: 'in-article' | 'in-feed'
  className?: string
}

/**
 * Google AdSense 广告组件
 * 
 * 使用说明：
 * 1. 在 app/layout.tsx 中已添加 AdSense 脚本（需要替换你的 client ID）
 * 2. 在不同位置放置不同 slot 的广告单元
 * 3. 首次加载可能需要几秒钟
 */
export function AdSense({ slot, format = 'auto', layout, className = '' }: AdSenseProps) {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      // @ts-ignore
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      setLoaded(true)
    } catch (e) {
      console.error('AdSense error:', e)
    }
  }, [])

  return (
    <div className={`my-6 ${className}`}>
      {/* 占位提示 - 蓝色背景 */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg p-4 mb-2 shadow-md">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-semibold text-sm">💰 广告位：{slot}</span>
          </div>
          <span className="text-xs bg-white/20 px-2 py-1 rounded">{format} 格式</span>
        </div>
        <p className="text-blue-100 text-xs mt-2">
          ⚠️ 请在 AdSense 后台创建广告单元后替换 slot ID，并配置 data-ad-client
        </p>
      </div>

      {!loaded && (
        <div className="h-[100px] bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 text-sm animate-pulse">
          加载中...
        </div>
      )}
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
        {...(layout && { 'data-ad-layout': layout })}
      />
    </div>
  )
}

/**
 * 原生广告卡片（适合在结果下方展示）
 */
export function NativeAd({ title = '贷款推荐', description = '比较不同银行的贷款利率，找到最适合您的方案', cta = '立即查看', href = '#', className = '' }: {
  title?: string
  description?: string
  cta?: string
  href?: string
  className?: string
}) {
  return (
    <div className={`bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 my-6 border border-blue-100 dark:border-gray-600 ${className}`}>
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            {description}
          </p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            {cta} →
          </a>
        </div>
        <div className="text-xs text-gray-400 dark:text-gray-500">
          广告
        </div>
      </div>
    </div>
  )
}

/**
 * 联盟营销卡片 - 银行贷款推荐
 */
export function AffiliateCard({ bankName, rate, minAmount, maxAmount, features, applyLink, logoUrl }: {
  bankName: string
  rate: string
  minAmount: string
  maxAmount: string
  features: string[]
  applyLink: string
  logoUrl?: string
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4 mb-4">
        {logoUrl ? (
          <img src={logoUrl} alt={bankName} className="w-16 h-16 object-contain" />
        ) : (
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            {bankName.charAt(0)}
          </div>
        )}
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{bankName}</h4>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-green-600 dark:text-green-400 font-semibold">年化{rate}起</span>
            <span className="text-gray-500 dark:text-gray-400">{minAmount}万 - {maxAmount}万</span>
          </div>
        </div>
      </div>
      
      <ul className="space-y-1 mb-4">
        {features.map((feature, i) => (
          <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      
      <a
        href={applyLink}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="block w-full py-2.5 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-medium rounded-lg text-center transition-all transform hover:scale-[1.02]"
      >
        免费申请
      </a>
      
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 text-center">
        具体额度和利率以实际审批为准
      </p>
    </div>
  )
}

/**
 * 侧边栏广告位
 */
export function SidebarAd() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md sticky top-4">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-3">贷款产品推荐</h3>
      
      <AffiliateCard
        bankName="建设银行"
        rate="3.2%"
        minAmount="50"
        maxAmount="500"
        features={['最快 3 天放款', '等额本息/本金可选', '支持提前还款']}
        applyLink="https://www.ccb.com/"
      />
      
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          广告内容仅供参考，请以实际为准
        </p>
      </div>
    </div>
  )
}
