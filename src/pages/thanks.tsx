
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ThanksPage() {
  useEffect(() => {
    // ページトップにスクロール
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600" style={{ fontFamily: '"Pacifico", serif' }}>
                RCI Agency
              </h1>
            </div>
          </div>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            {/* 成功アイコン */}
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-8">
              <i className="ri-check-line text-3xl text-green-600"></i>
            </div>

            {/* メインメッセージ */}
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              お問い合わせありがとうございます
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              お問い合わせを受け付けました。<br />
              担当者より2営業日以内にご連絡いたします。
            </p>

            {/* 詳細情報 */}
            <div className="bg-gray-50 rounded-lg p-8 mb-12 text-left max-w-2xl mx-auto">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">今後の流れ</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                    1
                  </div>
                  <div>
                    <p className="text-gray-700">
                      <strong>お問い合わせ内容の確認</strong><br />
                      担当者がお問い合わせ内容を確認いたします
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                    2
                  </div>
                  <div>
                    <p className="text-gray-700">
                      <strong>ご連絡・ヒアリング</strong><br />
                      2営業日以内にメールまたはお電話でご連絡いたします
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                    3
                  </div>
                  <div>
                    <p className="text-gray-700">
                      <strong>サービス提案・お見積り</strong><br />
                      お客様のご要望に応じた最適なプランをご提案いたします
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 緊急時の連絡先 */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12 max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">お急ぎの場合</h3>
              <p className="text-blue-800 mb-3">
                緊急のご相談がございましたら、下記までお電話ください
              </p>
              <p className="text-xl font-bold text-blue-900">
                TEL: 03-1234-5678
              </p>
              <p className="text-sm text-blue-700 mt-1">
                受付時間：平日 9:00-18:00
              </p>
            </div>

            {/* アクションボタン */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-home-line mr-2"></i>
                トップページに戻る
              </Link>
              <a
                href="mailto:hirasawa.ryoko@rci-a.com?subject=職務経歴書添削サービスについて&body=お問い合わせありがとうございます。%0D%0A%0D%0A【お問い合わせ内容】%0D%0A%0D%0A【会社名】%0D%0A%0D%0A【お名前】%0D%0A%0D%0A【電話番号】%0D%0A%0D%0A【その他ご要望】%0D%0A"
                className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-mail-line mr-2"></i>
                直接メールで連絡
              </a>
            </div>
          </div>
        </div>
      </main>

      {/* フッター */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">株式会社RCIエージェンシー</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI・ITコンサルティング領域で培った知見をもとに、<br />
                SIer/SES企業の人材活用・営業支援を多数支援。
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">会社情報</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <p>〒150-0022</p>
                <p>東京都渋谷区恵比寿南3丁目2-13</p>
                <p>リードシー恵比寿ビル1F</p>
                <p>代表取締役：白川欣央</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">リンク</h4>
              <div className="space-y-2">
                <Link to="/" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                  運営会社
                </Link>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                  プライバシーポリシー
                </a>
                <a href="#" className="block text-gray-400 hover:text-white transition-colors cursor-pointer">
                  利用規約
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 RCI Agency. All rights reserved. | 
              <a href="https://readdy.ai/?origin=logo" className="hover:text-white transition-colors cursor-pointer ml-1">
                Powered by Readdy
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
