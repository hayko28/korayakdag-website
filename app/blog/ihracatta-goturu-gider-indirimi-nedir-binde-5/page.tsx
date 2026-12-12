import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "İhracatta Götürü Gider İndirimi Nedir? Binde 5 Kuralı ve Hesaplama | Koray Akdağ",
  description:
    "GVK 40/1 kapsamında ihracat yapan ve yurt dışında inşaat, onarma, montaj, teknik hizmet veya taşımacılık faaliyetinde bulunan gelir ve kurumlar vergisi mükellefleri, belgelendiremedikleri döviz giderlerini hasılatın binde 5'ine kadar götürü olarak gider yazabilir. Kapsam, hesaplama ve muhasebe kaydıyla güncel rehber.",
  keywords: [
    "ihracatta götürü gider indirimi",
    "götürü gider binde 5",
    "GVK 40/1 götürü gider",
    "194 seri no'lu gelir vergisi genel tebliği",
    "ihracatta belgesiz gider",
    "götürü gider nasıl hesaplanır",
    "ihraç kayıtlı teslim götürü gider",
    "ihracat vergi avantajı",
  ],
  alternates: {
    canonical: "/blog/ihracatta-goturu-gider-indirimi-nedir-binde-5",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="İhracatta Götürü Gider İndirimi Nedir? Belgesiz Giderlerinizi Hasılatın Binde 5'ine Kadar Nasıl Yazarsınız?"
      description="İhracat yaparken yurt dışında oluşan ama fatura veya makbuzla belgelendiremediğiniz küçük giderler (temsil, ağırlama, kurye, saha masrafı gibi) var mı? Gelir Vergisi Kanunu'nun 40/1 maddesi, bu giderleri hasılatınızın binde 5'ine kadar belgesiz olarak gider yazmanıza izin veriyor. Yasal dayanağı, kapsamı, hesaplama yöntemi ve dikkat edilmesi gereken noktalarla güncel rehber."
      category="VERGİ DANIŞMANLIĞI • İHRACATTA GÖTÜRÜ GİDER İNDİRİMİ • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="ihracatta-goturu-gider-indirimi-nedir-binde-5"
      coverImage="https://images.unsplash.com/photo-1494412552100-42e4e7a74ec6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Götürü Gider İndiriminden Doğru Şekilde Yararlanmak İçin Birlikte Çalışalım"
      ctaText="Götürü gider hesaplamasından yıl sonu beyanname hazırlığına, belgesiz giderlerin muhasebe kaydından vergi incelemesi riskinin azaltılmasına kadar ihracat vergi danışmanlığınızı bizzat yürütüyoruz. Şirketinizin bu haktan ne kadar ve nasıl yararlanabileceğini birlikte değerlendirelim."
    >
      <p className="mb-6 text-lg leading-9 text-gray-700">
        İhracat yapan şirketlerin muhasebecileri yıl sonuna doğru hep aynı
        soruyla karşılaşır: yurt dışındaki müşteriyi ağırlama, numune
        kargolama, saha personelinin küçük masrafları veya yurt dışı
        fuarlarda ortaya çıkan ama fatura alınamayan harcamalar nasıl
        belgelendirilecek? Çoğu zaman bu giderler gerçekten yapılmıştır ama
        elde fatura, fiş veya makbuz yoktur. Gelir Vergisi Kanunu, tam da bu
        soruna karşılık, ihracatçılara özel bir imkân tanır: belgelendirilemeyen
        giderleri, kanunun belirlediği bir üst sınır dahilinde &quot;götürü
        gider&quot; olarak vergi matrahından düşme hakkı. Bu yazıda bu hakkın
        yasal dayanağını, kapsamını, hesaplanma yöntemini ve uygulamada
        gözden kaçan noktaları ayrıntılı olarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="mb-16 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
        <h2 className="mb-4 text-2xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-3 text-lg text-gray-700">
          <li>
            ✔ 193 sayılı Gelir Vergisi Kanunu&apos;nun 40. maddesinin 1
            numaralı bendi, ihracat ile yurt dışında inşaat, onarma, montaj,
            teknik hizmet ve taşımacılık faaliyetinde bulunan mükelleflere
            belgesiz giderlerini götürü olarak gider yazma hakkı tanır.
          </li>
          <li>
            ✔ Üst sınır, bu faaliyetlerden elde edilen döviz hasılatının
            binde 5&apos;idir (%0,5); bu oranı aşan kısım indirilemez.
          </li>
          <li>
            ✔ Hem gelir vergisi hem kurumlar vergisi mükellefleri, tam
            mükellef olduğu gibi dar mükellefler de bu haktan yararlanabilir.
          </li>
          <li>
            ✔ Dövizin Türkiye&apos;ye getirilmiş olması şart değildir; hasılat
            kayda alındığı tarihteki TCMB döviz alış kuru üzerinden TL&apos;ye
            çevrilir.
          </li>
          <li>
            ✔ İhraç kayıtlı mal teslim eden imalatçı bu haktan yararlanamaz;
            yalnızca malı fiilen yurt dışına gönderen ihracatçı yararlanır.
          </li>
          <li>
            ✔ Uygulama ihtiyaridir: mükellef dilerse kullanır, dilerse
            kullanmaz; kullanılan tutar diğer belgeli giderlerin indirimine
            engel değildir.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mb-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Götürü Gider İndirimi Nedir, Yasal Dayanağı Ne?
          </Link>
          <Link href="#kimler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Kimler Yararlanabilir?
          </Link>
          <Link href="#kapsam" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Hangi Hasılat Kapsama Girer, Hangisi Girmez?
          </Link>
          <Link href="#hesaplama" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Binde 5 Nasıl Hesaplanır?
          </Link>
          <Link href="#kayit" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Muhasebe Kaydı Nasıl Yapılır?
          </Link>
          <Link href="#iliski" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Diğer Giderlerle İlişkisi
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

      {/* 1. NEDİR */}
      <section id="nedir" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Götürü Gider İndirimi Nedir, Yasal Dayanağı Ne?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Vergi hukukunun genel kuralı, bir giderin vergi matrahından
          indirilebilmesi için fatura, fiş veya makbuz gibi bir belgeyle
          tevsik edilmesidir. Ancak kanun koyucu, ihracat ve yurt dışı
          faaliyetlerin doğası gereği bazı küçük harcamaların (yurt dışında
          müşteri ağırlama, saha personelinin günlük masrafları, numune ve
          kargo işlemlerindeki küçük ödemeler gibi) her zaman belgelendirilemeyeceğini
          kabul ederek bir istisna getirmiştir.
        </p>
        <div className="my-8 rounded-2xl border border-blue-200 bg-blue-50 p-8">
          <p className="text-lg italic leading-8 text-gray-800">
            &quot;...İhracat, yurt dışında inşaat, onarma, montaj ve
            taşımacılık faaliyetlerinde bulunan mükellefler, bu bentte
            yazılı giderlere ilaveten bu faaliyetlerden döviz olarak elde
            ettikleri hasılatın binde beşini aşmamak şartıyla yurt
            dışındaki bu işlerle ilgili giderlerine karşılık olmak üzere
            götürü olarak hesapladıkları giderleri de indirebilirler.&quot;
          </p>
          <p className="mt-4 text-sm text-gray-600">
            193 sayılı Gelir Vergisi Kanunu, Madde 40/1 (4108 sayılı Kanun
            ile eklenen hüküm)
          </p>
        </div>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Uygulamanın usul ve esasları, Gelir İdaresi tarafından zaman
          içinde yayımlanan <strong>194, 197 ve 233 Seri No&apos;lu Gelir
          Vergisi Genel Tebliğleri</strong>&apos;nde açıklanmıştır. Kurumlar
          vergisi mükellefleri açısından da aynı hak geçerlidir; çünkü
          Kurumlar Vergisi Kanunu, safi kurum kazancının tespitinde Gelir
          Vergisi Kanunu&apos;nun ticari kazanca ilişkin hükümlerinin
          uygulanacağını hükme bağlar. Bu nedenle götürü gider indirimi,
          hem şahıs işletmelerinin hem de anonim veya limited şirketlerin
          kullanabileceği bir haktır.
        </p>
        <p className="leading-8 text-gray-700">
          Pratikte bu hükmün anlamı şudur: ihracat yaptığınız yıl içinde,
          toplam döviz hasılatınızın binde 5&apos;ine kadar bir tutarı,
          tek bir belge göstermeden, &quot;yurt dışı faaliyetle ilgili
          belgesiz gider&quot; olarak kurum kazancınızdan veya ticari
          kazancınızdan düşebilirsiniz.
        </p>
      </section>

      {/* 2. KİMLER */}
      <section id="kimler" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Kimler Yararlanabilir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kanun metni dört ayrı faaliyet türünü sayar ve bu faaliyetlerden
          en az birini yürüten, gerçek usulde vergilendirilen her mükellef
          haktan yararlanabilir:
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="mb-3 text-3xl">📦</div>
            <h3 className="mb-2 text-lg font-bold text-[#071A2F]">İhracat</h3>
            <p className="leading-7 text-gray-700">
              Mal veya hizmet ihracatı yapan, fiilen yurt dışına satış
              gerçekleştiren tüm ihracatçılar.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="mb-3 text-3xl">🏗️</div>
            <h3 className="mb-2 text-lg font-bold text-[#071A2F]">Yurt Dışı İnşaat, Onarma ve Montaj</h3>
            <p className="leading-7 text-gray-700">
              Yurt dışında yıllara sari veya tek seferlik inşaat, onarım,
              montaj işleri üstlenen müteahhit firmalar.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="mb-3 text-3xl">🛠️</div>
            <h3 className="mb-2 text-lg font-bold text-[#071A2F]">Teknik Hizmetler</h3>
            <p className="leading-7 text-gray-700">
              Yurt dışında mühendislik, danışmanlık ve benzeri teknik
              hizmet sağlayan firmalar.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="mb-3 text-3xl">🚢</div>
            <h3 className="mb-2 text-lg font-bold text-[#071A2F]">Taşımacılık</h3>
            <p className="leading-7 text-gray-700">
              Yurt dışı yük ve yolcu taşımacılığından döviz kazancı elde
              eden nakliye firmaları.
            </p>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Mükellefiyet türü açısından bir sınırlama yoktur: gelir vergisi
          mükellefi şahıs işletmeleri, kurumlar vergisi mükellefi şirketler
          ve Türkiye&apos;de dar mükellefiyet esasında vergilendirilenler
          de bu faaliyetleri yürüttükleri ölçüde haktan yararlanabilir.
        </p>
      </section>

      {/* 3. KAPSAM */}
      <section id="kapsam" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Hangi Hasılat Kapsama Girer, Hangisi Girmez?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Götürü gider hesabının tabanı, yukarıdaki faaliyetlerden elde
          edilen <strong>döviz hasılatıdır</strong>. Tebliğler kapsama
          giren ve girmeyen kalemleri ayrıca netleştirmiştir:
        </p>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-4 text-xl font-bold text-green-700">✅ Kapsama Giren Hasılat</h3>
            <ul className="ml-5 list-disc space-y-3 text-gray-700 marker:text-green-600">
              <li>Döviz karşılığı yapılan her türlü mal ve hizmet ihracatı</li>
              <li>Yurt dışı inşaat, onarma, montaj ve teknik hizmet hasılatı</li>
              <li>Yurt dışı yük ve yolcu taşımacılığı hasılatı</li>
              <li>
                KKTC&apos;ye Türk Lirası karşılığı yapılan ihracat (istisnai
                olarak döviz hasılatı sayılır)
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
            <h3 className="mb-4 text-xl font-bold text-red-700">❌ Kapsam Dışı Hasılat</h3>
            <ul className="ml-5 list-disc space-y-3 text-gray-700 marker:text-red-500">
              <li>Türk Lirası karşılığı yapılan diğer ihracat işlemleri</li>
              <li>Transit ticaretten elde edilen hasılat</li>
              <li>
                Yurt dışındaki alıcılara veya uluslararası ihaleye yönelik
                olsa da malın Türkiye içinde teslim edildiği işlemlerden
                sağlanan hasılat
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            🚫 Karıştırmayın: Fiilen İhracat Yapan ile İhraç Kayıtlı Teslim Eden Aynı Haktan Yararlanamaz
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            194 Seri No&apos;lu Tebliğ&apos;in ilk halinde, ihraç kayıtlı
            mal teslim eden imalatçının da, ihracatçıyla aralarındaki
            katkı payına göre götürü gider hesaplayabileceği yönünde bir
            düzenleme vardı. Danıştay bu bölümü iptal etmiş, idare de 233
            Seri No&apos;lu Tebliğ ile bu hükmü yürürlükten kaldırmıştır.
          </p>
          <p className="leading-8 text-gray-700">
            Bugün geçerli olan kural nettir: Malı yurt dışına fiilen
            gönderen ve gümrük beyannamesinde ihracatçı olarak görünen
            taraf bu haktan yararlanır. İhraç kaydıyla mal teslim eden ama
            ihracatı kendisi gerçekleştirmeyen imalatçı firma, kendi
            payına düşen bir götürü gider hesaplayamaz. Bu ayrımı
            karıştırmak, vergi incelemesinde doğrudan eleştiri konusu
            olabilir.
          </p>
        </div>
      </section>

      {/* 4. HESAPLAMA */}
      <section id="hesaplama" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Binde 5 Nasıl Hesaplanır?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Hesaplama adımları şu şekildedir:
        </p>
        <div className="grid gap-5 md:grid-cols-4">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">1️⃣</div>
            <h3 className="text-base font-bold">Dönem Döviz Hasılatı Belirlenir</h3>
            <p className="mt-2 text-sm text-gray-600">
              İhracat, yurt dışı inşaat/montaj/teknik hizmet ve taşımacılık
              faaliyetlerinden elde edilen döviz tutarı toplanır
            </p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">2️⃣</div>
            <h3 className="text-base font-bold">TL&apos;ye Çevrilir</h3>
            <p className="mt-2 text-sm text-gray-600">
              Hasılatın kayda alındığı tarihteki TCMB döviz alış kuru
              esas alınır
            </p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">3️⃣</div>
            <h3 className="text-base font-bold">Binde 5 Uygulanır</h3>
            <p className="mt-2 text-sm text-gray-600">
              TL karşılığı hasılatın %0,5&apos;i, indirilebilecek azami
              götürü gider tutarını verir
            </p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">4️⃣</div>
            <h3 className="text-base font-bold">Fiili Tutarla Karşılaştırılır</h3>
            <p className="mt-2 text-sm text-gray-600">
              Gerçekte oluşan belgesiz gider, bu üst sınırı aşamaz
            </p>
          </div>
        </div>

        <h3 className="mb-5 mt-14 text-2xl font-bold text-[#071A2F]">
          4.1. Basitleştirilmiş Örnek Hesaplama
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Aşağıdaki tabloda, anlatımı somutlaştırmak için varsayımsal
          tutarlar kullanılmıştır; gerçek hesaplamada kendi döneminizin
          hasılat ve kur verilerini esas almanız gerekir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kalem</th>
                <th className="p-5">Durum A</th>
                <th className="p-5">Durum B</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Yıllık döviz hasılatının TL karşılığı</td>
                <td className="p-5">40.000.000 TL</td>
                <td className="p-5">40.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Binde 5 tavanı (azami indirilebilir tutar)</td>
                <td className="p-5">200.000 TL</td>
                <td className="p-5">200.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Gerçekte oluşan belgesiz gider</td>
                <td className="p-5">150.000 TL</td>
                <td className="p-5">260.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">İndirilebilecek götürü gider</td>
                <td className="p-5 font-semibold text-green-700">150.000 TL (tamamı)</td>
                <td className="p-5 font-semibold text-green-700">200.000 TL (tavanla sınırlı)</td>
              </tr>
              <tr>
                <td className="p-5 font-semibold">Kanunen kabul edilmeyen gider (KKEG)</td>
                <td className="p-5">0 TL</td>
                <td className="p-5 font-semibold text-red-600">60.000 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Durum A&apos;da fiili belgesiz gider tavanın altında kaldığı
          için tamamı indirilir. Durum B&apos;de ise fiili tutar tavanı
          aştığından yalnızca binde 5&apos;lik tavan kadarı (200.000 TL)
          indirilebilir; aşan 60.000 TL&apos;lik kısım kanunen kabul
          edilmeyen gider olarak matraha eklenir.
        </p>
        <div className="mt-8 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-8">
          <p className="leading-8 text-gray-700">
            <strong>Teslim şekline dikkat:</strong> İhracat CFR veya CIF
            teslim şartıyla yapılmış ve taşıma başka bir firmaya
            yaptırılmışsa, hesaplamada hasılatın tamamı değil, gümrük
            çıkış beyannamesinde yer alan <strong>FOB bedel</strong> esas
            alınır; navlun ve sigorta bedeli taban dışında kalır. Bu
            nüans, özellikle deniz yoluyla yoğun ihracat yapan şirketlerde
            gözden kaçan ve hesaplamayı yanlış büyüten bir noktadır.
          </p>
        </div>
      </section>

      {/* 5. MUHASEBE KAYDI */}
      <section id="kayit" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Muhasebe Kaydı Nasıl Yapılır?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Tekdüzen Hesap Planı&apos;nda belgesiz yurt dışı giderleri
          izlemek için genellikle <strong>760 Pazarlama Satış ve Dağıtım
          Giderleri</strong> hesabı altında ayrı bir alt hesap açılır.
          Dönem sonunda bu tutar diğer gider hesapları gibi <strong>690
          Dönem Kârı veya Zararı</strong> hesabına aktarılır. Hesaplanan
          götürü gider tutarını aşan fiili harcama varsa, aşan kısım
          ayrıca kanunen kabul edilmeyen gider (KKEG) olarak izlenir ve
          beyannamede matraha ilave edilir.
        </p>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Uygulamada en sık gözden kaçan nokta, götürü giderin
            belgesiz hesaplanabilmesinin, hiçbir dayanak olmadan
            uygulanabileceği anlamına gelmediğidir. Vergi incelemesinde
            idarenin talep ettiği husus genellikle, bu tutarın hangi
            faaliyetle ilişkilendirildiğini gösteren bir iç gerekçe ve
            tutarın yönetim organı kararına (yönetim kurulu veya müdürler
            kurulu kararı) dayandırılmasıdır. Hesaplanan tutarı yıl
            içinde tek seferde veya aylık olarak uygulamak mükellefin
            tercihine bağlıdır; ancak hangi yöntemin seçildiğinin tutarlı
            şekilde uygulanması ve ilgili dönem hasılatıyla ilişkisinin
            net olması, ileride çıkabilecek bir incelemede ispat yükünü
            büyük ölçüde kolaylaştırır.
          </p>
        </div>
      </section>

      {/* 6. DİĞER GİDERLERLE İLİŞKİSİ */}
      <section id="iliski" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Diğer Giderlerle İlişkisi
        </h2>
        <p className="leading-8 text-gray-700">
          Götürü gider indirimi, mükellefin belgeli olarak kayıtlarına
          aldığı diğer giderlerin (fatura karşılığı seyahat, konaklama,
          fuar katılım, kargo ve benzeri) indirilmesine engel değildir.
          Kanun bu hakkı &quot;bu bentte yazılı giderlere ilaveten&quot;
          ifadesiyle tanımlar; yani götürü gider, belgeli giderlerin
          üzerine eklenen ayrı ve ek bir indirim hakkıdır. Uygulama
          tamamen ihtiyaridir: bir mükellef isterse hiç kullanmayabilir,
          isterse yalnızca gerçekten belgelendiremediği tutar kadarını
          kullanabilir.
        </p>
      </section>

      {/* 7. DİKKAT EDİLMESİ GEREKENLER */}
      <section id="dikkat" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-orange-500">
            <li>
              Oran yalnızca ilgili dönemin döviz hasılatına uygulanır;
              önceki veya sonraki dönem hasılatıyla karıştırılmamalıdır.
            </li>
            <li>
              Dövizin fiilen Türkiye&apos;ye getirilmiş olması şart
              değildir; kambiyo mevzuatı açısından bu konuda ayrı bir
              şart aranmaz.
            </li>
            <li>
              Transit ticaret hasılatı ve Türk Lirası karşılığı yapılan
              ihracat (KKTC istisnası hariç) hesaba dahil edilmez.
            </li>
            <li>
              İhraç kayıtlı teslim eden imalatçı, ihracatı fiilen kendisi
              gerçekleştirmediği için bu haktan yararlanamaz.
            </li>
            <li>
              Hesaplanan tutar yalnızca o dönemin kurumlar/gelir vergisi
              beyannamesinde ilgili indirim satırında gösterilmelidir;
              keyfi biçimde başka gider kalemleriyle karıştırılmamalıdır.
            </li>
            <li>
              Konu ihtilaflı bir geçmişe sahiptir: idarenin bazı özelgeleri
              harcamanın fiilen yapılmış olmasını şart koşarken, yargı
              kararları belge aranmaksızın tavan dahilinde indirime izin
              verir. Şirketinizin risk iştahına göre ihtiyatlı bir
              yaklaşım benimsemeniz önerilir.
            </li>
          </ul>
        </div>
      </section>

      {/* RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-3xl font-extrabold text-[#071A2F]">
          8. Resmî Kaynaklar
        </h2>
        <ul className="space-y-3 text-lg text-gray-700">
          <li>
            <a
              href="https://www.mevzuat.gov.tr/MevzuatMetin/1.3.193.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              193 Sayılı Gelir Vergisi Kanunu, Madde 40 (mevzuat.gov.tr)
            </a>
          </li>
          <li>
            <a
              href="https://www.lexpera.com.tr/mevzuat/tebligler/gelir-vergisi-genel-tebligi-seri-no-194"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              194 Seri No&apos;lu Gelir Vergisi Genel Tebliği
            </a>
          </li>
          <li>
            <a
              href="https://www.gib.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              T.C. Gelir İdaresi Başkanlığı (gib.gov.tr)
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              T.C. Ticaret Bakanlığı
            </a>
          </li>
        </ul>
      </section>

      {/* SSS */}
      <section id="sss" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              İhracatta götürü gider indirimi nedir?
            </h3>
            <p className="leading-8 text-gray-700">
              İhracat ile yurt dışında inşaat, onarma, montaj, teknik
              hizmet veya taşımacılık yapan mükelleflerin, fatura ya da
              fişle belgelendiremedikleri giderlerini, GVK 40/1 kapsamında
              döviz hasılatlarının binde 5&apos;ine kadar belgesiz olarak
              gider yazabilmesine verilen isimdir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Binde 5 oranı hangi tutara uygulanır?
            </h3>
            <p className="leading-8 text-gray-700">
              İlgili faaliyetlerden dönem içinde elde edilen ve kayıt
              tarihindeki TCMB döviz alış kuru üzerinden TL&apos;ye
              çevrilen döviz hasılatına uygulanır. CFR/CIF teslimde taşıma
              başkasına yaptırılmışsa, gümrük çıkış beyannamesindeki FOB
              bedel esas alınır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Kurumlar vergisi mükellefleri de bu haktan yararlanabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. Kurumlar Vergisi Kanunu, safi kurum kazancının
              tespitinde Gelir Vergisi Kanunu&apos;nun ticari kazanca
              ilişkin hükümlerinin uygulanacağını hükme bağladığı için,
              anonim ve limited şirketler de şahıs işletmeleri gibi bu
              haktan yararlanır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Belge olmadan gider yazmak vergi incelemesinde sorun çıkarır mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Doğru uygulandığında bu, kanunun açıkça tanıdığı bir haktır
              ve belge aranmaz. Ancak tutarın ilgili dönem hasılatıyla
              tutarlı biçimde hesaplanması, yönetim organı kararına
              dayandırılması ve tavanın aşılmaması önemlidir; aksi halde
              inceleme sırasında eleştiri konusu olabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              İhraç kayıtlı teslim yapan imalatçı bu haktan yararlanabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Danıştay kararı ve sonrasında 233 Seri No&apos;lu
              Tebliğ ile bu imkân kaldırılmıştır. Yalnızca malı fiilen
              yurt dışına gönderen ve gümrük beyannamesinde ihracatçı
              olarak görünen taraf götürü gider hesaplayabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Götürü gider indirimi diğer giderlerin indirilmesine engel mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Götürü gider, belgeli giderlere ilaveten uygulanan
              ayrı bir indirim hakkıdır. Fatura veya fişle belgelenen
              giderlerinizi normal şekilde indirmeye devam edersiniz;
              götürü gider yalnızca belgesiz kalan kısmı tamamlar.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-20 scroll-mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Şirketinizin Götürü Gider Hakkını Doğru Hesaplayalım
          </h3>
          <p className="leading-8 text-gray-700">
            Döviz hasılatınızın hangi kısmının hesaba dahil edileceğinden
            binde 5&apos;lik tavanın doğru uygulanmasına, muhasebe
            kaydından beyanname üzerindeki gösterime kadar ihracat vergi
            danışmanlığınızı bizzat yürütüyoruz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Şirketinizin bu dönem ne kadar götürü gider hakkı olduğunu
              birlikte hesaplamamız için iletişime geçin.
            </Link>
          </p>
        </div>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/ihracatci-birligine-uye-olmak-zorunlu-mu-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT DESTEKLERİ • İHRACATÇI BİRLİĞİ ÜYELİĞİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">İhracatçı Birliğine Üye Olmak Zorunlu mu?</h3>
          </Link>
          <Link
            href="/blog/turk-eximbank-ihracat-kredisi-ve-alacak-sigortasi-rehberi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT FİNANSMANI • TÜRK EXIMBANK • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Türk Eximbank İhracat Kredisi ve Alacak Sigortası Rehberi</h3>
          </Link>
          <Link
            href="/blog/hizmet-ihracati-kazanc-indirimi-yuzde-100-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ TEŞVİKLERİ • HİZMET İHRACATI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Hizmet İhracatında Kazanç İndirimi %100 Oldu</h3>
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "İhracatta götürü gider indirimi nedir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "İhracat ile yurt dışında inşaat, onarma, montaj, teknik hizmet veya taşımacılık yapan mükelleflerin, fatura ya da fişle belgelendiremedikleri giderlerini, GVK 40/1 kapsamında döviz hasılatlarının binde 5'ine kadar belgesiz olarak gider yazabilmesine verilen isimdir.",
                },
              },
              {
                "@type": "Question",
                name: "Binde 5 oranı hangi tutara uygulanır?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "İlgili faaliyetlerden dönem içinde elde edilen ve kayıt tarihindeki TCMB döviz alış kuru üzerinden TL'ye çevrilen döviz hasılatına uygulanır. CFR/CIF teslimde taşıma başkasına yaptırılmışsa, gümrük çıkış beyannamesindeki FOB bedel esas alınır.",
                },
              },
              {
                "@type": "Question",
                name: "Kurumlar vergisi mükellefleri de bu haktan yararlanabilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet. Kurumlar Vergisi Kanunu, safi kurum kazancının tespitinde Gelir Vergisi Kanunu'nun ticari kazanca ilişkin hükümlerinin uygulanacağını hükme bağladığı için, anonim ve limited şirketler de şahıs işletmeleri gibi bu haktan yararlanır.",
                },
              },
              {
                "@type": "Question",
                name: "Belge olmadan gider yazmak vergi incelemesinde sorun çıkarır mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Doğru uygulandığında bu, kanunun açıkça tanıdığı bir haktır ve belge aranmaz. Ancak tutarın ilgili dönem hasılatıyla tutarlı biçimde hesaplanması, yönetim organı kararına dayandırılması ve tavanın aşılmaması önemlidir; aksi halde inceleme sırasında eleştiri konusu olabilir.",
                },
              },
              {
                "@type": "Question",
                name: "İhraç kayıtlı teslim yapan imalatçı bu haktan yararlanabilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Danıştay kararı ve sonrasında 233 Seri No'lu Tebliğ ile bu imkân kaldırılmıştır. Yalnızca malı fiilen yurt dışına gönderen ve gümrük beyannamesinde ihracatçı olarak görünen taraf götürü gider hesaplayabilir.",
                },
              },
              {
                "@type": "Question",
                name: "Götürü gider indirimi diğer giderlerin indirilmesine engel mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Götürü gider, belgeli giderlere ilaveten uygulanan ayrı bir indirim hakkıdır. Fatura veya fişle belgelenen giderler normal şekilde indirilmeye devam eder; götürü gider yalnızca belgesiz kalan kısmı tamamlar.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
