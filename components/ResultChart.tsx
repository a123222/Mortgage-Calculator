'use client'

import { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { calculateAll } from '@/lib/calculator'
import { useLoanStore } from '@/store/loanStore'
import { TrendingUp } from 'lucide-react'

export function ResultChart() {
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

  const chartData = useMemo(() => {
    const { baseCom, baseFund, finalCom, finalFund, startYear, startMonth } = calculationData
    
    const maxLen = Math.max(
      baseCom.schedule.length,
      baseFund.schedule.length,
      finalCom.schedule.length,
      finalFund.schedule.length
    )

    const data = []
    for (let i = 0; i < maxLen; i += 12) { // 每年取一个点
      const year = Math.floor(i / 12)
      const baseBalance = (baseCom.schedule[i]?.balance || 0) + (baseFund.schedule[i]?.balance || 0)
      const finalBalance = (finalCom.schedule[i]?.balance || 0) + (finalFund.schedule[i]?.balance || 0)
      
      data.push({
        year: `第${year + 1}年`,
        base: Math.round(baseBalance / 10000), // 转换为万元
        final: Math.round(finalBalance / 10000),
        fullYear: startYear && startMonth ? `${startYear + year}年` : ''
      })
    }

    return data
  }, [calculationData])

  if (chartData.length === 0) {
    return null
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-4">
        <TrendingUp className="w-5 h-5 text-blue-500" />
        <h3 className="font-semibold text-gray-900 dark:text-white">剩余本金趋势对比</h3>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorFinal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="year" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value) => `${value}万`}
            />
            <Tooltip 
              formatter={(value: number) => [`${value.toLocaleString()}万`, '剩余本金']}
              labelFormatter={(label, payload) => {
                const item = payload?.[0]?.payload as any
                return `${label}${item?.fullYear ? ` (${item.fullYear})` : ''}`
              }}
            />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="final" 
              name="新计划" 
              stroke="#3b82f6" 
              fillOpacity={1} 
              fill="url(#colorFinal)"
              strokeWidth={2}
            />
            <Line 
              type="monotone" 
              dataKey="base" 
              name="原计划" 
              stroke="#9ca3af" 
              strokeDasharray="5 5"
              strokeWidth={2}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-1 bg-blue-500 rounded"></div>
          <span className="text-gray-600 dark:text-gray-400">新计划</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-1 bg-gray-400 rounded" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #9ca3af 0px, #9ca3af 4px, transparent 4px, transparent 8px)' }}></div>
          <span className="text-gray-600 dark:text-gray-400">原计划</span>
        </div>
      </div>
    </div>
  )
}
