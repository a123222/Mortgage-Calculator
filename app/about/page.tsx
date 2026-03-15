import Link from 'next/link'
import { ArrowLeft, Info, HelpCircle, CheckCircle, Calculator, Rocket, Shield } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors font-sans">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          返回计算器
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
          <div className="bg-gradient-to-br from-blue-700 via-indigo-700 to-indigo-900 p-10 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h1 className="text-4xl font-extrabold flex items-center gap-3 tracking-tight">
                <Calculator className="w-10 h-10" />
                关于深度房贷计算器
              </h1>
              <p className="mt-4 text-blue-100 text-lg max-w-2xl font-light">
                专业的房贷决策辅助工具，致力于为您提供最精准、透明的还款模拟方案。
              </p>
            </div>
            {/* 背景装饰 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
          </div>

          <div className="p-10 space-y-12">
            <section className="grid md:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                  <Rocket className="w-6 h-6 text-blue-500" />
                  项目愿景
                </h2>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                  在复杂的金融环境下，购房者往往面临各种利率调整和还款策略的选择。我们的目标是打破金融信息的壁垒，通过简单直观的交互，让每位用户都能清晰地预见未来的财务状况，并做出最有利的提前还款规划。
                </p>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl border border-blue-100 dark:border-blue-800">
                <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  核心优势
                </h3>
                <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-400">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    <span>100% 精准计算逻辑，支持多阶段利率变动</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    <span>商贷 + 公积金混合计算，全场景覆盖</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    <span>可视化趋势分析，一眼看清本金利息占比</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    <span>数据本地存储，隐私安全无忧</span>
                  </li>
                </ul>
              </div>
            </section>

            <section className="border-t border-gray-100 dark:border-gray-700 pt-10">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                常见问题解答
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gray-50 dark:bg-gray-900/30 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-blue-500" />
                    LPR 利率调整如何生效？
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    您可以添加“利率调整事件”，输入生效期数和新利率。计算器将从该期起以剩余本金为基准重新排布还款计划。
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-900/30 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-blue-500" />
                    提前还款策略如何选择？
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    “减月供”适合希望减轻每月财务压力的人；“减年限”适合希望大幅减少总利息支出并早日还清贷款的人。
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-amber-50 dark:bg-amber-900/10 p-8 rounded-3xl border border-amber-100 dark:border-amber-900/30 text-center">
              <h2 className="text-xl font-bold text-amber-900 dark:text-amber-400 mb-3 flex items-center justify-center gap-2">
                <Shield className="w-6 h-6" />
                免责声明
              </h2>
              <p className="text-sm text-amber-800/80 dark:text-amber-500/80 max-w-2xl mx-auto leading-relaxed italic">
                本工具提供的所有计算结果（包括但不限于利息总额、节省利息、还款日期等）均基于通用数学公式。由于各家银行在计息天数、利率舍入规则及政策执行上存在差异，实际还款计划请以您的银行放款合同及手机银行 App 为准。本工具仅供模拟决策参考，不构成任何投资或金融建议。
              </p>
            </section>

            <div className="pt-10 border-t border-gray-100 dark:border-gray-700 text-center space-y-4">
              <p className="text-gray-500 dark:text-gray-500 text-sm">
                由 Deep Mortgage Calculator Team 倾力打造
              </p>
              <div className="flex justify-center gap-6">
                <Link href="/privacy" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  隐私政策
                </Link>
                <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  返回首页
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
