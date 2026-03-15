'use client'

import { useLoanStore } from '@/store/loanStore'
import { RateEvent, PrepaymentEvent } from '@/lib/types'
import { Trash2, GripVertical, Calendar, Percent, DollarSign } from 'lucide-react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { cn } from '@/lib/utils'

// 辅助函数：计算期数对应的年月
function getEventDate(startDate: string, month: number) {
  if (!startDate) return ''
  const [startYear, startMonth] = startDate.split('-').map(Number)
  const totalMonths = (startYear * 12 + (startMonth - 1)) + (month - 1)
  const year = Math.floor(totalMonths / 12)
  const m = (totalMonths % 12) + 1
  return `${year}.${m.toString().padStart(2, '0')}`
}

interface SortableRateEventProps {
  event: RateEvent
  onUpdate: (id: string, data: Partial<RateEvent>) => void
  onRemove: (id: string) => void
}

function SortableRateEvent({ event, onUpdate, onRemove }: SortableRateEventProps) {
  const { startDate } = useLoanStore()
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: event.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const isCom = event.loanType === 'com'

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'p-3 rounded-xl mb-3 border-l-[6px] transition-all',
        isCom 
          ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-900/10' 
          : 'border-green-600 bg-green-50/50 dark:bg-green-900/10'
      )}
    >
      {/* 第一行：贷款类型 */}
      <div className="flex items-center gap-2 mb-2">
        <button
          {...attributes}
          {...listeners}
          className="p-1 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
        >
          <GripVertical className="w-4 h-4" />
        </button>
        <select
          value={event.loanType}
          onChange={(e) => onUpdate(event.id, { loanType: e.target.value as 'com' | 'fund' })}
          className="flex-1 px-3 py-1.5 text-sm font-medium border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 dark:text-white appearance-none cursor-pointer"
        >
          <option value="com">商贷</option>
          <option value="fund">公积金</option>
        </select>
      </div>

      {/* 第二行：参数设置 */}
      <div className="flex items-center gap-2 ml-7">
        <div className="flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
          <input
            type="number"
            value={event.month}
            onChange={(e) => onUpdate(event.id, { month: parseInt(e.target.value) || 0 })}
            className="w-12 px-2 py-1.5 text-sm text-center focus:outline-none dark:bg-gray-900 dark:text-white"
          />
        </div>
        
        <div className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs font-medium text-gray-500 dark:text-gray-400 min-w-[70px] text-center">
          {getEventDate(startDate, event.month)}
        </div>

        <div className="flex-1 flex items-center justify-end gap-2">
          <div className="flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <input
              type="number"
              step="0.01"
              value={event.rate}
              onChange={(e) => onUpdate(event.id, { rate: parseFloat(e.target.value) || 0 })}
              className="w-16 px-2 py-1.5 text-sm text-right focus:outline-none dark:bg-gray-900 dark:text-white"
            />
            <span className="px-2 text-xs text-gray-400 bg-gray-50 dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 py-2">
              %
            </span>
          </div>

          <button
            onClick={() => onRemove(event.id)}
            className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

interface SortablePayEventProps {
  event: PrepaymentEvent
  onUpdate: (id: string, data: Partial<PrepaymentEvent>) => void
  onRemove: (id: string) => void
}

function SortablePayEvent({ event, onUpdate, onRemove }: SortablePayEventProps) {
  const { startDate } = useLoanStore()
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: event.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const isCom = event.loanType === 'com'

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'p-3 rounded-xl mb-3 border-l-[6px] transition-all',
        isCom 
          ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-900/10' 
          : 'border-green-600 bg-green-50/50 dark:bg-green-900/10'
      )}
    >
      {/* 第一行：贷款类型 */}
      <div className="flex items-center gap-2 mb-2">
        <button
          {...attributes}
          {...listeners}
          className="p-1 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
        >
          <GripVertical className="w-4 h-4" />
        </button>
        <select
          value={event.loanType}
          onChange={(e) => onUpdate(event.id, { loanType: e.target.value as 'com' | 'fund' })}
          className="flex-1 px-3 py-1.5 text-sm font-medium border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 dark:text-white appearance-none cursor-pointer"
        >
          <option value="com">商贷</option>
          <option value="fund">公积金</option>
        </select>
      </div>

      {/* 第二行：参数设置 */}
      <div className="flex items-center gap-2 ml-7">
        <div className="flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
          <input
            type="number"
            value={event.month}
            onChange={(e) => onUpdate(event.id, { month: parseInt(e.target.value) || 0 })}
            className="w-12 px-2 py-1.5 text-sm text-center focus:outline-none dark:bg-gray-900 dark:text-white"
          />
        </div>
        
        <div className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs font-medium text-gray-500 dark:text-gray-400 min-w-[70px] text-center">
          {getEventDate(startDate, event.month)}
        </div>

        <div className="flex-1 flex items-center justify-end gap-2 flex-wrap sm:flex-nowrap">
          <div className="flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <input
              type="number"
              value={event.amount}
              onChange={(e) => onUpdate(event.id, { amount: parseFloat(e.target.value) || 0 })}
              placeholder="金额"
              className="w-16 px-2 py-1.5 text-sm text-right focus:outline-none dark:bg-gray-900 dark:text-white"
            />
            <span className="px-2 text-xs text-gray-400 bg-gray-50 dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 py-2">
              万
            </span>
          </div>

          <select
            value={event.strategy}
            onChange={(e) => onUpdate(event.id, { strategy: e.target.value as '1' | '2' })}
            className="px-2 py-1.5 text-xs font-medium border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 dark:text-white cursor-pointer"
          >
            <option value="1">减月供</option>
            <option value="2">减年限</option>
          </select>

          <button
            onClick={() => onRemove(event.id)}
            className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export function EventList() {
  const { rateEvents, payEvents, updateRateEvent, removeRateEvent, reorderRateEvents, addRateEvent, addPayEvent, updatePayEvent, removePayEvent, reorderPayEvents } = useLoanStore()

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  function handleRateDragEnd(event: any) {
    const { active, over } = event
    if (active.id !== over.id) {
      const oldIndex = rateEvents.findIndex(e => e.id === active.id)
      const newIndex = rateEvents.findIndex(e => e.id === over.id)
      reorderRateEvents(arrayMove(rateEvents, oldIndex, newIndex))
    }
  }

  function handlePayDragEnd(event: any) {
    const { active, over } = event
    if (active.id !== over.id) {
      const oldIndex = payEvents.findIndex(e => e.id === active.id)
      const newIndex = payEvents.findIndex(e => e.id === over.id)
      reorderPayEvents(arrayMove(payEvents, oldIndex, newIndex))
    }
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* 利率调整 */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-5 border border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-100 dark:border-gray-700">
          <Percent className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-gray-800 dark:text-white">利率调整</h3>
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleRateDragEnd}>
          <SortableContext items={rateEvents.map(e => e.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-1 min-h-[40px]">
              {rateEvents.map(event => (
                <SortableRateEvent
                  key={event.id}
                  event={event}
                  onUpdate={updateRateEvent}
                  onRemove={removeRateEvent}
                />
              ))}
              {rateEvents.length === 0 && (
                <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-6 italic">
                  点击下方按钮添加利率调整事件
                </p>
              )}
            </div>
          </SortableContext>
        </DndContext>

        <button
          onClick={addRateEvent}
          className="w-full mt-2 py-3 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-gray-400 dark:text-gray-500 hover:border-blue-500 hover:text-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-all flex items-center justify-center gap-2 font-semibold text-sm"
        >
          <span className="text-xl">+</span> 添加利率调整
        </button>
      </div>

      {/* 提前还款 */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-5 border border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-3 mb-6 pb-3 border-b border-gray-100 dark:border-gray-700">
          <DollarSign className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-gray-800 dark:text-white">提前还款</h3>
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handlePayDragEnd}>
          <SortableContext items={payEvents.map(e => e.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-1 min-h-[40px]">
              {payEvents.map(event => (
                <SortablePayEvent
                  key={event.id}
                  event={event}
                  onUpdate={updatePayEvent}
                  onRemove={removePayEvent}
                />
              ))}
              {payEvents.length === 0 && (
                <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-6 italic">
                  点击下方按钮添加提前还款事件
                </p>
              )}
            </div>
          </SortableContext>
        </DndContext>

        <button
          onClick={addPayEvent}
          className="w-full mt-2 py-3 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl text-gray-400 dark:text-gray-500 hover:border-indigo-500 hover:text-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 transition-all flex items-center justify-center gap-2 font-semibold text-sm"
        >
          <span className="text-xl">+</span> 添加提前还款
        </button>
      </div>
    </div>
  )
}
