import type { LoanParams, CalculationResult, ScheduleItem } from './types'

/**
 * 核心贷款计算函数
 * 完全保留原 Vanilla JS 版本的计算逻辑，确保 100% 准确
 */
export function calculateLoan(params: LoanParams): CalculationResult {
  let { principal, rate, months, method, rateEvents, payEvents } = params

  // 转换为单位：元
  let balance = principal * 10000
  let currentRate = rate / 100 / 12 // 月利率
  let totalInterest = 0
  let totalPay = 0
  let totalMonths = months

  const schedule: ScheduleItem[] = []

  if (principal <= 0) {
    return { schedule: [], totalInterest: 0, totalPay: 0 }
  }

  let idx = 1
  while (balance > 0.01 && idx <= 800) {
    const note: string[] = []
    let isRateChange = false
    let isPrepay = false
    let extraPay = 0

    // 检查利率调整事件
    const rEvt = rateEvents.find(e => e.month === idx)
    if (rEvt) {
      currentRate = rEvt.rate / 100 / 12
      isRateChange = true
      note.push(`利率${rEvt.rate.toFixed(2)}%`)
    }

    // 检查提前还款事件
    const pEvts = payEvents.filter(e => e.month === idx)
    let strategy: string = '1'

    if (pEvts.length > 0) {
      isPrepay = true

      // 计算当前月供（用于减年限策略）
      let currentBasePmt = 0
      if (schedule.length > 0) {
        currentBasePmt = schedule[schedule.length - 1].basePay
      } else {
        if (method === '1') {
          // 等额本息
          currentBasePmt = (balance * currentRate * Math.pow(1 + currentRate, totalMonths)) /
            (Math.pow(1 + currentRate, totalMonths) - 1)
        } else {
          // 等额本金
          currentBasePmt = (balance / totalMonths) + (balance * currentRate)
        }
      }

      // 累计提前还款金额
      let totalPrepayAmt = 0
      pEvts.forEach(p => {
        totalPrepayAmt += p.amount * 10000 // 转换为元
        strategy = p.strategy
      })

      if (totalPrepayAmt > balance) totalPrepayAmt = balance
      extraPay = totalPrepayAmt
      balance -= extraPay
      note.push(`还${(extraPay / 10000).toFixed(1)}万`)

      // 处理减年限策略
      if (balance > 0 && strategy === '2') {


        note.push(`减年限`)
        let newRemainMonths = 0

        if (method === '1') {
          // 等额本息：重新计算剩余期数
          let targetPmt = currentBasePmt
          let monthlyInterest = balance * currentRate

          if (monthlyInterest >= targetPmt) {
            newRemainMonths = 1
          } else {
            let n = Math.log(targetPmt / (targetPmt - monthlyInterest)) / Math.log(1 + currentRate)
            newRemainMonths = Math.ceil(n)
          }
        } else {
          // 等额本金：按本金均摊原则重新计算
          let remainBeforePrepay = totalMonths - idx + 1
          let balanceBeforePrepay = balance + extraPay
          let principalPerMonth = balanceBeforePrepay / remainBeforePrepay
          newRemainMonths = Math.ceil(balance / principalPerMonth)
        }

        if (newRemainMonths < 1) newRemainMonths = 1
        totalMonths = idx + newRemainMonths - 1
      } else if (balance > 0) {
        note.push(`减月供`)
      }
    }

    // 计算剩余期数
    let remainMonths = totalMonths - idx + 1
    if (remainMonths < 1) remainMonths = 1

    // 计算月供
    let monthInterest = balance * currentRate
    let monthPrincipal = 0
    let monthPayment = 0

    if (balance > 0) {
      if (method === '1') {
        // 等额本息
        if (remainMonths === 1) {
          monthPrincipal = balance
          monthPayment = monthPrincipal + monthInterest
        } else {
          monthPayment = (balance * currentRate * Math.pow(1 + currentRate, remainMonths)) /
            (Math.pow(1 + currentRate, remainMonths) - 1)
          monthPrincipal = monthPayment - monthInterest
        }
      } else {
        // 等额本金
        monthPrincipal = balance / remainMonths
        monthPayment = monthPrincipal + monthInterest
      }

      // 防止超额还款
      if (monthPrincipal > balance) {
        monthPrincipal = balance
        monthPayment = monthPrincipal + monthInterest
      }
    }

    // 添加提前还款后的新供提示
    if (isPrepay && balance > 0) {
      note.push(`新供${Math.round(monthPayment).toLocaleString()}`)
    }

    // 更新余额和总计
    let actualPay = monthPayment + extraPay
    balance -= monthPrincipal
    if (balance < 0.01) balance = 0
    totalInterest += monthInterest
    totalPay += actualPay

    schedule.push({
      idx: idx,
      pay: actualPay,
      basePay: monthPayment,
      principal: monthPrincipal,
      interest: monthInterest,
      balance: balance,
      note: note,
      isEvent: isRateChange || isPrepay
    })

    if (balance <= 0.01) break
    idx++
  }

  return { schedule, totalInterest, totalPay }
}

/**
 * 执行完整计算（含对比分析）
 */
export function calculateAll(
  startDate: string,
  comAmount: number,
  comRate: number,
  comMonths: number,
  comMethod: '1' | '2',
  fundAmount: number,
  fundRate: number,
  fundMonths: number,
  fundMethod: '1' | '2',
  rateEvents: Array<{ loanType: 'com' | 'fund'; month: number; rate: number }>,
  payEvents: Array<{ loanType: 'com' | 'fund'; month: number; amount: number; strategy: '1' | '2' }>
) {
  const [startYear, startMonth] = startDate.split('-').map(Number)

  // 提取商贷和公积金事件
  const comRateEvents = rateEvents.filter(e => e.loanType === 'com').map(e => ({ month: e.month, rate: e.rate }))
  const fundRateEvents = rateEvents.filter(e => e.loanType === 'fund').map(e => ({ month: e.month, rate: e.rate }))
  const comPayEvents = payEvents.filter(e => e.loanType === 'com').map(e => ({ month: e.month, amount: e.amount, strategy: e.strategy as '1' | '2' }))
  const fundPayEvents = payEvents.filter(e => e.loanType === 'fund').map(e => ({ month: e.month, amount: e.amount, strategy: e.strategy as '1' | '2' }))

  // 基础方案（无事件）
  const baseCom = calculateLoan({
    principal: comAmount,
    rate: comRate,
    months: comMonths,
    method: comMethod,
    rateEvents: [],
    payEvents: []
  })

  const baseFund = calculateLoan({
    principal: fundAmount,
    rate: fundRate,
    months: fundMonths,
    method: fundMethod,
    rateEvents: [],
    payEvents: []
  })

  const baseTotalInterest = baseCom.totalInterest + baseFund.totalInterest
  const baseMaxMonth = Math.max(baseCom.schedule.length, baseFund.schedule.length)

  // 收集所有事件月份
  const eventMonths = [...new Set([...rateEvents.map(e => e.month), ...payEvents.map(e => e.month)])].sort((a, b) => a - b)

  // 逐步分析每个事件
  const analysisSteps: Array<{
    month: number
    date: string
    events: Array<{ type: 'rate' | 'pay'; loanType: 'com' | 'fund'; desc: string }>
    deltaInt: number
    deltaTime: number
  }> = []

  let activeRateEvents: typeof rateEvents = []
  let activePayEvents: typeof payEvents = []
  let lastTotalInterest = baseTotalInterest
  let lastMaxMonth = baseMaxMonth

  eventMonths.forEach(m => {
    const monthEvents = [...rateEvents.filter(e => e.month === m), ...payEvents.filter(e => e.month === m)]
    activeRateEvents = [...activeRateEvents, ...rateEvents.filter(e => e.month === m)]
    activePayEvents = [...activePayEvents, ...payEvents.filter(e => e.month === m)]

    const currCom = calculateLoan({
      principal: comAmount,
      rate: comRate,
      months: comMonths,
      method: comMethod,
      rateEvents: activeRateEvents.filter(e => e.loanType === 'com').map(e => ({ month: e.month, rate: e.rate })),
      payEvents: activePayEvents.filter(e => e.loanType === 'com').map(e => ({ month: e.month, amount: e.amount, strategy: e.strategy as '1' | '2' }))
    })

    const currFund = calculateLoan({
      principal: fundAmount,
      rate: fundRate,
      months: fundMonths,
      method: fundMethod,
      rateEvents: activeRateEvents.filter(e => e.loanType === 'fund').map(e => ({ month: e.month, rate: e.rate })),
      payEvents: activePayEvents.filter(e => e.loanType === 'fund').map(e => ({ month: e.month, amount: e.amount, strategy: e.strategy as '1' | '2' }))
    })

    const currTotalInterest = currCom.totalInterest + currFund.totalInterest
    const currMaxMonth = Math.max(currCom.schedule.length, currFund.schedule.length)

    const deltaInt = lastTotalInterest - currTotalInterest
    const deltaTime = lastMaxMonth - currMaxMonth

    const dateObj = new Date(startYear!, startMonth! - 1 + m - 1)
    const dateStr = `${dateObj.getFullYear()}.${String(dateObj.getMonth() + 1).padStart(2, '0')}`

    analysisSteps.push({
      month: m,
      date: dateStr,
      events: monthEvents.map(e => {
        if ('rate' in e) {
          return {
            type: 'rate' as const,
            loanType: e.loanType,
            desc: `${e.loanType === 'com' ? '商贷' : '公积金'}利率调为${e.rate.toFixed(2)}%`
          }
        } else {
          const stratName = e.strategy === '1' ? '减月供' : '减年限'
          return {
            type: 'pay' as const,
            loanType: e.loanType,
            desc: `${e.loanType === 'com' ? '商' : '公'}提前还${e.amount}万 (${stratName})`
          }
        }
      }),
      deltaInt,
      deltaTime
    })

    lastTotalInterest = currTotalInterest
    lastMaxMonth = currMaxMonth
  })

  // 最终方案
  const finalCom = calculateLoan({
    principal: comAmount,
    rate: comRate,
    months: comMonths,
    method: comMethod,
    rateEvents: comRateEvents,
    payEvents: comPayEvents
  })

  const finalFund = calculateLoan({
    principal: fundAmount,
    rate: fundRate,
    months: fundMonths,
    method: fundMethod,
    rateEvents: fundRateEvents,
    payEvents: fundPayEvents
  })

  const finalTotalInterest = finalCom.totalInterest + finalFund.totalInterest
  const interestSaved = baseTotalInterest - finalTotalInterest
  const monthsReduced = baseMaxMonth - Math.max(finalCom.schedule.length, finalFund.schedule.length)

  // 添加日期信息到最终计划
  finalCom.schedule.forEach(item => {
    const d = new Date(startYear!, startMonth! - 1 + item.idx - 1)
    item.date = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`
  })

  finalFund.schedule.forEach(item => {
    const d = new Date(startYear!, startMonth! - 1 + item.idx - 1)
    item.date = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}`
  })

  return {
    baseCom,
    baseFund,
    finalCom,
    finalFund,
    interestSaved,
    monthsReduced,
    analysisSteps,
    startYear: startYear!,
    startMonth: startMonth!
  }
}
