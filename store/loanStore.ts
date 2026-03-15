import { create } from 'zustand'
import type { RateEvent, PrepaymentEvent, RepaymentMethod } from '@/lib/types'

interface LoanState {
  // 基础参数
  startDate: string
  startYear?: number
  startMonth?: number
  
  // 商贷参数
  comAmount: number
  comRate: number
  comMonths: number
  comMethod: RepaymentMethod
  
  // 公积金参数
  fundAmount: number
  fundRate: number
  fundMonths: number
  fundMethod: RepaymentMethod
  
  // 事件列表
  rateEvents: RateEvent[]
  payEvents: PrepaymentEvent[]
  
  // UI 状态
  isDarkMode: boolean
  
  // Actions
  setStartDate: (date: string) => void
  setComAmount: (amount: number) => void
  setComRate: (rate: number) => void
  setComMonths: (months: number) => void
  setComMethod: (method: RepaymentMethod) => void
  setFundAmount: (amount: number) => void
  setFundRate: (rate: number) => void
  setFundMonths: (months: number) => void
  setFundMethod: (method: RepaymentMethod) => void
  
  addRateEvent: () => void
  removeRateEvent: (id: string) => void
  updateRateEvent: (id: string, data: Partial<RateEvent>) => void
  reorderRateEvents: (events: RateEvent[]) => void
  
  addPayEvent: () => void
  removePayEvent: (id: string) => void
  updatePayEvent: (id: string, data: Partial<PrepaymentEvent>) => void
  reorderPayEvents: (events: PrepaymentEvent[]) => void
  
  toggleDarkMode: () => void
  resetToDefaults: () => void
  
  // URL 分享
  loadFromUrl: (params: URLSearchParams) => void
  exportToUrl: () => string
}

export const useLoanStore = create<LoanState>((set, get) => ({
  // 默认值
  startDate: new Date().toISOString().slice(0, 7),
  startYear: undefined,
  startMonth: undefined,
  
  comAmount: 100,
  comRate: 3.1,
  comMonths: 360,
  comMethod: '1',
  
  fundAmount: 100,
  fundRate: 2.85,
  fundMonths: 360,
  fundMethod: '1',
  
  rateEvents: [],
  payEvents: [],
  
  isDarkMode: false,
  
  setStartDate: (date) => {
    const [year, month] = date.split('-').map(Number)
    set({ startDate: date, startYear: year, startMonth: month })
  },
  
  setComAmount: (amount) => set({ comAmount: amount }),
  setComRate: (rate) => set({ comRate: rate }),
  setComMonths: (months) => set({ comMonths: months }),
  setComMethod: (method) => set({ comMethod: method }),
  
  setFundAmount: (amount) => set({ fundAmount: amount }),
  setFundRate: (rate) => set({ fundRate: rate }),
  setFundMonths: (months) => set({ fundMonths: months }),
  setFundMethod: (method) => set({ fundMethod: method }),
  
  addRateEvent: () => {
    const { rateEvents } = get()
    const newEvent: RateEvent = {
      id: Math.random().toString(36).substr(2, 9),
      loanType: 'com',
      month: 12,
      rate: 3.0,
    }
    set({ rateEvents: [...rateEvents, newEvent] })
  },
  
  removeRateEvent: (id) => {
    const { rateEvents } = get()
    set({ rateEvents: rateEvents.filter(e => e.id !== id) })
  },
  
  updateRateEvent: (id, data) => {
    const { rateEvents } = get()
    set({
      rateEvents: rateEvents.map(e => e.id === id ? { ...e, ...data } : e)
    })
  },
  
  reorderRateEvents: (events) => {
    set({ rateEvents: events })
  },
  
  addPayEvent: () => {
    const { payEvents } = get()
    const newEvent: PrepaymentEvent = {
      id: Math.random().toString(36).substr(2, 9),
      loanType: 'com',
      month: 12,
      amount: 10,
      strategy: '1',
    }
    set({ payEvents: [...payEvents, newEvent] })
  },
  
  removePayEvent: (id) => {
    const { payEvents } = get()
    set({ payEvents: payEvents.filter(e => e.id !== id) })
  },
  
  updatePayEvent: (id, data) => {
    const { payEvents } = get()
    set({
      payEvents: payEvents.map(e => e.id === id ? { ...e, ...data } : e)
    })
  },
  
  reorderPayEvents: (events) => {
    set({ payEvents: events })
  },
  
  toggleDarkMode: () => {
    const { isDarkMode } = get()
    set({ isDarkMode: !isDarkMode })
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', !isDarkMode)
    }
  },
  
  resetToDefaults: () => {
    set({
      startDate: new Date().toISOString().slice(0, 7),
      comAmount: 100,
      comRate: 3.1,
      comMonths: 360,
      comMethod: '1',
      fundAmount: 100,
      fundRate: 2.85,
      fundMonths: 360,
      fundMethod: '1',
      rateEvents: [],
      payEvents: [],
    })
  },
  
  loadFromUrl: (params) => {
    try {
      const data = {
        startDate: params.get('sd'),
        comAmount: params.get('ca'),
        comRate: params.get('cr'),
        comMonths: params.get('cm'),
        comMethod: params.get('cmt') as RepaymentMethod,
        fundAmount: params.get('fa'),
        fundRate: params.get('fr'),
        fundMonths: params.get('fm'),
        fundMethod: params.get('fmt') as RepaymentMethod,
        rateEvents: params.get('re'),
        payEvents: params.get('pe'),
      }
      
      set({
        ...(data.startDate && { startDate: data.startDate }),
        ...(data.comAmount && { comAmount: parseFloat(data.comAmount) }),
        ...(data.comRate && { comRate: parseFloat(data.comRate) }),
        ...(data.comMonths && { comMonths: parseInt(data.comMonths) }),
        ...(data.comMethod && { comMethod: data.comMethod }),
        ...(data.fundAmount && { fundAmount: parseFloat(data.fundAmount) }),
        ...(data.fundRate && { fundRate: parseFloat(data.fundRate) }),
        ...(data.fundMonths && { fundMonths: parseInt(data.fundMonths) }),
        ...(data.fundMethod && { fundMethod: data.fundMethod }),
        ...(data.rateEvents && { rateEvents: JSON.parse(decodeURIComponent(data.rateEvents)) }),
        ...(data.payEvents && { payEvents: JSON.parse(decodeURIComponent(data.payEvents)) }),
      })
      
      const [year, month] = (data.startDate || '').split('-').map(Number)
      if (year && month) {
        set({ startYear: year, startMonth: month })
      }
    } catch (e) {
      console.error('Failed to load from URL:', e)
    }
  },
  
  exportToUrl: () => {
    const state = get()
    const params = new URLSearchParams()
    
    params.set('sd', state.startDate)
    params.set('ca', state.comAmount.toString())
    params.set('cr', state.comRate.toString())
    params.set('cm', state.comMonths.toString())
    params.set('cmt', state.comMethod)
    params.set('fa', state.fundAmount.toString())
    params.set('fr', state.fundRate.toString())
    params.set('fm', state.fundMonths.toString())
    params.set('fmt', state.fundMethod)
    
    if (state.rateEvents.length > 0) {
      params.set('re', encodeURIComponent(JSON.stringify(state.rateEvents)))
    }
    if (state.payEvents.length > 0) {
      params.set('pe', encodeURIComponent(JSON.stringify(state.payEvents)))
    }
    
    return params.toString()
  },
}))
