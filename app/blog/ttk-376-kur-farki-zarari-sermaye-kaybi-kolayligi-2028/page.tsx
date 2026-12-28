import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "TTK 376 Kur Farkı Zararı Kolaylığı 1 Ocak 2028'e Uzatıldı | Koray Akdağ",
  description:
    "10 Ekim 2026 tarihli ve 33396 sayılı Resmî Gazete'de yayımlanan tebliğle, şirketlerin sermaye kaybı ve borca batıklık hesabında yabancı para kur farkı zararını hariç tutma kolaylığı 1 Ocak 2028'e uzatıldı. Kapsam, şartlar ve 2026 yıl sonu bilançosunda dikkat edilmesi gerekenlerle güncel rehber.",
  keywords: [
    "TTK 376 kur farkı zararı",
    "sermaye kaybı nasıl hesaplanır",
    "borca batıklık TTK 376",
    "kur farkı zararı muafiyeti 2026",
    "TTK 376 geçici madde 1 Ocak 2028",
    "yabancı para borcu sermaye kaybı",
    "TTK 376 tebliğ 33396",
    "sermayenin kaybı ve borca batık olma",
  ],
  alternates: {
    canonical: "/blog/ttk-376-kur-farki-zarari-sermaye-kaybi-kolayligi-2028",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Döviz Borcunuz Şirketinizi Sermaye Kaybına mı Soktu? TTK 376 Kur Farkı Kolaylığı 1 Ocak 2028'e Uzatıldı"
      description="10 Ekim 2026 tarihli ve 33396 sayılı Resmî Gazete'de yayımlanan tebliğle, Türk Ticaret Kanunu'nun 376. maddesi kapsamındaki sermaye kaybı ve borca batıklık hesaplamasında yabancı para kur farkı zararlarını hariç tutma kolaylığı bir yıl daha uzatılarak 1 Ocak 2028'e taşındı. Kapsam, şartlar, 2026 yıl sonu bilançosunda yapılması gerekenler ve sık karıştırılan noktalarla güncel rehber."
      category="ŞİRKETLER HUKUKU • TTK 376 KUR FARKI KOLAYLIĞI • 2026/2028"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="ttk-376-kur-farki-zarari-sermaye-kaybi-kolayligi-2028"
      coverImage="https://images.unsplash.com/photo-1789104402603-e9e31684b7be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Yıl Sonu Bilançonuzda TTK 376 Analizini Birlikte Yapalım"
      ctaText="Döviz borcunuzun sermaye kaybı hesabına etkisini, kur farkı zararı kolaylığından yararlanıp yararlanamayacağınızı ve dipnot açıklamasının nasıl hazırlanması gerektiğini 2026 yıl sonu bilançonuz üzerinden birlikte değerlendirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Döviz cinsinden kredisi, ithalat borcu veya grup içi yabancı para
        yükümlülüğü olan pek çok şirket için yıl sonu bilançosu, kur
        hareketlerinin sermaye üzerindeki etkisiyle yüzleşilen bir dönem.
        2026 yılı kapanırken Ticaret Bakanlığı, bu etkiyi yumuşatan bir
        kolaylığı yeniden uzattı. 10 Ekim 2026 tarihli ve 33396 sayılı Resmî
        Gazete&apos;de yayımlanan tebliğle, Türk Ticaret Kanunu&apos;nun 376.
        maddesi kapsamındaki sermaye kaybı ve borca batıklık hesaplamasında
        henüz ödenmemiş yabancı para borçlarından doğan kur farkı
        zararlarının hesap dışı bırakılabilmesi imkânı 1 Ocak 2027&apos;den 1
        Ocak 2028&apos;e taşındı. Bu yazıda TTK 376&apos;nın temel mantığını,
        bu kolaylığın gerçekte ne işe yaradığını ve 2026 yıl sonu
        bilançonuzu hazırlarken nelere dikkat etmeniz gerektiğini ele
        alıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ <strong>Kolaylık 1 Ocak 2028&apos;e uzatıldı.</strong> 10 Ekim
            2026 tarihli ve 33396 sayılı Resmî Gazete&apos;deki tebliğ
            değişikliğiyle, ilgili geçici maddedeki &quot;1/1/2027&quot;
            ibaresi &quot;1/1/2028&quot; olarak değiştirildi.
          </li>
          <li>
            ✔ Kapsam, anonim ve limited şirketler ile{" "}
            <strong>sermayesi paylara bölünmüş komandit şirketler</strong>.
            Şahıs işletmeleri ve kolektif/adi komandit şirketler TTK 376
            kapsamında değil.
          </li>
          <li>
            ✔ Kolaylık, <strong>henüz ödenmemiş yabancı para cinsinden
            yükümlülüklerden doğan kur farkı zararlarının tamamının</strong>,
            sermaye kaybı ve borca batıklık hesaplamasında dikkate
            alınmamasına izin veriyor.
          </li>
          <li>
            ✔ Bu bir <strong>borç affı veya zarar silme değil.</strong> Kur
            farkı zararı sadece hesaplamadan çıkarılıyor; borcun kendisi,
            ödeme yükümlülüğü ve muhasebe kaydı aynen devam ediyor.
          </li>
          <li>
            ✔ Kolaylıktan yararlanmak <strong>isteğe bağlı</strong>; kullanan
            şirketin bu durumu bilanço dipnotlarında açıkça göstermesi
            gerekiyor.
          </li>
          <li>
            ✔ 2026 yıl sonu bilançosu ve 2027 yıl sonu bilançosu bu kolaylık
            kapsamına giriyor; 1 Ocak 2028&apos;den sonra hazırlanacak
            bilançolarda yeni bir uzatma gelmezse kur farkı zararları
            hesaplamaya geri dönecek.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#ttk-376-nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. TTK 376 Nedir? Sermaye Kaybı Nasıl Hesaplanır?
          </Link>
          <Link href="#yarisi-kaybi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Sermayenin Yarısı Karşılıksız Kalırsa
          </Link>
          <Link href="#uczte-ikisi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Sermayenin Üçte İkisi Karşılıksız Kalırsa
          </Link>
          <Link href="#borca-batiklik" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Borca Batıklık Durumu
          </Link>
          <Link href="#kur-farki-kolayligi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Kur Farkı Zararı Kolaylığı ve Tarihçesi
          </Link>
          <Link href="#kimler-nasil" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Kimler Yararlanabilir, Nasıl Uygulanır?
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

      {/* 1. TTK 376 NEDİR */}
      <section id="ttk-376-nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. TTK 376 Nedir? Sermaye Kaybı Nasıl Hesaplanır?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          6102 sayılı Türk Ticaret Kanunu&apos;nun 376. maddesi, bir
          şirketin öz kaynaklarının zarar nedeniyle eriyip erimediğini
          düzenli olarak izlemesini ve belirli eşiklerde harekete geçmesini
          zorunlu kılar. Bu maddenin uygulanma usul ve esasları, Ticaret
          Bakanlığı&apos;nın 15 Eylül 2018 tarihli ve 30536 sayılı Resmî
          Gazete&apos;de yayımladığı tebliğle belirlenmiştir. Tebliğ, anonim
          ve limited şirketler ile sermayesi paylara bölünmüş komandit
          şirketleri kapsar.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Sermaye kaybı, şirketin <strong>son yıllık bilançosu</strong>{" "}
          üzerinden değerlendirilir. Yönetim organı, sermaye ile kanuni yedek
          akçeler toplamının yarısının veya üçte ikisinin zarar nedeniyle
          karşılıksız kalıp kalmadığını bu bilançoya göre tespit eder.
          Finansal tablolar TTK 88. maddeye göre hazırlanır; Türkiye Muhasebe
          Standartları&apos;nın uygulanması isteğe bağlıdır ve tercih
          edildiğinde değerlendirme bu tablolar üzerinden yapılır.
        </p>
        <p className="leading-8 text-gray-700">
          Borca batıklık ise ayrı bir eşiktir: şirketin aktiflerinin
          borçlarını karşılayıp karşılamadığına bakılır. Bu durumun
          işaretleri yıllık ve ara dönem finansal tablolarda, bağımsız
          denetim raporlarında veya erken teşhis komitesi raporlarında ortaya
          çıkabilir. Borca batıklık şüphesi varsa yönetim organı, aktifleri
          hem işletmenin devamlılığı esasına hem de muhtemel satış
          değerlerine göre gösteren ayrı bir ara bilanço hazırlamak
          zorundadır.
        </p>
      </section>

      {/* 2. YARISI KAYBI */}
      <section id="yarisi-kaybi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Sermayenin Yarısı Karşılıksız Kalırsa
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sermaye ile kanuni yedek akçeler toplamının yarısının zararla
          karşılıksız kaldığı tespit edildiğinde, TTK 376/1 devreye girer.
          Bu durumda izlenecek adımlar şöyledir:
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Genel Kurul Derhal Toplantıya Çağrılır</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">Durum Gündeme Açıkça Konur ve Anlatılır</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">İyileştirici Önlemler Genel Kurula Sunulur</h3>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Yönetim organının sunabileceği önlemler arasında sermaye
          tamamlama, sermaye artırımı, bazı üretim/hizmet birimlerinin
          kapatılması veya küçültülmesi, iştiraklerin satışı ve pazarlama ya
          da dağıtım sisteminin değiştirilmesi sayılabilir. Genel kurul,
          sunulan önlemleri olduğu gibi veya değiştirerek kabul edebilir ya
          da tamamen başka bir önleme karar verebilir.
        </p>
      </section>

      {/* 3. ÜÇTE İKİSİ KAYBI */}
      <section id="uczte-ikisi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Sermayenin Üçte İkisi Karşılıksız Kalırsa
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kayıp daha derinse, yani sermaye ile kanuni yedek akçeler
          toplamının üçte ikisi zararla karşılıksız kalmışsa, TTK 376/2
          genel kurulu üç seçenekten birine karar vermeye zorlar:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Seçenek</th>
                <th className="p-5">Ne Yapılır?</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Sermayenin üçte birine indirilmesi</td>
                <td className="p-5">TTK 473-475 uyarınca sermaye azaltımı yapılır; yönetim organı, alacaklıları çağırıp haklarını ödeme veya teminat altına alma yükümlülüğünden belirli şartlarla vazgeçebilir.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Sermayenin tamamlanması</td>
                <td className="p-5">Ortaklar, zarar tutarı kadar ödeme yapmakla yükümlü olur. Bu ödemeler geri alınamaz ve ayrı bir sermaye tamamlama fonunda izlenir.</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Sermaye artırımı</td>
                <td className="p-5">Azaltımla birlikte yapılan artırımda artırılan tutarın en az dörtte biri, azaltım olmaksızın yapılan artırımda ise en az yarısı tescilden önce ödenir.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Genel kurul bu üç önlemden birini almazsa şirket kendiliğinden
          sona erer ve tasfiyesi TTK 536 ve devamı hükümlerine göre
          yürütülür. Ayrıca sermaye kaybı veya borca batıklık durumundaki bir
          şirket, kaybı karşılayacak serbest yedek akçeye veya serbest
          tasarruf edilebilir varlığa sahip başka bir şirketle de
          birleşebilir; bu durumun yeminli mali müşavir veya serbest
          muhasebeci mali müşavir raporuyla belgelenmesi gerekir.
        </p>
      </section>

      {/* 4. BORCA BATIKLIK */}
      <section id="borca-batiklik" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Borca Batıklık Durumu
        </h2>
        <p className="leading-8 text-gray-700">
          Yönetim organı, hazırlanan ara bilançoya göre aktiflerin
          alacakları karşılamaya yetmediğine karar verir ve sermayenin üçte
          ikisi kaybında uygulanan önlemlerden biri de alınmamışsa, şirketin
          iflasını mahkemeye bildirmekle yükümlüdür. Bu bir tercih değil,
          kanuni bir yükümlülüktür. Bilgilendirme amaçlı belirtmek gerekir
          ki, bu alan somut olayın özelliklerine göre ayrıca hukuki
          değerlendirme gerektiren bir konudur; şirketinizin durumu borca
          batıklık sınırına yaklaştıysa yönetim organının bu aşamada
          profesyonel destek alması önemlidir.
        </p>
      </section>

      {/* 5. KUR FARKI KOLAYLIĞI */}
      <section id="kur-farki-kolayligi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Kur Farkı Zararı Kolaylığı ve Tarihçesi
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Türk lirasının yabancı paralar karşısında değer kaybettiği
          dönemlerde, döviz cinsinden kredisi veya borcu olan pek çok şirket
          sırf kur farkı zararı nedeniyle TTK 376&apos;daki eşiklere
          yaklaşabiliyor; hatta faaliyeti gerçekte sağlıklı olsa bile kâğıt
          üzerinde sermaye kaybı veya borca batıklık görüntüsü ortaya
          çıkabiliyor. Bunun önüne geçmek için 2018 tarihli tebliğe bir
          geçici madde eklendi: henüz ödenmemiş yabancı para cinsinden
          yükümlülüklerden doğan kur farkı zararlarının tamamı, sermaye
          kaybı ve borca batıklık hesaplamasında dikkate alınmayabiliyor.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Bu geçici madde, Ticaret Bakanlığı tarafından yıllar içinde
          defalarca uzatıldı. Son iki uzatma şöyle:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Düzenleme</th>
                <th className="p-5">Kolaylığın Geçerli Olduğu Son Tarih</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">2018 tarihli asıl tebliğ (ilk hali)</td>
                <td className="p-5">1 Ocak 2023</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">10 Aralık 2025, RG 33103</td>
                <td className="p-5">1 Ocak 2026&apos;dan 1 Ocak 2027&apos;ye uzatıldı</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">10 Ekim 2026, RG 33396 (güncel)</td>
                <td className="p-5"><strong>1 Ocak 2027&apos;den 1 Ocak 2028&apos;e uzatıldı</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Pratikte bu, kolaylığın <strong>2026 yıl sonu ve 2027 yıl sonu
          bilançolarını</strong> kapsadığı anlamına geliyor. 1 Ocak
          2028&apos;den sonra hazırlanacak bilançolarda, yeni bir uzatma
          gelmediği sürece kur farkı zararları yeniden hesaplamaya dahil
          edilecek. Ayrı bir not olarak, tebliğin geçmiş bir döneminde 2020
          ve 2021 yıllarına özgü olarak kira, amortisman ve personel
          giderleri toplamının yarısının da hesap dışı bırakılabilmesine
          izin veren bir düzenleme yer almıştı; ancak bu, yalnızca o iki
          yılın giderleriyle sınırlı, artık güncelliğini önemli ölçüde
          yitirmiş bir hükümdür. Bugün itibarıyla asıl güncel ve işlevsel
          kolaylık, yukarıdaki kur farkı zararı muafiyetidir.
        </p>
      </section>

      {/* KARIŞTIRMAYIN KUTUSU */}
      <div className="mt-16 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
        <h3 className="mb-4 text-2xl font-bold text-red-700">
          ⚠️ Karıştırmayın: Hesaplama Dışı Bırakmak, Zararı Silmek Değildir
        </h3>
        <p className="mb-4 leading-8 text-gray-700">
          Bu kolaylığın en sık yanlış anlaşılan yönü, &quot;kur farkı
          zararım artık yok sayılıyor&quot; algısı. Gerçekte olan şu:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-600">
          <li>
            Kur farkı zararı <strong>muhasebe kayıtlarında olduğu gibi
            kalır</strong>; gelir tablosunda gider olarak yer almaya devam
            eder.
          </li>
          <li>
            Döviz borcunun kendisi, <strong>ödeme yükümlülüğü ve faizi
            aynen devam eder</strong>; kolaylık, borcu küçültmez veya
            ertelemez.
          </li>
          <li>
            Kolaylık yalnızca TTK 376 kapsamındaki{" "}
            <strong>sermaye kaybı/borca batıklık eşiği hesaplamasında</strong>,
            bu zararın bir kısmını bir kenara ayırarak değerlendirme
            yapılmasına izin verir.
          </li>
          <li>
            Kolaylıktan yararlanan şirketin bunu{" "}
            <strong>bilanço dipnotlarında açıkça belirtmesi</strong> gerekir;
            saklı veya belirtilmeden uygulanan bir muafiyet değildir.
          </li>
        </ul>
      </div>

      {/* 6. KİMLER NASIL */}
      <section id="kimler-nasil" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Kimler Yararlanabilir, Nasıl Uygulanır?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kolaylık, TTK 376 tebliğinin kapsamındaki tüm anonim ve limited
          şirketler ile sermayesi paylara bölünmüş komandit şirketler için
          geçerli; ayrıca bir sektör veya ölçek sınırlaması yok. Ancak en
          çok işe yaradığı profil belli: döviz cinsinden banka kredisi,
          grup içi borç veya ithalat kaynaklı ödenmemiş yabancı para
          yükümlülüğü taşıyan şirketler.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Uygulama isteğe bağlı olduğu için, kolaylığı kullanmak isteyen
          şirketin yapması gerekenler özetle şöyle:
        </p>
        <div className="grid gap-5 md:grid-cols-4">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Ödenmemiş Yabancı Para Borçlarını ve Kur Farkı Zararını Ayrıştırın</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">TTK 376 Hesabını Kolaylıklı ve Kolaylıksız İki Senaryoda Çıkarın</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">Yönetim Organı Kararında Kolaylığın Uygulandığını Belirtin</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">Bilanço Dipnotlarında Açıkça Gösterin</h3>
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Başvurularda değil ama bilanço hazırlığında en sık gözden kaçan
            nokta, kolaylığın yalnızca <strong>henüz ödenmemiş</strong>{" "}
            yabancı para yükümlülüklerine uygulanabildiği, zaten kapanmış
            veya yeniden yapılandırılmış borçların kur farkı etkisini
            kapsamadığıdır. Aynı şekilde, kolaylığı kullanarak sermaye kaybı
            eşiğinin altında kalan bir şirketin, bu durumu sadece
            muhasebesel bir rahatlama olarak görüp döviz pozisyonu riskini
            göz ardı etmesi de sık yapılan bir hatadır. TTK 376 hesabı ile
            şirketin gerçek finansal sağlığı iki ayrı konu; kolaylık
            birincisini yönetmenize yardımcı olur, ikincisini ortadan
            kaldırmaz.
          </p>
        </div>
      </section>

      {/* 7. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kolaylık yalnızca henüz ödenmemiş yabancı para borçlarının
            kur farkı zararını kapsar
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Borcun kendisi, faizi ve ödeme yükümlülüğü aynen devam eder
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kolaylık kullanıldığında bilanço dipnotlarında açıkça
            belirtilmesi gerekir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Şahıs işletmeleri, kolektif ve adi komandit şirketler TTK 376
            kapsamında değildir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kolaylık 2026 ve 2027 yıl sonu bilançolarını kapsıyor; 1 Ocak
            2028&apos;den sonrası için yeni bir uzatma şart
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Borca batıklık şüphesi varsa yönetim organının ayrı bir ara
            bilanço hazırlaması zorunludur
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
              href="https://www.resmigazete.gov.tr/eskiler/2026/10/20261010-19.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 10 Ekim 2026 tarihli ve 33396 sayılı nüsha
              (güncel uzatma tebliği)
            </a>
          </li>
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2018/09/20180915-8.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 15 Eylül 2018 tarihli ve 30536 sayılı nüsha
              (TTK 376 usul ve esaslar tebliği, asıl metin)
            </a>
          </li>
          <li>
            <a
              href="https://www.ticaret.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı Resmî Web Sitesi
            </a>
          </li>
          <li>
            <a
              href="https://www.mevzuat.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Mevzuat Bilgi Sistemi (6102 sayılı Türk Ticaret Kanunu)
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Sermaye Kaybı Riskinizi Yıl Sonundan Önce Netleştirelim
          </h3>
          <p className="leading-8 text-gray-700">
            Şirketinizin yabancı para yükümlülüklerini, kur farkı zararı
            kolaylığından yararlanıp yararlanamayacağınızı ve TTK 376
            hesabınızı 2026 yıl sonu bilançosu üzerinden birlikte
            çıkarabiliriz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Kurumsal vergi ve mali danışmanlık ihtiyaçlarınız için{" "}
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
              TTK 376 kapsamında sermaye kaybı nasıl hesaplanır?
            </h3>
            <p className="leading-8 text-gray-700">
              Şirketin son yıllık bilançosu esas alınır. Yönetim organı,
              sermaye ile kanuni yedek akçeler toplamının yarısının veya
              üçte ikisinin zarar nedeniyle karşılıksız kalıp kalmadığını bu
              bilançoya göre tespit eder. Hesaplama TTK 88. maddeye göre
              hazırlanan finansal tablolar üzerinden yapılır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Kur farkı zararı kolaylığından hangi şirketler yararlanabilir?
            </h3>
            <p className="leading-8 text-gray-700">
              Anonim ve limited şirketler ile sermayesi paylara bölünmüş
              komandit şirketler. Şahıs işletmeleri, kolektif ve adi
              komandit şirketler bu tebliğin kapsamında değildir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Bu kolaylık borcumu siliyor mu, yoksa sadece hesaplamadan mı
              çıkarıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Sadece hesaplamadan çıkarıyor. Kur farkı zararı muhasebe
              kayıtlarında aynen yer almaya devam eder, döviz borcunun
              kendisi ve ödeme yükümlülüğü değişmez. Kolaylık, yalnızca TTK
              376&apos;daki sermaye kaybı/borca batıklık eşiği
              hesaplanırken bu zararın dikkate alınmamasına izin verir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Sermayenin üçte ikisi karşılıksız kalırsa ne olmalı?
            </h3>
            <p className="leading-8 text-gray-700">
              Genel kurul üç seçenekten birine karar vermek zorundadır:
              sermayenin üçte birine indirilmesi, sermayenin tamamlanması
              veya sermaye artırımı. Bu önlemlerden biri alınmazsa şirket
              kendiliğinden sona erer ve TTK 536 ve devamı hükümlerine göre
              tasfiye edilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Borca batık duruma düşen şirket ne yapmalı?
            </h3>
            <p className="leading-8 text-gray-700">
              Yönetim organı, aktiflerin borçları karşılamadığına karar
              verir ve gerekli önlemlerden biri alınmamışsa şirketin
              iflasını mahkemeye bildirmekle yükümlüdür. Bu aşamaya
              yaklaşıldığında bilgilendirme amaçlı genel bilgiden öteye
              geçen, somut duruma özel profesyonel destek almak önemlidir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Kolaylığı kullanmak zorunlu mu, nasıl uygulanır?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır, kolaylıktan yararlanmak isteğe bağlıdır. Kullanmak
              isteyen şirket, kur farkı zararını TTK 376 hesabından
              çıkardığını yönetim organı kararında belirtir ve bu durumu
              bilanço dipnotlarında açıkça gösterir.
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
          TTK 376&apos;daki kur farkı zararı kolaylığının 1 Ocak
          2028&apos;e uzatılması, döviz cinsinden yükümlülüğü olan
          şirketler için 2026 ve 2027 yıl sonu bilançolarında nefes alacak
          bir pencere açıyor. Ama bu pencere otomatik işlemiyor: kolaylığı
          kullanmak isteyen şirketin kendi hesaplamasını hem kolaylıklı hem
          kolaylıksız senaryoda çıkarması, yönetim organı kararına
          yansıtması ve dipnotlarda açıklaması gerekiyor. Daha önemlisi,
          bu kolaylığın şirketin gerçek döviz pozisyonu riskini ortadan
          kaldırmadığını unutmamak gerekiyor. Yıl sonu bilançonuzu
          hazırlamadan önce şirketinizin TTK 376 durumunu net bir şekilde
          görmek, hem yönetim organının sorumluluğunu hem de gelecek
          yıllara dönük planlamayı kolaylaştırır.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/finansman-gider-kisitlamasi-hesaplama-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Finansman Gider Kısıtlaması Nedir?</h3>
          </Link>
          <Link
            href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">2027 Yeniden Değerleme Oranı %27,83 Oldu</h3>
          </Link>
          <Link
            href="/blog/tam-tasdik-nedir-kimler-yaptirmali-avantajlari-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YMM • TAM TASDİK • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Tam Tasdik Nedir? Kimler Yaptırmalı</h3>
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
                name: "TTK 376 kapsamında sermaye kaybı nasıl hesaplanır?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Şirketin son yıllık bilançosu esas alınır. Yönetim organı, sermaye ile kanuni yedek akçeler toplamının yarısının veya üçte ikisinin zarar nedeniyle karşılıksız kalıp kalmadığını bu bilançoya göre tespit eder. Hesaplama TTK 88. maddeye göre hazırlanan finansal tablolar üzerinden yapılır.",
                },
              },
              {
                "@type": "Question",
                name: "Kur farkı zararı kolaylığından hangi şirketler yararlanabilir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Anonim ve limited şirketler ile sermayesi paylara bölünmüş komandit şirketler. Şahıs işletmeleri, kolektif ve adi komandit şirketler bu tebliğin kapsamında değildir.",
                },
              },
              {
                "@type": "Question",
                name: "Bu kolaylık borcumu siliyor mu, yoksa sadece hesaplamadan mı çıkarıyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sadece hesaplamadan çıkarıyor. Kur farkı zararı muhasebe kayıtlarında aynen yer almaya devam eder, döviz borcunun kendisi ve ödeme yükümlülüğü değişmez. Kolaylık, yalnızca TTK 376'daki sermaye kaybı/borca batıklık eşiği hesaplanırken bu zararın dikkate alınmamasına izin verir.",
                },
              },
              {
                "@type": "Question",
                name: "Sermayenin üçte ikisi karşılıksız kalırsa ne olmalı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Genel kurul üç seçenekten birine karar vermek zorundadır: sermayenin üçte birine indirilmesi, sermayenin tamamlanması veya sermaye artırımı. Bu önlemlerden biri alınmazsa şirket kendiliğinden sona erer ve TTK 536 ve devamı hükümlerine göre tasfiye edilir.",
                },
              },
              {
                "@type": "Question",
                name: "Borca batık duruma düşen şirket ne yapmalı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yönetim organı, aktiflerin borçları karşılamadığına karar verir ve gerekli önlemlerden biri alınmamışsa şirketin iflasını mahkemeye bildirmekle yükümlüdür. Bu aşamaya yaklaşıldığında somut duruma özel profesyonel destek almak önemlidir.",
                },
              },
              {
                "@type": "Question",
                name: "Kolaylığı kullanmak zorunlu mu, nasıl uygulanır?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır, kolaylıktan yararlanmak isteğe bağlıdır. Kullanmak isteyen şirket, kur farkı zararını TTK 376 hesabından çıkardığını yönetim organı kararında belirtir ve bu durumu bilanço dipnotlarında açıkça gösterir.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
