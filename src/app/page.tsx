import Image from "next/image";

const LINE_URL = "https://line.me/ti/p/Jx8-Qq4XSX";

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* ヒーロー */}
      <section className="relative px-6 py-16 sm:py-24 text-center bg-gradient-to-b from-orange-50 to-stone-50">
        <p className="text-sm font-medium text-orange-600 mb-4">
          🍜 メンエス特化 / 移籍・出稼ぎ・未経験相談
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-8">
          店選びで失敗したくない
          <br />
          <span className="text-orange-500">🍜 キャスト</span>へ
        </h1>

        <div className="mb-8 max-w-sm mx-auto bg-white border-2 border-orange-200 rounded-2xl p-6 shadow-sm">
          <p className="text-xl sm:text-2xl font-bold text-stone-900 mb-3 leading-snug">
            今の店より
            <br />
            <span className="text-orange-500">確実に稼がせる。</span>
          </p>
          <p className="text-base sm:text-lg font-medium text-stone-700 leading-relaxed">
            未経験でも
            <br className="sm:hidden" />
            <span className="font-bold text-orange-600 text-xl sm:text-2xl">
              月50万〜100万以上
            </span>
            <span className="block sm:inline">可能 ✨</span>
          </p>
        </div>

        <p className="text-base sm:text-lg text-stone-600 mb-8 max-w-md mx-auto leading-relaxed">
          「今の店、アベ落ちてない？」
          <br />
          「体験入店、どこ受ければいい？」
          <br />
          「出稼ぎ気になるけど不安」
          <br />
          — まずは無料相談から。
        </p>
        <a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-8 py-4 bg-[#06C755] text-white text-lg font-bold rounded-full shadow-lg hover:opacity-90 transition"
        >
          LINEで無料相談
        </a>
        <p className="text-xs text-stone-500 mt-3">完全無料 / 強引な勧誘なし</p>
      </section>

      {/* 共感 */}
      <section className="px-6 py-12 sm:py-16">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">
            こんな悩み、ありませんか？
          </h2>
          <ul className="space-y-3">
            {[
              "アベ落ちて辛い、次どこ受ければいいか分からない",
              "体験入店、一度失敗してるから慎重に選びたい",
              "移籍検討してるけど、担当に切り出す勇気が出ない",
              "出稼ぎ気になるけど、知らない街で不安",
            ].map((text) => (
              <li
                key={text}
                className="flex items-start gap-3 p-4 bg-white rounded-lg border border-stone-200"
              >
                <span className="text-orange-500 text-xl leading-none mt-0.5">
                  ✓
                </span>
                <span className="text-sm sm:text-base">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* なぜ私に相談 */}
      <section className="px-6 py-12 sm:py-16 bg-orange-50">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">なぜ私に相談？</h2>
          <div className="space-y-6">
            {[
              {
                num: "01",
                title: "🍜 メンエス特化",
                desc: "他業種は紹介しません。メンエスだけを深く掘り下げてサポートするから、店ごとの実情まで踏み込んで話せます。",
              },
              {
                num: "02",
                title: "全フェーズ対応",
                desc: "未経験者の初出勤から、在籍中の悩み、移籍・出稼ぎ・退店まで。メンエス業界のどのフェーズでも相談OK。",
              },
              {
                num: "03",
                title: "担当として継続サポート",
                desc: "一回きりじゃなく、入店後も継続的にフォロー。困った時に LINE で気軽に聞ける環境を提供します。",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-white p-6 rounded-xl shadow-sm border border-stone-100"
              >
                <p className="text-orange-500 font-bold text-sm mb-2">
                  {item.num}
                </p>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* プロフィール */}
      <section className="px-6 py-12 sm:py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="inline-block w-32 h-32 mb-6 relative">
            <Image
              src="/avatar.png"
              alt="しごと探しの🍜🌀さん"
              fill
              sizes="128px"
              className="rounded-full object-cover"
              priority
            />
          </div>
          <h2 className="text-xl font-bold mb-1">しごと探しの🍜🌀さん</h2>
          <p className="text-sm text-stone-500 mb-6">@2career_st</p>
          <p className="text-stone-700 text-sm leading-relaxed max-w-xs mx-auto">
            メンエス業界に特化したスカウト・サポート担当。
            未経験から在籍中のキャスト、移籍・出稼ぎ希望まで、
            業界の細かい情報をお伝えしながら一緒に最適なお店探しをします。
          </p>
        </div>
      </section>

      {/* 実績 */}
      <section className="px-6 py-12 sm:py-16 bg-stone-100">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">実績</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="bg-white p-6 rounded-xl text-center shadow-sm">
              <p className="text-4xl sm:text-5xl font-bold text-orange-500 mb-2">
                300<span className="text-2xl">+</span>
              </p>
              <p className="text-sm text-stone-600">サポート実績</p>
            </div>
            <div className="bg-white p-6 rounded-xl text-center shadow-sm">
              <p className="text-4xl sm:text-5xl font-bold text-orange-500 mb-2">
                5<span className="text-2xl">年</span>
              </p>
              <p className="text-sm text-stone-600">業界経験</p>
            </div>
            <div className="bg-white p-6 rounded-xl text-center shadow-sm">
              <p className="text-3xl sm:text-4xl font-bold text-orange-500 mb-1">
                アベ10万
              </p>
              <p className="text-xs text-orange-600 font-bold mb-2">続出</p>
              <p className="text-xs text-stone-600 leading-tight">
                (出稼ぎ12時間
                <br className="sm:hidden" />
                待機で)
              </p>
            </div>
          </div>

          {/* 実際の精算スクショ */}
          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm max-w-sm mx-auto">
            <p className="text-sm text-stone-700 text-center font-medium mb-3">
              実際の精算明細：
              <span className="text-orange-600 font-bold">
                11時間で101,000円
              </span>
            </p>
            <div className="relative w-full rounded-lg overflow-hidden border border-stone-200">
              <Image
                src="/screenshots/proof-payment.png"
                alt="実際の精算明細：11時間で101,000円"
                width={780}
                height={1023}
                sizes="(max-width: 768px) 100vw, 384px"
                className="w-full h-auto"
              />
            </div>
            <p className="text-xs text-stone-500 text-center mt-3">
              (キャストからの報告 / 個人情報加工済み)
            </p>
          </div>
        </div>
      </section>

      {/* 実際の相談の声 */}
      <section className="px-6 py-12 sm:py-16">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-3 text-center">実際の相談の声</h2>
          <p className="text-sm text-stone-500 text-center mb-8 leading-relaxed">
            LINE で実際にこんなやり取りをしてます
            <br />
            <span className="text-xs">
              (個人特定できる部分はモザイク処理済み)
            </span>
          </p>
          <div className="space-y-6">
            {[
              {
                file: "inquiry-01.png",
                label: "X 投稿経由で『メンエス興味あります』 のお問い合わせ",
                width: 781,
                height: 1062,
              },
              {
                file: "inquiry-02.png",
                label: "未経験スペ107 → 都内週2.3で月30↑ の相談",
                width: 759,
                height: 1083,
              },
            ].map((item) => (
              <div
                key={item.file}
                className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm"
              >
                <div className="relative w-full">
                  <Image
                    src={`/screenshots/${item.file}`}
                    alt={item.label}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 768px) 100vw, 384px"
                    className="w-full h-auto"
                  />
                </div>
                <div className="p-4 text-sm text-stone-700">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-12 sm:py-16 bg-stone-100">
        <div className="max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">よくある質問</h2>
          <div className="space-y-3">
            {[
              {
                q: "相談料はかかりますか？",
                a: "完全無料です。入店後の紹介料も発生しません(店舗側からのみ報酬を受け取る仕組み)。",
              },
              {
                q: "身バレが心配です",
                a: "個人情報の取扱には最大限配慮します。LINEのやり取りも秘匿性高く、周囲にバレることはありません。",
              },
              {
                q: "強引な勧誘はありますか？",
                a: "ありません。まずは情報共有から始めて、自分自身が納得した上で決めてもらいます。",
              },
              {
                q: "未経験でも大丈夫？",
                a: "もちろん。未経験向けに丁寧に説明します。業界用語や面接の流れから一緒に整理しましょう。",
              },
              {
                q: "他県や出稼ぎも相談できる？",
                a: "全国対応可。出稼ぎは特に店舗ごとの当たり外れが大きいので、慎重に情報共有しながら進めます。",
              },
            ].map((item, i) => (
              <details
                key={i}
                className="group bg-white border border-stone-200 rounded-lg overflow-hidden"
              >
                <summary className="cursor-pointer p-4 font-medium text-sm flex justify-between items-center hover:bg-stone-50 list-none">
                  <span className="pr-2">Q. {item.q}</span>
                  <span className="text-orange-500 text-xl leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div className="px-4 pb-4 text-sm text-stone-600 leading-relaxed">
                  A. {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* クロージング CTA */}
      <section className="px-6 py-16 sm:py-20 bg-gradient-to-b from-orange-50 to-orange-100 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          迷ったらまず、相談から
        </h2>
        <p className="text-stone-700 mb-8 max-w-sm mx-auto leading-relaxed">
          LINE 友だち追加するだけ。
          <br />
          メッセージ送らなくても、登録だけでもOKです。
        </p>
        <a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-10 py-5 bg-[#06C755] text-white text-xl font-bold rounded-full shadow-lg hover:opacity-90 transition"
        >
          LINEで無料相談する
        </a>
        <p className="text-xs text-stone-500 mt-4">完全無料 / 強引な勧誘なし</p>
      </section>

      {/* フッター */}
      <footer className="px-6 py-8 bg-stone-900 text-stone-400 text-xs text-center">
        <p className="mb-3">© 2026 しごと探しの🍜🌀さん</p>
        <div className="flex justify-center gap-4 mb-2">
          <a
            href="https://x.com/2career_st"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            X
          </a>
          <a
            href="https://bsky.app/profile/2career-st.bsky.social"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            Bluesky
          </a>
          <a
            href="https://www.threads.com/@2career_st"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            Threads
          </a>
          <a
            href="https://mond.how/ja/2career_st"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            Mond
          </a>
        </div>
        <p className="text-stone-500">メンエス業界特化のスカウト・サポート</p>
      </footer>
    </main>
  );
}
