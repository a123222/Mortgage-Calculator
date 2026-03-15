'use client'

import { useMemo, useState } from 'react'
import { calculateAll } from '@/lib/calculator'
import { useLoanStore } from '@/store/loanStore'
import { Wallet, Percent, Building, Home, ChevronDown, ChevronUp } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { cn } from '@/lib/utils'

export function ResultTable() {
  const [showDetails, setShowDetails] = useState(false)
  
  const calculationData = useLoanStore(state => {
    return calculateAll(
      state.startDate,
      state.comAmount,
      state.comRate,
      state.comMonths,
      state.comMethod,
      state.fundAmount,
      state.fundRate,
      state.fundMonths,
      state.fundMethod,
      state.rateEvents,
      state.payEvents
    )
  })

  const { finalCom, finalFund, interestSaved, monthsReduced } = calculationData

  // 合并还款计划
  const mergedSchedule = useMemo(() => {
    const maxLen = Math.max(finalCom.schedule.length, finalFund.schedule.length)
    const schedule = []

    for (let i = 0; i < maxLen; i++) {
      const c = finalCom.schedule[i]
      const f = finalFund.schedule[i]
      
      if (!c && !f) continue

      schedule.push({
        idx: i + 1,
        date: c?.date || f?.date,
        totalPay: (c?.pay || 0) + (f?.pay || 0),
        comPay: c?.pay || 0,
        fundPay: f?.pay || 0,
        balance: (c?.balance || 0) + (f?.balance || 0),
        notes: [...(c?.note || []), ...(f?.note || [])],
        isEvent: c?.isEvent || f?.isEvent
      })
    }

    return schedule
  }, [finalCom, finalFund])

  const totalPayment = useMemo(() => {
    return mergedSchedule.reduce((sum, item) => sum + item.totalPay, 0)
  }, [mergedSchedule])

  const totalInterest = finalCom.totalInterest + finalFund.totalInterest

  // 只显示前 12 期和最后 12 期
  const displaySchedule = showDetails ? mergedSchedule : mergedSchedule.slice(0, 12)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
      {/* 统计摘要 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">还款总额</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(totalPayment)}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
            <Percent className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">利息总额</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(totalInterest)}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-commercial rounded-xl flex items-center justify-center">
            <Building className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">商贷利息</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(finalCom.totalInterest)}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400">公积金利息</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">{formatCurrency(finalFund.totalInterest)}</p>
          </div>
        </div>
      </div>

      {/* 节省提示 */}
      {(interestSaved !== 0 || monthsReduced !== 0) && (
        <div className={cn(
          "mx-6 mt-6 p-4 rounded-lg border-2",
          interestSaved > 0 
            ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800" 
            : "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
        )}>
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                {interestSaved > 0 ? '🎉 优化成果显著！' : interestSaved < 0 ? '⚠️ 利息增加提醒' : '无变化'}
              </h4>
              <div className="space-y-1 text-sm">
                {interestSaved !== 0 && (
                  <p className={cn(interestSaved > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400")}>
                    总利息{interestSaved > 0 ? '节省' : '增加'}：<strong>{formatCurrency(Math.abs(interestSaved))}</strong>
                  </p>
                )}
                {monthsReduced !== 0 && (
                  <p className={cn(monthsReduced > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400")}>
                    还款周期{monthsReduced > 0 ? '缩短' : '延长'}：<strong>{Math.abs(monthsReduced)}个月</strong>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 还款明细表 */}
      <div className="p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <span>还款明细表</span>
          <span className="text-xs font-normal text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
            共 {mergedSchedule.length} 期
          </span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200 dark:border-gray-700">
                <th className="py-3 px-4 text-left font-semibold text-gray-700 dark:text-gray-300">期数</th>
                <th className="py-3 px-4 text-left font-semibold text-gray-700 dark:text-gray-300">日期</th>
                <th className="py-3 px-4 text-right font-semibold text-blue-600 dark:text-blue-400">月供合计</th>
                <th className="py-3 px-4 text-right font-semibold text-orange-600 dark:text-orange-400">商贷</th>
                <th className="py-3 px-4 text-right font-semibold text-green-600 dark:text-green-400">公积金</th>
                <th className="py-3 px-4 text-right font-semibold text-gray-700 dark:text-gray-300">剩余本金</th>
                <th className="py-3 px-4 text-left font-semibold text-gray-700 dark:text-gray-300">备注</th>
              </tr>
            </thead>
            <tbody>
              {displaySchedule.map((item, i) => (
                <tr 
                  key={i} 
                  className={cn(
                    "border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors",
                    item.isEvent && "bg-yellow-50 dark:bg-yellow-900/10"
                  )}
                >
                  <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">{item.idx}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400 whitespace-nowrap">{item.date}</td>
                  <td className="py-3 px-4 text-right font-bold text-blue-600 dark:text-blue-400">
                    {formatCurrency(item.totalPay)}
                  </td>
                  <td className="py-3 px-4 text-right text-orange-600 dark:text-orange-400">
                    {item.comPay > 0 ? formatCurrency(item.comPay) : '-'}
                  </td>
                  <td className="py-3 px-4 text-right text-green-600 dark:text-green-400">
                    {item.fundPay > 0 ? formatCurrency(item.fundPay) : '-'}
                  </td>
                  <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-400">
                    {formatCurrency(item.balance)}
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-500 dark:text-gray-400">
                    {item.notes.map((note, j) => (
                      <div key={j} className="flex items-center gap-1">
                        {note.includes('商') && <span className="inline-block px-1.5 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded text-xs">商</span>}
                        {note.includes('公') && <span className="inline-block px-1.5 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded text-xs">公</span>}
                        <span>{note}</span>
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {mergedSchedule.length > 12 && (
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="w-full mt-4 py-3 flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors font-medium"
          >
            {showDetails ? (
              <>
                收起 <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                显示全部 {mergedSchedule.length - 12} 期 <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
