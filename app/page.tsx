'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLoanStore } from '@/store/loanStore'
import { LoanForm } from '@/components/LoanForm'
import { EventList } from '@/components/EventList'
import { ResultChart } from '@/components/ResultChart'
import { ResultTable } from '@/components/ResultTable'
import { AdSense, NativeAd, SidebarAd } from '@/components/Ads'
import { Moon, Sun, Calculator, Share2, RotateCcw, HelpCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Home() {
  const { isDarkMode, toggleDarkMode, resetToDefaults, exportToUrl } = useLoanStore()
  const [isClient, setIsClient] = useState(false)
  const [showHelp, setShowHelp] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    // 加载 URL 参数
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.toString()) {
        useLoanStore.getState().loadFromUrl(params)
      }
    }
  }, [])

  const handleShare = () => {
    const urlParams = exportToUrl()
    const shareUrl = `${window.location.origin}${window.location.pathname}?${urlParams}`
    
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('链接已复制到剪贴板！可以分享给朋友了。')
    })
  }

  if (!isClient) {
    return null
  }

  return (
    <div className={cn("min-h-screen transition-colors", isDarkMode ? "dark bg-gray-900" : "bg-gradient-to-br from-blue-50 via-white to-indigo-50")}>
      {/* 头部 */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">深度房贷计算器</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">2026 LPR 利率调整 · 公积金贷款 · 提前还款规划</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                title="分享方案"
              >
                <Share2 className="w-5 h-5" />
              </button>
              
              <button
                onClick={() => setShowHelp(true)}
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                title="使用说明"
              >
                <HelpCircle className="w-5 h-5" />
              </button>

              <button
                onClick={toggleDarkMode}
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                title="切换主题"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={resetToDefaults}
                className="p-2 text-gray-600 dark:text-gray-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                title="重置"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* 左侧表单区 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 起始日期 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                首次还款年月
              </label>
              <div className="flex items-center gap-3 flex-wrap">
                {/* 年份下拉框 */}
                <div className="relative">
                  <select
                    value={useLoanStore.getState().startDate.split('-')[0]}
                    onChange={(e) => {
                      const year = e.target.value
                      const [, month] = useLoanStore.getState().startDate.split('-')
                      useLoanStore.getState().setStartDate(`${year}-${month}`)
                    }}
                    className="appearance-none px-6 py-2.5 pr-8 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white cursor-pointer transition-all font-medium"
                  >
                    {Array.from({ length: 1101 }, (_, i) => {
                      const year = 1900 + i
                      return (
                        <option key={year} value={year}>
                          {year}年
                        </option>
                      )
                    })}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* 月份下拉框 */}
                <div className="relative">
                  <select
                    value={parseInt(useLoanStore.getState().startDate.split('-')[1]).toString()}
                    onChange={(e) => {
                      const [year] = useLoanStore.getState().startDate.split('-')
                      const month = parseInt(e.target.value).toString().padStart(2, '0')
                      useLoanStore.getState().setStartDate(`${year}-${month}`)
                    }}
                    className="appearance-none px-6 py-2.5 pr-8 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white cursor-pointer transition-all font-medium"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(month => (
                      <option key={month} value={month}>
                        {month}月
                      </option>
                    ))}
                  </select>
                  <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                {/* 中文标签显示 */}
                <div className="hidden md:flex items-center px-4 py-2.5 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800 border border-blue-200 dark:border-gray-600 rounded-lg">
                  <svg className="w-5 h-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300 font-medium whitespace-nowrap">
                    {(() => {
                      const [year, month] = useLoanStore.getState().startDate.split('-')
                      return `${year}年${parseInt(month).toString()}月`
                    })()}
                  </span>
                </div>
              </div>
            </div>

            {/* 贷款信息 */}
            <LoanForm />

            {/* 事件管理 */}
            <EventList />

            {/* 广告位 1 - 结果上方 */}
            <AdSense slot="1234567890" format="fluid" />

            {/* 原生广告 */}
            <NativeAd
              title="💰 比较银行贷款利率"
              description="多家银行在线对比，快速找到最适合您的贷款方案，免费申请"
              cta="立即比较"
              href="#"
            />
          </div>

          {/* 右侧结果区 */}
          <div className="space-y-6">
            {/* 侧边栏广告 */}
            <SidebarAd />

            {/* 图表和结果 */}
            <ResultChart />
            
            {/* 广告位 2 */}
            <AdSense slot="0987654321" format="rectangle" />
          </div>
        </div>

        {/* 还款计划表（全宽） */}
        <div className="mt-6">
          <ResultTable />
        </div>

        {/* 广告位 3 - 表格下方 */}
        <AdSense slot="1122334455" format="auto" />
      </main>

      {/* 页脚 */}
      <footer className="mt-16 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-gray-900 dark:text-white font-bold text-lg mb-1 flex items-center gap-2 justify-center md:justify-start">
                <Calculator className="w-5 h-5 text-blue-600" />
                深度房贷计算器
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                © 2026 深度房贷计算器 · 仅供参考，请以实际为准
              </p>
            </div>

            <div className="flex items-center gap-8 text-sm font-medium">
              <Link href="/about" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                关于我们
              </Link>
              <Link href="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                隐私政策
              </Link>
              <a href="mailto:88888888@selhosthub.cc.cd" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                联系支持
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800/50 text-center">
            <p className="text-xs text-gray-400 dark:text-gray-500 max-w-2xl mx-auto leading-relaxed">
              本工具基于标准贷款计算公式，实际还款金额可能因银行政策、四舍五入等因素略有差异。
              通过使用本工具，即表示您同意我们的隐私政策和免责声明。
            </p>
          </div>
        </div>
      </footer>

      {/* 帮助弹窗 */}
      {showHelp && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={() => setShowHelp(false)}
        >
          <div 
            className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <HelpCircle className="w-6 h-6" />
                使用说明
              </h2>
            </div>
            
            <div className="p-6 space-y-6 text-gray-700 dark:text-gray-300">
              <section>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-lg">📌 核心功能</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span>支持<strong>商贷 + 公积金组合贷</strong>，可独立设置金额、利率和期限</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span><strong>LPR 利率调整</strong>：添加多个利率变动事件，支持拖拽排序</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span><strong>提前还款</strong>：多次还款模拟，可选"减月供"或"减年限"策略</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-1">•</span>
                    <span><strong>实时对比</strong>：原计划 vs 新计划，直观显示利息节省和周期变化</span>
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-lg">🎯 使用技巧</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span><strong>缩短年限</strong>通常比减少月供能节省更多利息</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>使用<strong>分享功能</strong>保存方案，通过 URL 随时访问</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500">✓</span>
                    <span>拖拽事件卡片可调整顺序，方便对比不同场景</span>
                  </li>
                </ul>
              </section>

              <section>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-lg">⚠️ 重要提示</h3>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 text-sm">
                  <p className="mb-2">本工具的计算结果基于标准公式，实际情况可能存在差异：</p>
                  <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                    <li>• 银行计息口径、扣款顺序可能不同</li>
                    <li>• 四舍五入精度处理会带来末期微小差异</li>
                    <li>• 罚息、违约金等政策未包含在模拟中</li>
                    <li>• 最终结果请以贷款合同与银行实际扣款为准</li>
                  </ul>
                </div>
              </section>
            </div>

            <div className="sticky bottom-0 border-t border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-900 rounded-b-2xl">
              <button
                onClick={() => setShowHelp(false)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
