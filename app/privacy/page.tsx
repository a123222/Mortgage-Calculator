import Link from 'next/link'
import { ArrowLeft, ShieldCheck, Lock, Eye, FileText } from 'lucide-react'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          返回主页
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <ShieldCheck className="w-8 h-8" />
              隐私政策
            </h1>
            <p className="mt-2 text-blue-100">最后更新日期：2026年3月15日</p>
          </div>

          <div className="p-8 space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                1. 信息收集
              </h2>
              <p>
                本网站作为房贷计算工具，主要用于辅助用户进行房贷模拟决策。我们不会要求您注册账户或提供姓名、手机号等个人身份信息。您在计算器中输入的贷款金额、利率、期限等数据仅存储在您的浏览器本地，或通过加密 URL 参数用于分享功能。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-blue-500" />
                2. Cookie 与日志
              </h2>
              <p>
                与大多数网站一样，我们会收集并使用日志文件中的数据。这些信息包括您的 IP 地址、浏览器类型、ISP、访问时间等，用于分析网站流量和优化用户体验。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-500" />
                3. Google AdSense 广告
              </h2>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
                <p className="mb-2 italic">
                  Google 作为第三方广告供应商，使用 Cookie 在本网站上投放广告。
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm">
                  <li>Google 使用 DART Cookie 根据用户访问本站和其他网站的情况投放广告。</li>
                  <li>用户可以通过访问 Google 广告和内容网络隐私政策来停用 DART Cookie。</li>
                  <li>我们使用第三方广告公司在您访问本网站时投放广告。这些公司可能会使用有关您访问本网站和其他网站的信息（不包括您的姓名、地址、电子邮件地址或电话号码），以便向您展示您感兴趣的商品和服务广告。</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-500" />
                4. 数据安全
              </h2>
              <p>
                我们采取合理的安全措施来保护本网站免受未经授权的访问或修改。请注意，互联网上的任何传输方法或电子存储方法都不是 100% 安全的，尽管我们努力保护您的信息，但无法保证其绝对安全性。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                5. 政策变更
              </h2>
              <p>
                我们可能会不时更新本隐私政策。建议您定期查看本页面以获取最新信息。
              </p>
            </section>

            <div className="pt-8 border-t border-gray-100 dark:border-gray-700 text-center text-sm text-gray-500">
              如有任何疑问，请联系我们：88888888@selhosthub.cc.cd

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
