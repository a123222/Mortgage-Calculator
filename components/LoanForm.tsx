'use client'

import { useLoanStore } from '@/store/loanStore'
import { Building, Home, Calculator, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function LoanForm() {
  const {
    startDate,
    setStartDate,
    comAmount,
    setComAmount,
    comRate,
    setComRate,
    comMonths,
    setComMonths,
    comMethod,
    setComMethod,
    fundAmount,
    setFundAmount,
    fundRate,
    setFundRate,
    fundMonths,
    setFundMonths,
    fundMethod,
    setFundMethod,
  } = useLoanStore()

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* 商贷卡片 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-orange-200 dark:border-orange-900">
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4">
          <div className="flex items-center gap-3 text-white">
            <Building className="w-6 h-6" />
            <h3 className="text-lg font-semibold">商业贷款</h3>
          </div>
        </div>
        
        <div className="p-5 space-y-4">
          {/* 贷款金额 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              贷款金额
            </label>
            <div className="relative">
              <input
                type="number"
                value={comAmount}
                onChange={(e) => setComAmount(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2.5 pr-16 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white transition-all"
                inputMode="decimal"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">
                万元
              </span>
            </div>
          </div>

          {/* 年利率 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              年利率
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                value={comRate}
                onChange={(e) => setComRate(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2.5 pr-12 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white transition-all"
                inputMode="decimal"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">
                %
              </span>
            </div>
          </div>

          {/* 期限和方式 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                贷款期限
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={comMonths / 12}
                  onChange={(e) => setComMonths((parseFloat(e.target.value) || 0) * 12)}
                  className="w-full px-4 py-2.5 pr-10 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white transition-all"
                  inputMode="numeric"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">
                  年
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                还款方式
              </label>
              <select
                value={comMethod}
                onChange={(e) => setComMethod(e.target.value as '1' | '2')}
                className="w-full px-4 py-2.5 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white appearance-none cursor-pointer transition-all"
              >
                <option value="1">等额本息</option>
                <option value="2">等额本金</option>
              </select>
              <ChevronDown className="absolute right-3 top-[38px] w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* 公积金卡片 */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-green-200 dark:border-green-900">
        <div className="bg-gradient-to-r from-green-500 to-green-600 p-4">
          <div className="flex items-center gap-3 text-white">
            <Home className="w-6 h-6" />
            <h3 className="text-lg font-semibold">公积金贷款</h3>
          </div>
        </div>
        
        <div className="p-5 space-y-4">
          {/* 贷款金额 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              贷款金额
            </label>
            <div className="relative">
              <input
                type="number"
                value={fundAmount}
                onChange={(e) => setFundAmount(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2.5 pr-16 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white transition-all"
                inputMode="decimal"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">
                万元
              </span>
            </div>
          </div>

          {/* 年利率 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              年利率
            </label>
            <div className="relative">
              <input
                type="number"
                step="0.01"
                value={fundRate}
                onChange={(e) => setFundRate(parseFloat(e.target.value) || 0)}
                className="w-full px-4 py-2.5 pr-12 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white transition-all"
                inputMode="decimal"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">
                %
              </span>
            </div>
          </div>

          {/* 期限和方式 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                贷款期限
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={fundMonths / 12}
                  onChange={(e) => setFundMonths((parseFloat(e.target.value) || 0) * 12)}
                  className="w-full px-4 py-2.5 pr-10 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white transition-all"
                  inputMode="numeric"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">
                  年
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                还款方式
              </label>
              <select
                value={fundMethod}
                onChange={(e) => setFundMethod(e.target.value as '1' | '2')}
                className="w-full px-4 py-2.5 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:bg-gray-900 dark:text-white appearance-none cursor-pointer transition-all"
              >
                <option value="1">等额本息</option>
                <option value="2">等额本金</option>
              </select>
              <ChevronDown className="absolute right-3 top-[38px] w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
