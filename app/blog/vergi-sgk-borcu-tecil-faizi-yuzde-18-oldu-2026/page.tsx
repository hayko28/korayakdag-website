import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Vergi ve SGK Borcu Tecil Faizi %18'e Düştü: 2027 Taksit Rehberi | Koray Akdağ",
  description:
    "3 Aralık 2026'da yayımlanan Tahsilat Genel Tebliği (Seri:B Sıra No:21) ve SGK Genelgesi 2026/24 ile tecil faizi yıllık %29'dan %18'e indi. Hangi borçlar kapsamda, taksit sayısı likidite oranına göre nasıl belirleniyor, başvuru son tarihleri ve dikkat edilmesi gerekenlerle güncel rehber.",
  keywords: [
    "tecil faizi 2027",
    "vergi borcu taksitlendirme 2027",
    "Tahsilat Genel Tebliği Seri B No 21",
    "SGK Genelgesi 2026/24",
    "vergi borcu tecil başvurusu",
    "SGK prim borcu tecil",
    "tecil faizi yüzde 18",
    "likidite oranı tecil taksit",
  ],
  alternates: {
    canonical: "/blog/vergi-sgk-borcu-tecil-faizi-yuzde-18-oldu-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Vergi ve SGK Borcunuzu 72 Aya Kadar Taksitle Ödeyebilirsiniz: Tecil Faizi Neden %18'e Düştü?"
      description="3 Aralık 2026 tarihli ve 33449 sayılı Resmî Gazete'de yayımlanan Tahsilat Genel Tebliği (Seri:B Sıra No:21) ile vergi dairesi borçlarında, aynı gün yayımlanan SGK Genelgesi 2026/24 ile de prim borçlarında tecil faizi yıllık %29'dan %18'e indirildi. Hangi borçlar kapsamda, taksit sayısı nasıl belirleniyor ve başvuru son tarihleri ne zaman; resmî kaynaklarla güncel rehber."
      category="VERGİ VE SGK DANIŞMANLIĞI • TECİL FAİZİ İNDİRİMİ • 2026/2027"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="vergi-sgk-borcu-tecil-faizi-yuzde-18-oldu-2026"
      programDurumu="acik"
      sonBasvuruTarihi="5 Şubat 2027 (vergi) / 31 Ocak 2027 (SGK)"
      coverImage="https://images.unsplash.com/photo-1637497601387-0cc99a234251?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Şirketinizin Tecil Planını Birlikte Hesaplayalım"
      ctaText="Bilançonuzdan likidite oranınızı çıkarır, vergi dairesi ve SGK borçlarınız için size kaç taksit uygulanacağını baştan hesaplar, başvuru formlarını ve eklerini birlikte hazırlarız."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Aralık ayı, pek çok şirket için vadesi geçmiş vergi ve SGK prim
        borçlarının gündeme geldiği bir dönem. Tam da bu dönemde, 3 Aralık
        2026&apos;da aynı gün içinde iki ayrı düzenleme yürürlüğe girdi:
        Hazine ve Maliye Bakanlığı&apos;nın vergi borçları için yayımladığı
        Tahsilat Genel Tebliği (Seri:B Sıra No:21) ve SGK&apos;nın prim
        borçları için yayımladığı 2026/24 sayılı Genelge. İkisinin ortak
        noktası aynı: tecil faizi yıllık %29&apos;dan %18&apos;e indi ve bazı
        borç gruplarında taksit sayısı arttı. Bu yazıda iki düzenlemeyi
        birlikte, kimin hangi borç için hangi başvuruyu yapması gerektiğini
        ayırarak ele alıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ <strong>Tecil faizi yıllık %18 oldu.</strong> 3 Aralık
            2026&apos;ya kadar uygulanan %29&apos;luk genel tecil faizinin
            yanına, daha düşük oranlı ve sınırlı kapsamlı bu yeni özel tecil
            imkânı eklendi.
          </li>
          <li>
            ✔ <strong>Vergi borçları:</strong> 30 Kasım 2026 ve öncesine ait,
            vergi dairesince takip edilen ve henüz ödenmemiş borçlar
            kapsamda. Başvuru son tarihi <strong>5 Şubat 2027</strong>.
          </li>
          <li>
            ✔ <strong>SGK prim borçları:</strong> 2026 Kasım ayı ve öncesine
            ait sigorta ve işsizlik sigortası prim borçları kapsamda. Başvuru
            son tarihi <strong>31 Ocak 2027</strong> (tatile denk geldiği için
            fiilen 1 Şubat 2027).
          </li>
          <li>
            ✔ Taksit sayısı tek bir sabit rakam değil; işletmenin{" "}
            <strong>likidite oranına</strong> göre 48, 60 veya 72 ay arasında
            değişiyor. KDV ve bağlı alacaklarda ayrı bir 36 taksit kuralı var.
          </li>
          <li>
            ✔ Vergi ve SGK borcu olan bir işletme <strong>iki ayrı
            başvuru</strong> yapmak zorunda; biri vergi dairesine, diğeri
            SGK&apos;ya. Tek başvuru her iki borcu da kapsamıyor.
          </li>
          <li>
            ✔ Önceki dönemde (Seri:B Sıra No:20 veya SGK&apos;nın 2026/15
            sayılı genelgesi) tecil yaptırmış, taksitlerini düzenli ödeyen
            borçluların <strong>kalan taksitlerine de ayrı başvuru
            olmaksızın</strong> 3 Aralık 2026&apos;dan itibaren %18 oranı
            uygulanıyor.
          </li>
          <li>
            ✔ Özel tüketim vergisi, banka ve sigorta muameleleri vergisi
            (BSMV) ve 2026 yılı geçici vergisi bu düzenlemenin <strong>kapsamı
            dışında</strong>.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#ne-degisti" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Ne Değişti? %29&apos;dan %18&apos;e Giden Yol
          </Link>
          <Link href="#vergi-borclari" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Vergi Borçlarında Kapsam (Seri:B No:21)
          </Link>
          <Link href="#sgk-borclari" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. SGK Prim Borçlarında Kapsam (Genelge 2026/24)
          </Link>
          <Link href="#taksit-sayisi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Taksit Sayısı: Likidite Oranı Tablosu
          </Link>
          <Link href="#basvuru-sureci" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Başvuru Süreci: Adım Adım
          </Link>
          <Link href="#devam-eden-teciller" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Mevcut Tecilim Varsa Ne Olur?
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. NE DEĞİŞTİ */}
      <section id="ne-degisti" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Ne Değişti? %29&apos;dan %18&apos;e Giden Yol
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun&apos;un
          48. maddesi, ödeme güçlüğü içindeki borçluların vadesi geçmiş
          borçlarını belirli bir faizle taksitlendirmesine (tecil) imkân
          tanır. Bu genel tecil faizi, 27 Kasım 2026&apos;dan itibaren
          Tahsilat Genel Tebliği (Seri:C Sıra No:10) ile yıllık %29 olarak
          uygulanıyordu. 3 Aralık 2026&apos;da yayımlanan Seri:B Sıra No:21
          sayılı Tebliğ ise bunun yanına, daha dar kapsamlı ama daha düşük
          oranlı (%18) ve daha uzun vadeli (72 aya kadar) ayrı bir imkân
          ekledi. Aynı gün SGK, prim borçları için aynı oranı ve benzer bir
          yapıyı 2026/24 sayılı Genelge ile duyurdu.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Bu, art arda ikinci özel tecil düzenlemesi. Daha önce Seri:B Sıra
          No:20 ile 5 Haziran 2026&apos;ya kadar vadesi gelen borçlar için
          benzer bir imkân tanınmış, başvurular 31 Ağustos 2026&apos;da
          kapanmıştı. Yeni Tebliğ hem kapsam tarihini ileri taşıyor hem de
          faiz oranını düşürüyor.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Konu</th>
                <th className="p-5">Önceki (Seri:B No:20)</th>
                <th className="p-5">Yeni (Seri:B No:21)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kapsamdaki borcun vadesi</td>
                <td className="p-5">5 Haziran 2026 ve öncesi</td>
                <td className="p-5">30 Kasım 2026 ve öncesi</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Son başvuru tarihi</td>
                <td className="p-5">31 Ağustos 2026</td>
                <td className="p-5">5 Şubat 2027</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Tecil faizi</td>
                <td className="p-5">%29</td>
                <td className="p-5">%18</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Likidite oranı ≥ 0,50</td>
                <td className="p-5">36 taksit</td>
                <td className="p-5">48 taksit</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Likidite oranı 0,30-0,50</td>
                <td className="p-5">48 taksit</td>
                <td className="p-5">60 taksit</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Likidite oranı ≤ 0,30</td>
                <td className="p-5">72 taksit</td>
                <td className="p-5">72 taksit (değişmedi)</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">KDV ve bağlı alacaklar</td>
                <td className="p-5">12 taksit</td>
                <td className="p-5">36 taksit</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. VERGİ BORÇLARI */}
      <section id="vergi-borclari" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Vergi Borçlarında Kapsam (Seri:B No:21)
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Tebliğ, Hazine ve Maliye Bakanlığı&apos;na bağlı vergi
          dairelerince takip edilen ve <strong>30 Kasım 2026 tarihine kadar
          (bu tarih dahil) vadesi gelmiş, Tebliğ&apos;in yayımına kadar
          ödenmemiş</strong> tüm amme alacaklarını kapsıyor. Gelir ve kurumlar
          vergisi, KDV, damga vergisi gibi kalemler bu tanıma giriyor.
        </p>
        <p className="mb-8 leading-8 text-gray-700">Kapsam dışında kalanlar açıkça sayılmış:</p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>Özel tüketim vergisi (ÖTV)</li>
          <li>Banka ve sigorta muameleleri vergisi (BSMV)</li>
          <li>
            2026 gelir veya kurumlar vergisine mahsup edilecek geçici vergi ve
            buna bağlı ceza, gecikme faizi ve zamlar
          </li>
          <li>Bu kalemlere bağlı damga vergileri</li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Başvuru, borçlunun kendisi dışında da yapılabiliyor: mirasçılar,
          kefiller, şirket ortakları ve kanuni temsilciler, sorumlu oldukları
          tutar için ayrı bir yazılı başvuruyla bu imkândan yararlanabiliyor.
          Adi ve kollektif şirket ortakları da şirketin vergi borcu için
          başvurabiliyor. Motorlu taşıtlar vergisi mükelleflerinin ise her
          taşıt için ayrı başvuru yapması gerekiyor.
        </p>
      </section>

      {/* 3. SGK BORÇLARI */}
      <section id="sgk-borclari" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. SGK Prim Borçlarında Kapsam (Genelge 2026/24)
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          SGK tarafı, vergi tarafından tamamen ayrı bir hukuki dayanakla
          (5510 sayılı Kanun ve ilgili SGK mevzuatı) işliyor, ama faiz oranı
          ve genel mantık aynı: <strong>2026 yılı Kasım ayı ve öncesine ait
          sigorta primi ve işsizlik sigortası prim borçları</strong> ile 31
          Ocak 2027&apos;ye kadar tebliğ edilip kesinleşmiş idari para
          cezaları ve bunlara bağlı gecikme cezası/zamları kapsama giriyor.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            4/1-a (işveren olarak bildirilen) ve 4/1-b (bağımsız çalışan
            sigortalı) kapsamındaki borçlar ayrı ayrı değerlendiriliyor; aynı
            kişi hem işveren hem sigortalıysa her sıfat için ayrı başvuru
            gerekiyor.
          </li>
          <li>
            Aralık 2026 ve sonrasına ait vadeli prim borçları bu tecil
            planına dahil edilmiyor.
          </li>
          <li>
            Belirlenen ilk taksit (peşinat) tutarının tamamı en geç 31 Ocak
            2027&apos;ye (resmî tatile denk geldiği için fiilen 1 Şubat
            2027&apos;ye) kadar ödenmek zorunda; tecil, bu ödemenin
            tamamlandığı tarihte fiilen başlıyor.
          </li>
          <li>
            48 aydan uzun taksit talep edenlerin Çok Zor Durum Raporu veya
            Mali Durum Bildirim Formu sunması gerekiyor.
          </li>
        </ul>
        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın: Tek Başvuru Her İki Borcu Kapsamıyor
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            Bu düzenlemenin en sık yanlış anlaşılan noktası, &quot;vergi
            borcumu tecil ettirdim, SGK borcum da otomatik düşer&quot;
            beklentisi. Gerçekte iki tamamen ayrı hukuki metin, iki ayrı kurum
            ve iki ayrı başvuru söz konusu:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-600">
            <li>
              <strong>Vergi borcu</strong> için başvuru ilgili vergi dairesine
              veya gib.gov.tr, dijital.gib.gov.tr, turkiye.gov.tr üzerinden
              yapılır; dayanak Tahsilat Genel Tebliği (Seri:B No:21).
            </li>
            <li>
              <strong>SGK prim borcu</strong> için başvuru borcun takip
              edildiği sosyal güvenlik merkezine yapılır; dayanak SGK
              Genelgesi 2026/24.
            </li>
          </ul>
          <p className="mt-4 leading-8 text-gray-700">
            Ayrıca bu özel %18&apos;lik imkânı, 6183 sayılı Kanun&apos;un
            48. maddesine dayanan ve süresiz devam eden, ama şu anda %29
            oranıyla işleyen &quot;genel tecil&quot; müessesesiyle de
            karıştırmamak gerekir. Genel tecilin bir son başvuru tarihi yok,
            ama faizi daha yüksek; bu yazıdaki özel imkânın ise faizi daha
            düşük ama kapsamı ve başvuru süresi sınırlı.
          </p>
        </div>
      </section>

      {/* 4. TAKSİT SAYISI */}
      <section id="taksit-sayisi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Taksit Sayısı: Likidite Oranı Tablosu
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Hem vergi hem SGK tarafında taksit sayısı, borçlunun bilançosundan
          hesaplanan <strong>likidite oranına</strong> (dönen varlıklar
          toplamının kısa vadeli yabancı kaynak toplamına bölünmesiyle elde
          edilen oran) göre belirleniyor. Bilanço esasına göre defter
          tutmayan veya likidite oranı hesaplanamayan borçlular için ayrı bir
          sabit taksit sayısı uygulanıyor:
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">48</div>
            <h3 className="text-lg font-bold">Likidite oranı 0,50 ve üzeri</h3>
            <p className="mt-2 text-sm text-gray-600">Güçlü bilançolu işletmeler için en kısa vade</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">60</div>
            <h3 className="text-lg font-bold">Likidite oranı 0,30-0,50</h3>
            <p className="mt-2 text-sm text-gray-600">Vergi borçlarında orta grup; SGK&apos;da bu aralık için ayrı kademe yok</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">72</div>
            <h3 className="text-lg font-bold">Likidite oranı 0,30 veya altı</h3>
            <p className="mt-2 text-sm text-gray-600">En uzun vade; çok zor durum raporu gerekebilir</p>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          SGK tarafında kademe sayısı daha sade: likidite oranı 0,50&apos;nin
          üzerindeyse azami 48 ay, 0,50 ve altındaysa azami 72 ay uygulanıyor;
          vergi tarafındaki gibi ayrı bir &quot;orta&quot; kademe yok. Bilanço
          esasına göre defter tutmayan veya başka nedenle likidite oranı
          hesaplanamayan vergi borçluları için sabit 60 taksit, KDV ve bağlı
          alacaklar için ise ayrı bir 36 taksit kuralı geçerli. Borçlu
          dilerse, hesaplanan azami sayıdan daha az taksit de talep edebilir;
          eşit taksitler zorunlu, kademeli (artan/azalan) taksitlendirme bu
          düzenlemede yok.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Başvurularda en sık gözden kaçan nokta, &quot;72 ay&quot;
            rakamının herkes için otomatik uygulanacağı varsayımı. Gerçekte
            taksit sayısı, likidite oranınızla ters orantılı: bilançosu güçlü
            bir işletme daha kısa (ve dolayısıyla daha az toplam faiz
            ödenen) bir vadeye mahkum olurken, likiditesi zayıf bir işletme
            daha uzun vadeye hak kazanıyor. Bu nedenle başvurudan önce kendi
            likidite oranınızı gerçek bilanço verinizle hesaplamak, hem
            hangi taksit sayısının uygulanacağını hem de toplam faiz
            yükünüzü önceden görmenizi sağlar. Likidite oranı ile vergi ve
            SGK başvurularının birbirinden bağımsız iki ayrı hesaplama ve
            başvuru süreci olduğunu da unutmamak gerekir.
          </p>
        </div>
      </section>

      {/* 5. BAŞVURU SÜRECİ */}
      <section id="basvuru-sureci" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Başvuru Süreci: Adım Adım
        </h2>
        <div className="grid gap-5 md:grid-cols-5">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Borcu Vergi Dairesi ve SGK Bazında Ayırın</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">Likidite Oranınızı Hesaplayın</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">Gerekli Formları Hazırlayın (Tecil Talep Formu ve Ekleri)</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">Vergi Dairesine ve/veya SGK Ünitesine Ayrı Ayrı Başvurun</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">5</div>
            <h3 className="text-lg font-bold">İlk Taksidi Süresinde Ödeyip Tecili Fiilen Başlatın</h3>
          </div>
        </div>
        <p className="mt-10 leading-8 text-gray-700">
          Vergi borçları için başvuru elektronik olarak gib.gov.tr,
          dijital.gib.gov.tr veya turkiye.gov.tr üzerinden yapılabildiği gibi,
          ilgili vergi dairesine doğrudan, posta yoluyla veya başka bir vergi
          dairesi aracılığıyla yazılı olarak da yapılabiliyor. Birden fazla
          vergi dairesine borcu olanlar her birine ayrı başvurmak zorunda ve
          bir vergi dairesindeki borcun tamamı için tecil talep edilmesi
          gerekiyor; borcun bir kısmını kapsam dışı bırakmak mümkün değil.
          SGK tarafında başvuru, borcun takip edildiği sosyal güvenlik
          merkezine Tecil Talep Formu (Ek-1) ile yapılıyor; 48 aydan uzun
          taksit talep edilmesi halinde Çok Zor Durum Raporu (Ek-1/a) veya
          Mali Durum Bildirim Formu (Ek-1/b) da ekleniyor.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Hangi borcunuzun hangi düzenlemeye gireceğini, likidite oranınızı
            ve size özel taksit/faiz tablosunu birlikte çıkarabiliriz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçerek başvuru öncesi tüm hesaplamayı
              birlikte yapalım.
            </Link>
          </p>
        </div>
      </section>

      {/* 6. DEVAM EDEN TECİLLER */}
      <section id="devam-eden-teciller" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Mevcut Tecilim Varsa Ne Olur?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Hem vergi hem SGK tarafında, 3 Aralık 2026 öncesinde başlatılmış ve
          şartlarına uygun şekilde ödenmeye devam eden tecillerin kalan
          taksitlerine, ayrıca bir başvuru yapılmasına gerek kalmadan
          3 Aralık 2026&apos;dan itibaren %18 oranı uygulanıyor. 3 Aralık
          2026&apos;dan önceki döneme ait faiz ise eski (dönemin geçerli)
          oranıyla hesaplanmaya devam ediyor; yani geriye dönük bir faiz
          iadesi veya mahsup söz konusu değil.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Daha uzun bir taksit süresinden (yeni kademelerden) yararlanmak
          isteyenler için ise ayrı bir başvuru gerekiyor: vergi tarafında
          5 Şubat 2027&apos;ye kadar, SGK tarafında ise mevcut planına
          belirli koşullarla ek taksit ekleme imkânı tanınıyor. Her iki
          durumda da toplam tecil süresi, kanunun öngördüğü azami süreyi
          aşamıyor.
        </p>
      </section>

      {/* 7. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Vergi ve SGK borcu için ayrı ayrı başvuru yapılması gerektiğini
            unutmayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ İlk taksit (peşinat) süresinde ödenmezse tecil fiilen
            başlamıyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ ÖTV, BSMV ve 2026 geçici vergisi bu düzenlemenin kapsamı
            dışında
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Likidite oranınızı gerçek bilanço verinizle önceden hesaplayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Bir takvim yılında en fazla iki taksitte gecikme toleransı var;
            bunu rutin ödeme planı sanmayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ 10 milyon TL&apos;yi aşan vergi borcu tecillerinde aşan kısmın
            yarısı kadar teminat isteniyor
          </div>
        </div>
      </section>

      {/* 8. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261203.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 3 Aralık 2026 tarihli ve 33449 sayılı nüsha
              (Tahsilat Genel Tebliği Seri:B Sıra No:21&apos;in yayımlandığı sayı)
            </a>
          </li>
          <li>
            <a
              href="https://www.gib.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Gelir İdaresi Başkanlığı Resmî Web Sitesi
            </a>
          </li>
          <li>
            <a
              href="https://www.turmob.org.tr/arsiv/mbs/resmigazete/-2026-24.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              SGK Genelgesi 2026/24 (TÜRMOB arşiv nüshası)
            </a>
          </li>
          <li>
            <a
              href="https://www.sgk.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              SGK Resmî Web Sitesi
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Vergi ve SGK Borcunuz İçin Doğru Planı Birlikte Kuralım
          </h3>
          <p className="leading-8 text-gray-700">
            Hangi borcunuzun hangi tebliğ veya genelge kapsamına girdiğini,
            likidite oranınızı ve size uygulanacak taksit/faiz tablosunu
            başvuru öncesinde netleştirebiliriz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Kurumsal vergi danışmanlığı ihtiyaçlarınız için{" "}
            <Link href="/blog/ulusal-uluslararasi-vergi-danismanligi-kobiler-icin-onemi" className="text-orange-600 underline">
              vergi danışmanlığı hizmetimizi de inceleyebilirsiniz
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 9. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Tecil faizi neden %18&apos;e düştü ve ne zaman yürürlüğe girdi?
            </h3>
            <p className="leading-8 text-gray-700">
              3 Aralık 2026 tarihli ve 33449 sayılı Resmî Gazete&apos;de
              yayımlanan Tahsilat Genel Tebliği (Seri:B Sıra No:21) ile vergi
              borçları, aynı gün yayımlanan SGK Genelgesi 2026/24 ile de prim
              borçları için tecil faizi yıllık %29&apos;dan %18&apos;e
              indirildi. Düzenleme yayım tarihinden itibaren geçerli.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Vergi borcumu kaç taksitte ödeyebilirim?
            </h3>
            <p className="leading-8 text-gray-700">
              Likidite oranınıza göre değişiyor: 0,50 ve üzeri ise 48 taksit,
              0,30-0,50 arası ise 60 taksit, 0,30 ve altı ise 72 taksit
              uygulanıyor. KDV ve bağlı alacaklar ayrı değerlendirilip 36
              taksite bağlanıyor; bilanço esasına göre defter tutmayan
              borçlulara ise sabit 60 taksit uygulanıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              SGK prim borcumu bu yeni oranla taksitlendirebilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet, ancak vergi borcundan tamamen ayrı bir başvuruyla. SGK
              Genelgesi 2026/24 kapsamında, 2026 Kasım ayı ve öncesine ait
              prim borçları için ilgili sosyal güvenlik merkezine 31 Ocak
              2027&apos;ye (fiilen 1 Şubat 2027&apos;ye) kadar başvurmanız
              gerekiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Mevcut (eski) tecilimin faizi otomatik olarak %18&apos;e düşer mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Şartlarına uygun şekilde ödenmeye devam eden mevcut tecillerde,
              3 Aralık 2026&apos;dan sonraki dönem için ayrı bir başvuruya
              gerek kalmadan %18 oranı uygulanıyor. Bu tarihten önceki döneme
              ait faiz ise eski oranıyla hesaplanmış sayılıyor ve geriye
              dönük iade yapılmıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Hangi borçlar bu düzenlemenin kapsamı dışında?
            </h3>
            <p className="leading-8 text-gray-700">
              Vergi tarafında özel tüketim vergisi, banka ve sigorta
              muameleleri vergisi ile 2026 yılı gelir/kurumlar vergisine
              mahsup edilecek geçici vergi kapsam dışı. SGK tarafında ise
              Aralık 2026 ve sonrasına ait vadeli prim borçları ile özel
              kanunla yapılandırılmış ve ihlal edilmemiş borçlar bu plana
              dahil edilmiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Başvuru için son tarihi kaçırırsam ne olur?
            </h3>
            <p className="leading-8 text-gray-700">
              Vergi borçları için 5 Şubat 2027, SGK prim borçları için 31
              Ocak 2027 (fiilen 1 Şubat 2027) son başvuru tarihidir. Bu
              tarihlerden sonra yapılan başvurular bu özel %18&apos;lik
              imkândan yararlanamaz; borçlu yalnızca 6183 sayılı Kanun&apos;un
              genel tecil hükümleri (şu an için %29 faizli) çerçevesinde
              başvurabilir.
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
          3 Aralık 2026&apos;da yürürlüğe giren bu çifte düzenleme, vadesi
          geçmiş vergi ve SGK borcu olan şirketler için gerçek bir fırsat
          penceresi açıyor: hem faiz oranı düşüyor hem de bazı borç
          gruplarında taksit sayısı artıyor. Ancak fırsat otomatik gelmiyor;
          her borç türü için ayrı başvuru, doğru likidite oranı hesabı ve
          belirlenen son tarihlere uyum gerekiyor. Vergi borcunuzu 5 Şubat
          2027&apos;ye, SGK prim borcunuzu ise 31 Ocak 2027&apos;ye kadar
          değerlendirmeniz, hem nakit akışınızı rahatlatabilir hem de yıllık
          %29&apos;luk genel tecil faizine kıyasla ciddi bir fark yaratabilir.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/vergi-borcu-aciklama-listesi-2026-kimler-kapsamda"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Vergi Borcu İlan Listesi: Şirketiniz Kapsamda mı?</h3>
          </Link>
          <Link
            href="/blog/tam-tasdik-nedir-kimler-yaptirmali-avantajlari-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YMM • TAM TASDİK • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Tam Tasdik Nedir? Kimler Yaptırmalı</h3>
          </Link>
          <Link
            href="/blog/ulusal-uluslararasi-vergi-danismanligi-kobiler-icin-onemi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOBİ&apos;ler İçin Vergi Danışmanlığının Önemi</h3>
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Tecil faizi neden %18'e düştü ve ne zaman yürürlüğe girdi?","acceptedAnswer":{"@type":"Answer","text":"3 Aralık 2026 tarihli ve 33449 sayılı Resmî Gazete'de yayımlanan Tahsilat Genel Tebliği (Seri:B Sıra No:21) ile vergi borçları, aynı gün yayımlanan SGK Genelgesi 2026/24 ile de prim borçları için tecil faizi yıllık %29'dan %18'e indirildi. Düzenleme yayım tarihinden itibaren geçerli."}},{"@type":"Question","name":"Vergi borcumu kaç taksitte ödeyebilirim?","acceptedAnswer":{"@type":"Answer","text":"Likidite oranınıza göre değişiyor: 0,50 ve üzeri ise 48 taksit, 0,30-0,50 arası ise 60 taksit, 0,30 ve altı ise 72 taksit uygulanıyor. KDV ve bağlı alacaklar ayrı değerlendirilip 36 taksite bağlanıyor; bilanço esasına göre defter tutmayan borçlulara ise sabit 60 taksit uygulanıyor."}},{"@type":"Question","name":"SGK prim borcumu bu yeni oranla taksitlendirebilir miyim?","acceptedAnswer":{"@type":"Answer","text":"Evet, ancak vergi borcundan tamamen ayrı bir başvuruyla. SGK Genelgesi 2026/24 kapsamında, 2026 Kasım ayı ve öncesine ait prim borçları için ilgili sosyal güvenlik merkezine 31 Ocak 2027'ye (fiilen 1 Şubat 2027'ye) kadar başvurmanız gerekiyor."}},{"@type":"Question","name":"Mevcut (eski) tecilimin faizi otomatik olarak %18'e düşer mi?","acceptedAnswer":{"@type":"Answer","text":"Şartlarına uygun şekilde ödenmeye devam eden mevcut tecillerde, 3 Aralık 2026'dan sonraki dönem için ayrı bir başvuruya gerek kalmadan %18 oranı uygulanıyor. Bu tarihten önceki döneme ait faiz ise eski oranıyla hesaplanmış sayılıyor ve geriye dönük iade yapılmıyor."}},{"@type":"Question","name":"Hangi borçlar bu düzenlemenin kapsamı dışında?","acceptedAnswer":{"@type":"Answer","text":"Vergi tarafında özel tüketim vergisi, banka ve sigorta muameleleri vergisi ile 2026 yılı gelir/kurumlar vergisine mahsup edilecek geçici vergi kapsam dışı. SGK tarafında ise Aralık 2026 ve sonrasına ait vadeli prim borçları ile özel kanunla yapılandırılmış ve ihlal edilmemiş borçlar bu plana dahil edilmiyor."}},{"@type":"Question","name":"Başvuru için son tarihi kaçırırsam ne olur?","acceptedAnswer":{"@type":"Answer","text":"Vergi borçları için 5 Şubat 2027, SGK prim borçları için 31 Ocak 2027 (fiilen 1 Şubat 2027) son başvuru tarihidir. Bu tarihlerden sonra yapılan başvurular bu özel %18'lik imkândan yararlanamaz; borçlu yalnızca 6183 sayılı Kanun'un genel tecil hükümleri (şu an için %29 faizli) çerçevesinde başvurabilir."}}]}) }}
      />
    </BlogLayout>
  );
}
