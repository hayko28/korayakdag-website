import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "6111 Sayılı Kanun İstihdam Teşviki 2028'e Uzatıldı | Koray Akdağ",
  description: "6111 sayılı istihdam teşvikinde işveren primi tamamen karşılanıyor. 7599 sayılı Kanun ile kapsama giriş tarihi 31 Aralık 2028'e uzatıldı. Güncel şartlar ve süre tablosu.",
  keywords: [
    "6111 sayılı kanun teşviki",
    "06111 teşvik",
    "genç kadın istihdam teşviki 2028",
    "4447 sayılı kanun geçici 10 madde",
    "sgk istihdam teşviki 2027",
    "işveren sigorta primi teşviki",
    "mesleki belge istihdam teşviki",
    "sgk teşvik kodu 06111",
    "7599 sayılı kanun istihdam teşviki",
    "2028 istihdam teşviki son tarih",
  ],
  alternates: {
    canonical: "/blog/6111-sayili-kanun-genc-kadin-istihdam-tesviki-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="6111 Sayılı Kanun İstihdam Teşviki: Son Başvuru Tarihi 31 Aralık 2028'e Uzatıldı, Güncel Şartlar Neler?"
      description="4447 sayılı Kanun Geçici 10. Madde kapsamındaki 06111 teşvik kodlu istihdam desteğinde işveren sigorta primi payının tamamı İşsizlik Sigortası Fonu'ndan karşılanıyor. 10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete'de yayımlanan 7599 sayılı Kanun ile kapsama giriş tarihi 31 Aralık 2028'e, Cumhurbaşkanı'nın uzatma yetkisi 31 Aralık 2029'a çekildi. Şartlar, süre tablosu ve güncel örnek tutarlarla rehber."
      category="SGK TEŞVİKLERİ • İSTİHDAM • 2026/2028"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="6111-sayili-kanun-genc-kadin-istihdam-tesviki-2026"
      programDurumu="acik"
      coverImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    >
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          📌 Bu Rehberde Neler Bulacaksınız?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          İşverenlerin en az bilinen ama en yüksek tasarruf sağlayan SGK
          teşviklerinden biri olan 6111 sayılı Kanun teşviki (SGK teşvik kodu
          06111), kapsama giriş için daha önce 31 Aralık 2026 son tarihine
          bağlıydı. 10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete&apos;de
          yayımlanan <strong>7599 sayılı Kanun</strong>&apos;un 3. maddesiyle bu
          tarih <strong>31 Aralık 2028</strong>&apos;e, Cumhurbaşkanı&apos;nın
          uzatma yetkisi ise 31 Aralık 2029&apos;a çekildi. Yani teşvik sona
          ermedi, tam tersine üç yıl daha uzadı.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>✔ Teşvikin yasal dayanağı ve kapsamı</li>
          <li>✔ Kimler (yaş, cinsiyet, belge durumuna göre) yararlanabilir?</li>
          <li>✔ Süre tablosu: 6 aydan 54 aya kadar değişen teşvik süreleri</li>
          <li>✔ 2026 asgari ücret üzerinden örnek tasarruf hesaplaması</li>
          <li>✔ İşveren için aranan şartlar</li>
          <li>✔ Adım adım uygulama süreci</li>
          <li>✔ 7599 sayılı Kanun ile uzatılan son tarihin anlamı</li>
        </ul>
      </div>

      <div className="mt-8 rounded-xl border-l-4 border-green-500 bg-green-50 p-6">
        <p className="text-sm font-semibold text-green-800">
          Güncelleme (13 Aralık 2026): 10 Aralık 2026 tarihli ve 33456 sayılı
          Resmî Gazete&apos;de yayımlanan 7599 sayılı Kanun ile 4447 sayılı
          Kanun geçici 10. maddesindeki kapsama giriş tarihi 31 Aralık
          2026&apos;dan 31 Aralık 2028&apos;e uzatıldı. Yazı bu doğrultuda
          güncellendi.
        </p>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#yasal-dayanak" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Teşvik Nedir? Yasal Dayanağı
          </Link>
          <Link href="#kimler-yararlanabilir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Kimler Yararlanabilir? Süre Tablosu
          </Link>
          <Link href="#destek-tutari" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Destek Tutarı ve 2026 Örnek Hesaplama
          </Link>
          <Link href="#isveren-sartlari" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. İşveren İçin Aranan Şartlar
          </Link>
          <Link href="#basvuru-sureci" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Adım Adım Uygulama Süreci
          </Link>
          <Link href="#neden-simdi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Son Tarih Neden 2028&apos;e Uzatıldı?
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. YASAL DAYANAK */}
      <section id="yasal-dayanak" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Teşvik Nedir? Yasal Dayanağı
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Uygulamada &quot;6111 sayılı Kanun teşviki&quot; olarak bilinen bu
          destek, aslında 6111 sayılı Kanun&apos;un 74. maddesiyle 4447 sayılı
          İşsizlik Sigortası Kanunu&apos;na eklenen{" "}
          <strong>Geçici 10. Madde</strong>&apos;ye dayanır. SGK sisteminde{" "}
          <strong>06111 kanun numarası</strong> ile uygulanır. Amacı, gençlerin
          ve kadınların işgücüne katılımını artırmak, mesleki belge/diploma
          sahibi olmayı teşvik etmek ve kayıtlı istihdamı genişletmektir.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Teşvik 2011&apos;den bu yana yürürlükte. 4447 sayılı Kanun&apos;un
          Geçici 10. maddesi, başlangıçta uygulama süresini Cumhurbaşkanı
          kararıyla en fazla 31 Aralık 2026&apos;ya kadar uzatılabilecek
          şekilde tanımlıyordu. Ancak <strong>10 Aralık 2026</strong> tarihli
          ve <strong>33456 sayılı Resmî Gazete</strong>&apos;de yayımlanan{" "}
          <strong>7599 sayılı Kanun</strong>&apos;un 3. maddesiyle bu süre
          kanun değişikliğiyle doğrudan uzatıldı: maddedeki{" "}
          <strong>&quot;31/12/2025&quot;</strong> ibaresi{" "}
          <strong>&quot;31/12/2028&quot;</strong> olarak, Cumhurbaşkanı&apos;nın
          uzatma yetkisini sınırlayan <strong>&quot;31/12/2026&quot;</strong>{" "}
          ibaresi ise <strong>&quot;31/12/2029&quot;</strong> olarak
          değiştirildi. Bu düzenleme uyarınca artık{" "}
          <strong>1 Mart 2011 – 31 Aralık 2028</strong> tarihleri arasında işe
          alınan uygun sigortalılar için teşvikten yararlanılabiliyor; ayrıca
          Cumhurbaşkanı gerekirse bu tarihi 31 Aralık 2029&apos;a kadar daha da
          uzatabilir.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Kısaca: teşvik kalıcı değil, süreye bağlı bir uygulama. Önceki
            düzenlemede son tarih 31 Aralık 2026&apos;ydı; 7599 sayılı Kanun
            ile bu tarih <strong>31 Aralık 2028</strong>&apos;e çekildi. Bu
            tarihten sonra işe alınacak personel için teşvik hakkının doğması,
            kanunda yeni bir uzatma yapılmasına veya Cumhurbaşkanı&apos;nın
            tanınan yetkiyi (en fazla 31 Aralık 2029&apos;a kadar) kullanmasına
            bağlı.
          </p>
        </div>
      </section>

      {/* 2. KİMLER YARARLANABİLİR */}
      <section id="kimler-yararlanabilir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Kimler Yararlanabilir? Süre Tablosu
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Teşvikten yararlanmak için işe alınan sigortalının şu temel şartları
          taşıması gerekir:
        </p>
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-green-700">
            ✅ Sigortalıda Aranan Temel Şartlar
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-green-600">
            <li>18 yaşından büyük olmak.</li>
            <li>
              İşe giriş tarihinden önceki <strong>son 6 ay</strong> boyunca
              5510 sayılı Kanun&apos;un 4/a maddesi kapsamında sigortalı
              olarak çalışmamış (aylık prim ve hizmet belgesinde bildirilmemiş)
              olmak.
            </li>
            <li>
              <strong>Kadınlarda</strong> üst yaş sınırı aranmaz.
              <strong> Erkeklerde</strong> 18-29 yaş aralığında olmak esas
              alınır; 29 yaşını dolduranlar ancak mesleki belge/diploma
              sahibiyse ve sınırlı sürelerle teşvikten faydalanabilir.
            </li>
            <li>
              Mesleki yeterlilik belgesi sahibi olunması veya mesleki ve
              teknik eğitim veren orta/yüksek öğretim kurumunu ya da İŞKUR
              işgücü yetiştirme kursunu bitirmiş olunması hâlinde teşvik
              süresi belirgin şekilde uzuyor. Bu durumda sigortalının,
              belgede belirtilen meslek veya alanda işe alınmış ve çalışıyor
              olması gerekir.
            </li>
            <li>
              Teşvikten aynı sigortalı için yalnızca bir kez yararlanılabilir;
              sigortalı destek süresini tamamlamadan işsiz kalırsa kalan
              süreden yeniden yararlanılamaz.
            </li>
            <li>
              Fiilen çalışılmış veya kanunen çalışılmış sayılan sürelerin
              (yıllık izin, resmî tatil vb.) bildirilmesi.
            </li>
          </ul>
        </div>

        <p className="mt-10 mb-6 text-lg leading-9 text-gray-700">
          Teşvik süresi, sigortalının belge durumuna ve İŞKUR&apos;a kayıtlı
          işsiz olup olmadığına göre değişiyor:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Sigortalının Durumu</th>
                <th className="p-5">İŞKUR Kaydı Yoksa</th>
                <th className="p-5">İŞKUR&apos;a Kayıtlı İşsizse</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Mesleki yeterlilik belgesi sahibi</td>
                <td className="p-5">48 ay</td>
                <td className="p-5">54 ay</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Mesleki ve teknik eğitim veren orta/yüksek öğretim mezunu veya İŞKUR işgücü yetiştirme kursunu bitirmiş</td>
                <td className="p-5">36 ay</td>
                <td className="p-5">42 ay</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">18-29 yaş genç / kadın, belgesi yok</td>
                <td className="p-5">24 ay</td>
                <td className="p-5">30 ay</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">29 yaş üzeri erkek, belge/diploma sahibi</td>
                <td className="p-5">24 ay</td>
                <td className="p-5">30 ay</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Çalışırken (5510 sayılı Kanun 4/a kapsamında) mesleki yeterlik belgesi alan veya mesleki ve teknik eğitim veren okulu bitirenler</td>
                <td className="p-5" colSpan={2}>12 ay</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">29 yaş üzeri erkek, belgesi yok</td>
                <td className="p-5">Yararlanamaz</td>
                <td className="p-5">6 ay</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Önemli nokta: teşvik hakkı, işe alım tarihi 31 Aralık 2028&apos;e
            kadar gerçekleştiği sürece doğuyor. Yani 2028 sonuna kadar işe
            alınan ve mesleki yeterlilik belgesi bulunan bir çalışan için
            işveren, hakkı kazandıktan sonra işe alım tarihinden itibaren en
            fazla 54 ay boyunca (yaklaşık 4,5 yıl) bu teşvikten faydalanmaya
            devam edebilir.
          </p>
        </div>
      </section>

      {/* 3. DESTEK TUTARI */}
      <section id="destek-tutari" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Destek Tutarı ve 2026 Örnek Hesaplama
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Teşvik kapsamında, uygun sigortalının prime esas kazancı üzerinden
          hesaplanan <strong>işveren hissesine düşen sigorta priminin
          tamamı</strong> İşsizlik Sigortası Fonu&apos;ndan karşılanır.
          İşveren, sadece sigortalı hissesini ve varsa diğer yasal kesintileri
          öder; kendi payına düşen kısmı fiilen ödemez.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          SGK&apos;nın 2026 teşvik tablosuna göre bu, prime esas kazancın{" "}
          <strong>%21,75&apos;ine</strong> denk gelen bir aylık tasarruf demektir:
          genel sektörlerde %2 Hazine desteği ile %19,75 İşsizlik Sigortası
          Fonu payı, imalat sanayiinde ise %5 Hazine desteği ile %16,75
          İşsizlik Sigortası Fonu payı toplamda yine %21,75 eder. 2026 yılı
          için geçerli <strong>brüt asgari ücret (33.030 TL)</strong>{" "}
          ve <strong>SGK prime esas kazanç tavanı (297.270 TL)</strong> üzerinden
          örnek rakamlar şöyle:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Prime Esas Kazanç (2026)</th>
                <th className="p-5">Yaklaşık Aylık İşveren Tasarrufu</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">33.030 TL (asgari ücret)</td>
                <td className="p-5">≈ 7.184 TL</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">297.270 TL (SGK tavanı)</td>
                <td className="p-5">≈ 64.656 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Bu rakamlar sabit oranlar değil; sigortalının sektörü (imalat
            olup olmadığı), ücreti ve varsa aynı anda uygulanabilen başka
            teşviklerle birlikte hesaplanma şekli işletmeden işletmeye
            değişebilir. Örneğin 10 kişilik bir ekibin yarısını uygun
            profilde ve asgari ücret civarında istihdam eden bir işletme,
            yıllık bazda yüz binlerce TL&apos;lik bir prim tasarrufuna
            ulaşabilir. Şirketinize özel net rakamı görmek için bordro
            verileriniz üzerinden hesaplama yapılması gerekir.
          </p>
        </div>
      </section>

      {/* 4. İŞVEREN ŞARTLARI */}
      <section id="isveren-sartlari" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. İşveren İçin Aranan Şartlar
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Teşvikten yararlanmak isteyen işverenlerin de aşağıdaki koşulları
          sağlaması gerekir:
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <div className="mb-4 text-4xl">🏢</div>
            <h3 className="mb-4 text-xl font-bold text-[#071A2F]">Özel Sektör İşvereni Olmak</h3>
            <p className="text-gray-700">
              Teşvik yalnızca özel sektör işyerlerinde uygulanır; kamu
              ihalesi/kamu kurumu işlerinde çalıştırılan sigortalılar için
              teşvikten yararlanılamaz.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <div className="mb-4 text-4xl">📈</div>
            <h3 className="mb-4 text-xl font-bold text-[#071A2F]">Ortalamaya İlave İstihdam</h3>
            <p className="text-gray-700">
              İşe alınan kişi, işe giriş tarihinden önceki 6 aylık ortalama
              sigortalı sayısına <strong>ilave</strong> olmalı; bu şart her ay
              yeniden kontrol edilir. Mevcut çalışan sayısını azaltıp yerine
              başka biri almak teşvik hakkı doğurmaz.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <div className="mb-4 text-4xl">🧾</div>
            <h3 className="mb-4 text-xl font-bold text-[#071A2F]">Prim ve Beyan Yükümlülükleri</h3>
            <p className="text-gray-700">
              Aylık Prim ve Hizmet Belgesi / Muhtasar ve Prim Hizmet
              Beyannamesi&apos;nin yasal süresinde verilmesi, kalan primlerin
              zamanında ödenmesi gerekir.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <div className="mb-4 text-4xl">⚖️</div>
            <h3 className="mb-4 text-xl font-bold text-[#071A2F]">SGK Borcu Bulunmaması</h3>
            <p className="text-gray-700">
              İşyerinin muaccel (vadesi geçmiş) sigorta prim, idari para
              cezası vb. borcu bulunmaması gerekir; yapılandırılmış ve
              düzenli ödenen borçlar bu şartı bozmaz.
            </p>
          </div>
        </div>
      </section>

      {/* 5. BAŞVURU SÜRECİ */}
      <section id="basvuru-sureci" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Adım Adım Uygulama Süreci
        </h2>
        <p className="mb-10 text-lg leading-9 text-gray-700">
          6111 teşviki için ayrı bir &quot;başvuru formu&quot; doldurulmaz;
          süreç bordro ve SGK bildirim sistemi üzerinden işletilir:
        </p>
        <div className="space-y-6">
          <div className="flex gap-6 rounded-xl border p-6 shadow-sm">
            <div className="text-3xl font-black text-orange-500">1</div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-[#071A2F]">Uygunluk Sorgusu</h3>
              <p className="text-gray-700">
                İşe alınacak adayın son 6 aylık sigortalılık geçmişi ve
                yaş/belge durumu, e-SGK İşveren Sistemi üzerinden sorgulanarak
                06111 kapsamına girip girmediği tespit edilir.
              </p>
            </div>
          </div>
          <div className="flex gap-6 rounded-xl border p-6 shadow-sm">
            <div className="text-3xl font-black text-orange-500">2</div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-[#071A2F]">İşe Giriş Bildirgesi</h3>
              <p className="text-gray-700">
                Sigortalı işe giriş bildirgesi yasal süresinde (işe başlamadan
                önce) SGK&apos;ya verilir.
              </p>
            </div>
          </div>
          <div className="flex gap-6 rounded-xl border p-6 shadow-sm">
            <div className="text-3xl font-black text-orange-500">3</div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-[#071A2F]">Beyannamede 06111 Kodu Seçimi</h3>
              <p className="text-gray-700">
                Aylık Muhtasar ve Prim Hizmet Beyannamesi&apos;nde ilgili
                sigortalı için 06111 kanun numarası seçilerek teşvikli
                bildirim yapılır.
              </p>
            </div>
          </div>
          <div className="flex gap-6 rounded-xl border p-6 shadow-sm">
            <div className="text-3xl font-black text-orange-500">4</div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-[#071A2F]">Aylık Şart Kontrolü</h3>
              <p className="text-gray-700">
                Ortalama sigortalı sayısı, borç durumu ve beyanname/ödeme
                süreleri gibi şartlar her ay yeniden değerlendirilir; şartın
                bozulduğu ay için teşvik uygulanmaz.
              </p>
            </div>
          </div>
          <div className="flex gap-6 rounded-xl border p-6 shadow-sm">
            <div className="text-3xl font-black text-orange-500">5</div>
            <div>
              <h3 className="mb-2 text-lg font-bold text-[#071A2F]">Kalan Primlerin Ödenmesi</h3>
              <p className="text-gray-700">
                İşveren hissesi dışında kalan sigortalı hissesi ve varsa diğer
                yükümlülükler yasal süresinde ödenerek süreç tamamlanır.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEDEN ŞİMDİ */}
      <section id="neden-simdi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Son Tarih Neden 2028&apos;e Uzatıldı?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Teşvikin en çok gözden kaçırılan yönü, kalıcı değil{" "}
          <strong>süreye bağlı bir uygulama</strong> olmasıdır. Daha önce 25
          Aralık 2025 tarihli 10769 sayılı Cumhurbaşkanı Kararı, kapsama
          yeni işe alım yapılabilecek son tarihi 31 Aralık 2026 olarak
          belirlemişti ve kanun Cumhurbaşkanı&apos;na bu tarihten öteye uzatma
          yetkisi tanımıyordu. Çalışma Bakanlığı&apos;nın açıklamasına göre bu
          istihdam teşviki için 2027-2029 döneminde yaklaşık 220,5 milyar TL
          kaynak ayrılması planlanıyor; bu nedenle süre, 2026&apos;da sona
          erdirilmek yerine kanun değişikliğiyle uzatıldı. 7599 sayılı
          Kanun&apos;un yürürlüğe girmesiyle durum şöyle:
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-4 text-xl font-bold text-green-700">
              ✅ 31 Aralık 2028&apos;e kadar işe alım yapılırsa
            </h3>
            <p className="text-gray-700">
              Teşvik hakkı doğar ve süre tablosuna göre (6-54 ay) hak, işe
              alım tarihinden itibaren işlemeye başlar; hakkı kazanan işveren
              ilgili ayları sonuna kadar kullanmaya devam edebilir.
            </p>
          </div>
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
            <h3 className="mb-4 text-xl font-bold text-red-700">
              ⚠️ 31 Aralık 2028&apos;den sonra işe alım yapılırsa
            </h3>
            <p className="text-gray-700">
              Kanunda yeni bir uzatma yapılmadığı veya Cumhurbaşkanı 31 Aralık
              2029&apos;a kadar tanınan yetkiyi kullanmadığı sürece, bu
              tarihten sonra işe alınan personel için 06111 teşvikinden
              yararlanma imkânı kalmaz.
            </p>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Uzayan süre işverenlere ek bir rahatlık sağlasa da, kalıcı bir hak
          değildir. Uygun profildeki (18-29 yaş genç, kadın veya mesleki
          belge/diploma sahibi) personel alımlarını planlarken, güncel son
          tarihin 31 Aralık 2028 olduğunu ve bu tarihin ilerleyen yıllarda
          yeniden değişebileceğini göz önünde bulundurmak gerekir.
        </p>
      </section>

      {/* 7. DİKKAT EDİLMESİ GEREKENLER */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Geriye dönük ilk kez yararlanma (1 Mayıs 2021 sonrası dönemler için) mümkün değildir; teşvik zamanında beyan edilmelidir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Aynı sigortalı için aynı anda birden fazla SGK teşvikinden yararlanılamaz; hangi teşvikin işletmeye daha avantajlı olduğu önceden hesaplanmalı
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ortalama sigortalı sayısı şartı her ay yeniden kontrol edilir; personel azaltımı yapan işyerlerinde teşvik durabilir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Çalıştırdığı kişileri sigortalı olarak bildirmediği denetimle tespit edilen işveren, bir yıl süreyle bu teşvikten yararlanamaz; kayıt dışı istihdam veya muvazaalı işlem tespiti hâlinde teşvik geriye dönük iptal edilip gecikme cezasıyla geri alınabilir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Beyanname ve ödemelerin süresinde yapılmaması, ilgili ay için teşvik hakkının kaybedilmesine yol açar
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ İmalat sektöründeki işyerlerinde ilave puan indirimi devreye girdiğinden hesaplama farklılaşabilir; sektör kodunuzu (NACE) doğru bildirin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Süre tablosundaki ay sayıları, işe alım tarihinden itibaren işlediği için erken başvuru daha uzun toplam fayda sağlar
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Bordro ve teşvik hesaplamalarınızı ayrı bir yerel muhasebeci aramadan uçtan uca bize devredebilirsiniz
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Bordro ve SGK Teşvik Süreçlerinizi Biz Yönetiyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Hangi çalışanlarınızın 6111 sayılı Kanun teşviki veya diğer SGK
            teşviklerinden yararlanabileceğinin tespiti, doğru kodun
            beyannameye işlenmesi ve şartların her ay takip edilmesi teknik
            bir süreçtir. Bordro yönetimi ve SGK teşvik/kredibilite
            analizlerinizi, ayrı bir yerel muhasebeci aramanıza gerek kalmadan
            baştan sona biz yürütüyoruz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Şirketinize özel tasarruf potansiyelini birlikte hesaplamak için
              bizimle iletişime geçebilirsiniz.
            </Link>
          </p>
        </div>
      </section>

      {/* 8. SIK SORULAN SORULAR */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              6111 sayılı Kanun teşviki ile 06111 teşvik kodu aynı şey mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. Halk arasında ve mevzuat yazışmalarında &quot;6111 sayılı
              Kanun teşviki&quot; olarak anılan uygulama, teknik olarak 4447
              sayılı Kanun&apos;un Geçici 10. maddesine dayanır ve SGK
              sisteminde 06111 kanun numarasıyla bildirilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Teşvik süresi doldu, çalışan hâlâ işyerinde çalışıyor. Ne olur?
            </h3>
            <p className="leading-8 text-gray-700">
              Süre tablosunda belirtilen ay sayısı (24-54 ay) dolduğunda
              teşvik kendiliğinden sona erer; çalışan işyerinde çalışmaya
              devam etse dahi o tarihten sonraki primler normal oranlar
              üzerinden bildirilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Şu an çalışan personelim için geriye dönük başvuru yapabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              1 Mayıs 2021 sonrası dönemler için ilk kez geriye dönük
              yararlanma mümkün değildir. Teşvik, uygunluk şartlarının
              oluştuğu ayda zamanında beyan edilmelidir; bu nedenle mevcut
              personelinizin teşvike uygunluğunun önceden kontrol edilmesi
              önemlidir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              31 Aralık 2026&apos;dan sonra teşvik tamamen kalkacak mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Daha önce geçerli olan 31 Aralık 2026 son tarihi, 10
              Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete&apos;de
              yayımlanan 7599 sayılı Kanun&apos;un 3. maddesiyle{" "}
              <strong>31 Aralık 2028</strong>&apos;e uzatıldı. Cumhurbaşkanı&apos;na
              da bu tarihi gerekirse 31 Aralık 2029&apos;a kadar uzatma
              yetkisi tanındı. Yani teşvik 2026&apos;da sona ermedi, 2028
              sonuna kadar kapsama yeni personel alınabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Küçük bir işletme için bu teşvik gerçekten anlamlı bir tasarruf sağlar mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Asgari ücretli bir çalışan için aylık yaklaşık 7.000 TL
              civarında bir işveren primi tasarrufu, 24-54 aylık süre boyunca
              tek bir personel için dahi yüz binlerce TL&apos;ye ulaşabilir.
              Birden fazla uygun profilde personel istihdam eden işletmelerde
              bu tutar katlanarak artar.
            </p>
          </div>
        </div>
      </section>

      {/* SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Sonuç
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          6111 sayılı Kanun teşviki (06111), Türkiye&apos;deki en yüksek
          oranlı SGK istihdam teşviklerinden biri olmasına rağmen, süreye
          bağlı ve teknik şartları olan bir uygulama olduğu için çoğu
          işletme tarafından tam kapasiteyle kullanılmıyor. 7599 sayılı
          Kanun ile kapsama giriş tarihinin 31 Aralık 2028&apos;e uzatılması,
          uygun profildeki personel alımlarını planlamak için işverenlere
          ek bir zaman kazandırdı. Doğru hesaplama, doğru bildirim ve her ay
          takip gerektiren bu süreçte profesyonel destek almak, hem teşvik
          hakkının kaybedilmesini hem de hatalı bildirimden doğabilecek geri
          ödeme risklerini önler.
        </p>
      </section>

      {/* RESMİ KAYNAKLAR */}
      <section className="mt-16 rounded-2xl border border-gray-200 bg-gray-50 p-8">
        <h3 className="mb-4 text-xl font-bold text-[#071A2F]">
          Resmî Kaynaklar
        </h3>
        <ul className="ml-6 list-disc space-y-2 text-gray-700">
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261210-1.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              7599 Sayılı Kanun, 10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2025/12/20251225-23.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              10769 Sayılı Cumhurbaşkanı Kararı, 25 Aralık 2025 tarihli ve 33118 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://www.sgk.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Sosyal Güvenlik Kurumu (SGK) - 4447 Sayılı Kanun Geçici 10. Madde Teşvik Uygulaması
            </a>
          </li>
        </ul>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
        <Link
          href="/blog/istihdami-koruma-destek-programi-2026"
          className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
        >
          <div className="mb-2 text-sm font-semibold text-orange-600">KOSGEB • İSTİHDAM DESTEĞİ • 2026</div>
          <h3 className="text-lg font-bold text-[#071A2F]">İstihdamı Koruma Destek Programı 2026</h3>
        </Link>
        <Link
          href="/blog/kosgeb-kapasite-gelistirme-destek-programi-2026"
          className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
        >
          <div className="mb-2 text-sm font-semibold text-orange-600">KOSGEB • DEVLET DESTEKLERİ • 2026</div>
          <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB Kapasite Geliştirme Destek Programı 2026</h3>
        </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"6111 sayılı Kanun teşviki ile 06111 teşvik kodu aynı şey mi?","acceptedAnswer":{"@type":"Answer","text":"Evet. Halk arasında ve mevzuat yazışmalarında \"6111 sayılı Kanun teşviki\" olarak anılan uygulama, teknik olarak 4447 sayılı Kanun'un Geçici 10. maddesine dayanır ve SGK sisteminde 06111 kanun numarasıyla bildirilir."}},{"@type":"Question","name":"Teşvik süresi doldu, çalışan hâlâ işyerinde çalışıyor. Ne olur?","acceptedAnswer":{"@type":"Answer","text":"Süre tablosunda belirtilen ay sayısı (24-54 ay) dolduğunda teşvik kendiliğinden sona erer; çalışan işyerinde çalışmaya devam etse dahi o tarihten sonraki primler normal oranlar üzerinden bildirilir."}},{"@type":"Question","name":"Şu an çalışan personelim için geriye dönük başvuru yapabilir miyim?","acceptedAnswer":{"@type":"Answer","text":"1 Mayıs 2021 sonrası dönemler için ilk kez geriye dönük yararlanma mümkün değildir. Teşvik, uygunluk şartlarının oluştuğu ayda zamanında beyan edilmelidir; bu nedenle mevcut personelinizin teşvike uygunluğunun önceden kontrol edilmesi önemlidir."}},{"@type":"Question","name":"31 Aralık 2026'dan sonra teşvik tamamen kalkacak mı?","acceptedAnswer":{"@type":"Answer","text":"Hayır. Daha önce geçerli olan 31 Aralık 2026 son tarihi, 10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete'de yayımlanan 7599 sayılı Kanun'un 3. maddesiyle 31 Aralık 2028'e uzatıldı. Cumhurbaşkanı'na da bu tarihi gerekirse 31 Aralık 2029'a kadar uzatma yetkisi tanındı. Yani teşvik 2026'da sona ermedi, 2028 sonuna kadar kapsama yeni personel alınabilir."}},{"@type":"Question","name":"Küçük bir işletme için bu teşvik gerçekten anlamlı bir tasarruf sağlar mı?","acceptedAnswer":{"@type":"Answer","text":"Asgari ücretli bir çalışan için aylık yaklaşık 7.000 TL civarında bir işveren primi tasarrufu, 24-54 aylık süre boyunca tek bir personel için dahi yüz binlerce TL'ye ulaşabilir. Birden fazla uygun profilde personel istihdam eden işletmelerde bu tutar katlanarak artar."}}]}) }}
      />
    </BlogLayout>
  );
}
