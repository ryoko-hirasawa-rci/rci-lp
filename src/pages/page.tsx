import { useState } from 'react';

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
  <div className="flex items-center">
    <a href="" className="flex items-center">
    <img
      src="logomark-logotype_c.png .png"
      alt="RCIエージェンシー"
      className="h-8 w-auto"
    />
    </a>
  </div>

            <nav className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('service')} className="text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap cursor-pointer">
                サービス概要
              </button>
              <button onClick={() => scrollToSection('results')} className="text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap cursor-pointer">
                導入効果
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap cursor-pointer">
                料金プラン
              </button>
              <button onClick={() => scrollToSection('flow')} className="text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap cursor-pointer">
                導入の流れ
              </button>
              <button onClick={() => scrollToSection('contact')} className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition-colors whitespace-nowrap cursor-pointer">
                お問い合わせ
              </button>
            </nav>
            <button 
              className="md:hidden w-8 h-8 flex items-center justify-center cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-2xl`}></i>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('service')} className="block w-full text-left text-gray-700 hover:text-indigo-600 py-2 cursor-pointer">
                サービス概要
              </button>
              <button onClick={() => scrollToSection('results')} className="block w-full text-left text-gray-700 hover:text-indigo-600 py-2 cursor-pointer">
                導入効果
              </button>
              <button onClick={() => scrollToSection('pricing')} className="block w-full text-left text-gray-700 hover:text-indigo-600 py-2 cursor-pointer">
                料金プラン
              </button>
              <button onClick={() => scrollToSection('flow')} className="block w-full text-left text-gray-700 hover:text-indigo-600 py-2 cursor-pointer">
                導入の流れ
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 cursor-pointer">
                お問い合わせ
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  職務経歴書が変われば、<br />
                  <span className="text-indigo-600">面談・契約決定率が変わる。</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  多忙な営業チームに代わり、弊社独自のAI技術およびIT業界に精通したコンサルタントが職務経歴書を最短即日でブラッシュアップ。面談率・契約決定率の向上をサポートします。
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <i className="ri-building-line text-indigo-600 w-5 h-5 flex items-center justify-center"></i>
                  <span className="text-sm font-medium text-gray-700">300社以上のIT企業支援実績</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <i className="ri-time-line text-indigo-600 w-5 h-5 flex items-center justify-center"></i>
                  <span className="text-sm font-medium text-gray-700">最短当日納品対応</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                  <i className="ri-line-chart-line text-indigo-600 w-5 h-5 flex items-center justify-center"></i>
                  <span className="text-sm font-medium text-gray-700">面談依頼率が2倍増加</span>
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl font-medium text-lg whitespace-nowrap cursor-pointer"
                >
                  <i className="ri-download-line mr-2"></i>
                  詳しい料金・機能がわかる資料ダウンロード【無料】
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full sm:w-auto bg-white text-indigo-600 px-8 py-4 rounded-lg border-2 border-indigo-600 hover:bg-indigo-50 transition-all font-medium text-lg whitespace-nowrap cursor-pointer"
                >
                  1件試してみる
                </button>
              </div>
            </div>

            <div className="relative">
              <img 
                src="/DSC-39.jpg"
                alt="職務経歴書添削サービス"
                className="w-full h-auto rounded-2xl shadow-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              案件が決まらない理由は、<br className="sm:hidden" />
              <span className="text-indigo-600">"スキル"ではなく"伝え方"</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              優秀なコンサルタントやエンジニアでも、職務経歴書の品質が低いことが原因で案件へのアサイン機会を逃しています。
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
              <div className="flex items-start gap-3">
                <i className="ri-error-warning-line text-red-500 text-2xl w-8 h-8 flex items-center justify-center flex-shrink-0"></i>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">品質がバラバラ</h3>
                  <p className="text-sm text-gray-600">営業担当や人材ごとに職務経歴書の添削を行うため品質が属人化している</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-xl border-l-4 border-orange-500">
              <div className="flex items-start gap-3">
                <i className="ri-time-line text-orange-500 text-2xl w-8 h-8 flex items-center justify-center flex-shrink-0"></i>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">添削する時間がない</h3>
                  <p className="text-sm text-gray-600">日常業務が忙しく、職務経歴書をブラッシュアップする余力がない</p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 p-6 rounded-xl border-l-4 border-yellow-500">
              <div className="flex items-start gap-3">
                <i className="ri-question-line text-yellow-600 text-2xl w-8 h-8 flex items-center justify-center flex-shrink-0"></i>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">実績が伝わらない</h3>
                  <p className="text-sm text-gray-600">抽象度が高く職務経歴書だけでは分からない。具体的な数値や成果の記載がない</p>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-500">
              <div className="flex items-start gap-3">
                <i className="ri-user-unfollow-line text-purple-500 text-2xl w-8 h-8 flex items-center justify-center flex-shrink-0"></i>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">要員がアベイラブル</h3>
                  <p className="text-sm text-gray-600">経験やスキルが正しく伝わらず、選考に進めない。要員が待機状態に</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-8 px-6 rounded-2xl">
            <p className="text-xl md:text-2xl font-bold">
              本サービスは、こうした課題を<span className="border-b-2 border-white">"人とAI"の両面から解決</span>します。
            </p>
          </div>
        </div>
      </section>

      {/* Service Section */}
      <section id="service" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
              SERVICE
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              IT業界に特化した<br className="sm:hidden" />
              <span className="text-indigo-600">「職務経歴書の品質向上サービス」</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              株式会社RCIエージェンシーが提供する本サービスは、IT・コンサル業界に精通したコンサルタントが、要員の職務経歴書を添削し、案件決定率を向上させます。
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-user-star-line text-indigo-600 text-3xl w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">IT業界に精通したコンサルの添削力</h3>
              <p className="text-gray-600 leading-relaxed">
                IT業界に精通したコンサルタントが、プロジェクトの調達担当者視点で内容を最適化
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-flashlight-line text-indigo-600 text-3xl w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">最短即日対応</h3>
              <p className="text-gray-600 leading-relaxed">
                1件当たり最短1営業日で返却。営業スピードを妨げません。
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-line-chart-line text-indigo-600 text-3xl w-8 h-8 flex items-center justify-center"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">面談通過率、契約決定率の向上</h3>
              <p className="text-gray-600 leading-relaxed">
                具体的で分かりやすい内容にブラッシュアップし、面談通過率および契約決定率を最大化。
              </p>
            </div>
          </div>

          <div className="text-center">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-indigo-600 text-white px-10 py-4 rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl font-medium text-lg whitespace-nowrap cursor-pointer"
            >
              無料サンプル添削を依頼する
            </button>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
              RESULTS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              面談依頼率が平均<span className="text-indigo-600">1.5〜2倍</span>に。<br />
              営業効率も大幅に改善します。
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              導入企業では、「営業担当者の工数削減」・「稼働率向上」・「成約率アップ」を実現。<br />
              結果が出る"職務経歴書改革"を、弊社がサポートします。
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 md:p-12 mb-12">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-indigo-200">
                    <th className="text-left py-4 px-4 font-bold text-gray-900">指標</th>
                    <th className="text-center py-4 px-4 font-bold text-gray-600">Before</th>
                    <th className="text-center py-4 px-4 font-bold text-indigo-600">After</th>
                    <th className="text-center py-4 px-4 font-bold text-green-600">改善率</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="py-6 px-4 font-medium text-gray-900">面談依頼率</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-gray-600">20%</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-indigo-600">38%</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-green-600">+90%</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="py-6 px-4 font-medium text-gray-900">添削時間</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-gray-600">約3時間/件</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-indigo-600">0時間/件</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-green-600">-100%</td>
                  </tr>
                  <tr>
                    <td className="py-6 px-4 font-medium text-gray-900">要員稼働率</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-gray-600">65%</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-indigo-600">85%</td>
                    <td className="text-center py-6 px-4 text-2xl font-bold text-green-600">+20pt</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-indigo-600">
              <i className="ri-double-quotes-l text-4xl text-indigo-600 mb-4 w-10 h-10 flex items-center justify-center"></i>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                クライアントの反応が明らかによくなり、面談依頼率が倍増しました。
              </p>
              <p className="text-sm text-gray-500">— IT企業 営業部長</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-purple-600">
              <i className="ri-double-quotes-l text-4xl text-purple-600 mb-4 w-10 h-10 flex items-center justify-center"></i>
              <p className="text-gray-700 text-lg mb-4 leading-relaxed">
                営業担当の負担が減り、要員提案がスムーズに進むようになった
              </p>
              <p className="text-sm text-gray-500">— SES企業 マネージャー</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
              PRICING
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              必要な時に、必要な分だけ。<br />
              <span className="text-indigo-600">シンプルな料金体系</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-gray-400">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">スポットプラン</h3>
              <p className="text-gray-600 mb-6">1名分の職務経歴書添削</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">¥5,000</span>
                <span className="text-gray-600">/件</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">1件から利用可能</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">最短即日納品</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">初期費用なし</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-indigo-600 relative transform md:scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                おすすめ
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">法人プラン</h3>
              <p className="text-gray-600 mb-6">月内10名様まで添削可能</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-indigo-600">¥45,000</span>
                <span className="text-gray-600">/月</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">月10件まで添削</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">優先対応</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">専任担当者付き</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-purple-600">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">営業チームプラン</h3>
              <p className="text-gray-600 mb-6">営業担当者向け添削サブスク</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">¥15,000</span>
                <span className="text-gray-600">/人・月</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">営業担当者ごとに契約</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">無制限添削</span>
                </li>
                <li className="flex items-start gap-2">
                  <i className="ri-check-line text-green-600 text-xl w-6 h-6 flex items-center justify-center flex-shrink-0"></i>
                  <span className="text-gray-700">添削ノウハウ提供</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 md:p-12 mb-8">
            <h3 className="text-2xl font-bold mb-6 text-center">サービス利用による投資対効果</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <i className="ri-close-circle-line text-red-300 text-2xl w-6 h-6 flex items-center justify-center"></i>
                  サービス未利用の場合
                </h4>
                <p className="text-white/90 mb-4">50名の会社で2名がアベイラブルになった場合</p>
                <div className="text-3xl font-bold text-red-300">-¥1,600,000</div>
                <p className="text-sm text-white/80 mt-2">（単価80万円 × 2名）</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <i className="ri-check-circle-line text-green-300 text-2xl w-6 h-6 flex items-center justify-center"></i>
                  サービス利用の場合
                </h4>
                <p className="text-white/90 mb-4">50名全員の職務経歴書を添削</p>
                <div className="text-3xl font-bold text-green-300">¥250,000</div>
                <p className="text-sm text-white/80 mt-2">（5,000円 × 50名）で稼働率100%達成</p>
              </div>
            </div>
            <div className="text-center mt-8 p-4 bg-white/20 rounded-lg">
              <p className="text-xl font-bold">
                <i className="ri-arrow-right-line mr-2"></i>
                実質的な効果：<span className="text-yellow-300 text-2xl">+¥1,350,000</span>の価値創出
              </p>
            </div>
          </div>

          <p className="text-center text-gray-600 mb-8">
            企業規模や案件数に応じて、カスタマイズ可能です。
          </p>

          <div className="text-center">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-indigo-600 text-white px-10 py-4 rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl font-medium text-lg whitespace-nowrap cursor-pointer"
            >
              見積りを依頼する
            </button>
          </div>
        </div>
      </section>

      {/* Flow Section */}
      <section id="flow" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
              FLOW
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              たった<span className="text-indigo-600">3ステップ</span>で、すぐに改善
            </h2>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                1
              </div>
              <div className="flex-1 bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-2">職務経歴書をアップロード</h3>
                <p className="text-gray-600">Word/Excel/PDF対応。所定のフォルダに格納いただくだけで完了です。</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                2
              </div>
              <div className="flex-1 bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-2">弊社独自AI技術およびコンサルタントによる添削</h3>
                <p className="text-gray-600">IT業界に精通したプロフェッショナルが、調達担当者視点で最適化します。</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                3
              </div>
              <div className="flex-1 bg-gray-50 p-6 rounded-xl">
                <h3 className="text-xl font-bold text-gray-900 mb-2">最短当日に修正版を返却</h3>
                <p className="text-gray-600">スピーディーな納品で、営業活動を止めません。</p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center bg-indigo-50 p-6 rounded-xl">
            <p className="text-lg text-gray-700">
              <i className="ri-time-line text-indigo-600 mr-2 w-5 h-5 inline-flex items-center justify-center"></i>
              最短当日で営業現場に活用できる状態へ。スピーディーな導入が可能です。
            </p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
              TRUST
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="text-indigo-600">300社以上</span>のIT企業支援実績
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              株式会社RCIエージェンシーは、AI・ITコンサルティング領域で培った知見をもとに、<br />
              SIer/SES企業の人材活用・営業支援を多数支援。<br />
              採用・アサイン・AI活用を一気通貫でサポートできる体制を有しています。
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-indigo-600 mb-2">300+</div>
                <div className="text-gray-600">支援企業数</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-indigo-600 mb-2">95%</div>
                <div className="text-gray-600">顧客満足度</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-indigo-600 mb-2">10年</div>
                <div className="text-gray-600">業界実績</div>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center text-gray-600">
            <p>東京都渋谷区本社 / コンサルティング事業展開</p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            案件が決まる職務経歴書を、<br />
            最短1日で。
          </h2>
          <p className="text-xl mb-10 text-white/90">
            まずは1件からお試しください。職務経歴書の品質を変えます。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-white text-indigo-600 px-10 py-4 rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl font-medium text-lg whitespace-nowrap cursor-pointer"
            >
              <i className="ri-download-line mr-2"></i>
              無料で資料をダウンロード
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-indigo-700 text-white px-10 py-4 rounded-full border-2 border-white hover:bg-indigo-800 transition-all shadow-lg hover:shadow-xl font-medium text-lg whitespace-nowrap cursor-pointer"
            >
              品質の高い職務経歴書を、今すぐ。
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
              CONTACT
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              お問い合わせ
            </h2>
            <p className="text-lg text-gray-600">
              サービスに関するご質問やお見積りなど、お気軽にお問い合わせください。
            </p>
          </div>

          <form className="space-y-6 bg-gray-50 p-8 rounded-2xl" 
            data-readdy-form 
            id="contact-form"
            //onSubmit={handleSubmit}
            >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                会社名 <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                name="company"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                placeholder="株式会社〇〇"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  お名前 <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                  placeholder="山田 太郎"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  部署・役職
                </label>
                <input
                  type="text"
                  name="position"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                  placeholder="営業部 部長"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                メールアドレス <span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                placeholder="example@company.co.jp"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                電話番号 <span className="text-red-600">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all"
                placeholder="03-1234-5678"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                お問い合わせ内容 <span className="text-red-600">*</span>
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="inquiry_type" value="資料請求" className="cursor-pointer" />
                  <span>資料請求</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="inquiry_type" value="無料サンプル添削依頼" className="cursor-pointer" />
                  <span>無料サンプル添削依頼</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="inquiry_type" value="見積り依頼" className="cursor-pointer" />
                  <span>見積り依頼</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="inquiry_type" value="その他" className="cursor-pointer" />
                  <span>その他</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                メッセージ
              </label>
              <textarea
                name="message"
                rows={5}
                maxLength={500}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none transition-all resize-none"
                placeholder="ご質問やご要望などをご記入ください（500文字以内）"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white px-8 py-4 rounded-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-xl font-medium text-lg whitespace-nowrap cursor-pointer"
            >
              送信する
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">株式会社RCIエージェンシー</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                IT業界に特化した職務経歴書添削サービスを提供し、企業の成長をサポートします。
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">会社情報</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>代表取締役: 白川欣央</p>
                <p>所在地: 東京都渋谷区恵比寿南3丁目2-13</p>
                <p>リードシー恵比寿ビル1F</p>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">リンク</h4>
              <div className="space-y-2 text-sm">
                <a href="https://rci-a.com/" target="_blank"className="block text-gray-400 hover:text-white transition-colors cursor-pointer">運営会社</a>
                <a href="https://recruit.rci-a.com/" target="_blank"className="block text-gray-400 hover:text-white transition-colors cursor-pointer">採用サイト</a>
               {/* <a href="#" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">プライバシーポリシー</a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">利用規約</a>*/}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2025 RCI Agency, Inc. All rights reserved.
            </p>
            
          </div>
        </div>
      </footer>
    </div>
  );
}
