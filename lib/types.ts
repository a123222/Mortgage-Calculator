// 贷款类型
export type LoanType = 'com' | 'fund'

// 还款方式
export type RepaymentMethod = '1' | '2' // 1: 等额本息，2: 等额本金

// 提前还款策略
export type PrepaymentStrategy = '1' | '2' // 1: 减月供，2: 减年限

// 利率事件
export interface RateEvent {
  id: string
  loanType: LoanType
  month: number
  rate: number
  date?: string
}

// 提前还款事件
export interface PrepaymentEvent {
  id: string
  loanType: LoanType
  month: number
  amount: number // 万元
  strategy: PrepaymentStrategy
  date?: string
}

// 贷款参数
export interface LoanParams {
  principal: number // 万元
  rate: number // 年利率 %
  months: number // 贷款期限（月）
  method: RepaymentMethod
  rateEvents: Array<{ month: number; rate: number }>
  payEvents: Array<{ month: number; amount: number; strategy: PrepaymentStrategy }>
}

// 月度还款计划
export interface ScheduleItem {
  idx: number
  pay: number
  basePay: number
  principal: number
  interest: number
  balance: number
  note: string[]
  isEvent: boolean
  date?: string
}

// 计算结果
export interface CalculationResult {
  schedule: ScheduleItem[]
  totalInterest: number
  totalPay: number
}

// 分析步骤
export interface AnalysisStep {
  month: number
  date: string
  events: Array<{
    type: 'rate' | 'pay'
    loanType: LoanType
    desc: string
  }>
  deltaInt: number
  deltaTime: number
}

// 对比结果
export interface ComparisonResult {
  baseTotalInterest: number
  finalTotalInterest: number
  interestSaved: number
  baseMonths: number
  finalMonths: number
  monthsReduced: number
  analysisSteps: AnalysisStep[]
}
