import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Yurt Dışı Lojistik Dağıtım Ağları (YLDA) Desteği: 300 Milyon TL'ye Kadar Destek Kimlere Veriliyor? | Koray Akdağ",
  description:
    "26/2/2026 tarihli ve 10962 sayılı Karar ile yenilenen Yurt Dışı Lojistik Dağıtım Ağları (YLDA) Programı, yurt dışında depo ve dağıtım ağı kuran Türk lojistik şirketlerine kurulum, kira, tanıtım ve istihdam giderlerinde %50 oranında, ağ başına 300 milyon TL'ye kadar destek sağlıyor. Şartlar, başvuru süreci ve eski 5449 sayılı Karar'dan farklarıyla güncel rehber.",
  keywords: [
    "Yurt Dışı Lojistik Dağıtım Ağları Programı",
    "YLDA desteği",
    "10962 sayılı karar",
    "yurt dışı depo açma devlet desteği",
    "lojistik şirketi yurt dışı destek",
    "5449 sayılı karar mülga",
    "Ticaret Bakanlığı lojistik desteği 2026",
  ],
  alternates: {
    canonical: "/blog/yurt-disi-lojistik-dagitim-aglari-ylda-destegi-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Yurt Dışında Depo veya Dağıtım Ağı Kuran Lojistik Şirketlerine 300 Milyon TL'ye Kadar Destek: YLDA Programı Nedir?"
      description="Ticaret Bakanlığı'nın Yurt Dışı Lojistik Dağıtım Ağları (YLDA) Programı, 26/2/2026 tarihli ve 10962 sayılı Karar ile yenilendi. Yurt dışında depo, cep depo ve taşımacılık ağı kuran Türk sermayeli lojistik şirketlerine kurulum, kira, tanıtım ve istihdam giderlerinde %50 oranında, ağ başına 300 milyon TL'ye kadar destek sağlanıyor. Kimler yararlanabilir, başvuru nasıl yapılır ve eski 5449 sayılı Karar'dan farkı nedir; resmî kaynaklarla derledik."
      category="TİCARET BAKANLIĞI • YURT DIŞI LOJİSTİK DAĞITIM AĞLARI (YLDA) • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="yurt-disi-lojistik-dagitim-aglari-ylda-destegi-2026"
      programDurumu="acik"
      coverImage="https://images.unsplash.com/photo-1773126378915-793b5c48fb38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Lojistik Şirketinizin YLDA Programı'na Uygunluğunu Birlikte Değerlendirelim"
      ctaText="Yararlanıcı ve işbirliği kuruluşu şartlarından ön onay başvurusuna, destek kalemlerinin bütçelenmesinden Hizmet İhracatçıları Birliği üyeliğine kadar sürecin tamamını birlikte gözden geçirir, Ticaret Bakanlığı nezdindeki başvuru sürecinizi yönetiriz."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        İhracatçılar genellikle devlet desteği deyince fuar katılımını, marka
        tescilini veya pazara giriş belgelerini düşünür. Oysa ihracatın
        arkasındaki en büyük maliyet kalemlerinden biri, malın yurt dışındaki
        müşteriye ne kadar hızlı ve ne kadar ucuza ulaştığıdır. Yurt dışında
        kendi deposunu, cep deposunu veya taşımacılık filosunu kuran lojistik
        ve dağıtım şirketleri için Ticaret Bakanlığı&apos;nın çok daha büyük
        ölçekli ve çok daha az bilinen bir desteği var: Yurt Dışı Lojistik
        Dağıtım Ağları (YLDA) Programı. Program, 26 Şubat 2026 tarihli ve
        10962 sayılı Karar ile köklü biçimde yenilendi ve eski 5449 sayılı
        Karar&apos;ın yerini aldı. Bu yazıda programın güncel kapsamını,
        destek kalemlerini, kimlerin yararlanabileceğini ve başvuru sürecini
        resmî kaynaklarla ele alıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ <strong>Yeni hukuki dayanak:</strong> 26/2/2026 tarihli ve 10962
            sayılı &quot;Hizmet İhracatının Tanımlanması, Sınıflandırılması ve
            Hizmet Sektörlerinin Desteklenmesi Hakkında Karar&quot; (RG
            27/2/2026, sayı 33181) ve 5/3/2026 onaylı uygulama genelgesi;
            her ikisi de 1/1/2026 tarihinden itibaren geçerli.
          </li>
          <li>
            ✔ Program, yurt dışında <strong>depo, cep depo ve taşımacılık
            ağı</strong> kuran veya işleten Türkiye&apos;de yerleşik lojistik
            şirketlerine yönelik.
          </li>
          <li>
            ✔ Dört destek kalemi var: <strong>kurulum ve işletme
            giderleri</strong> (%50, ağ başına en fazla 300.000.000 TL),{" "}
            <strong>cep depo kira giderleri</strong> (%50, yıllık en fazla
            120.000.000 TL), <strong>tanıtım ve saha ziyareti
            giderleri</strong> (%50, yıllık en fazla 20.000.000 TL) ve{" "}
            <strong>istihdam giderleri</strong> (%50, personel başına aylık
            en fazla 250.000 TL, en fazla 10 kişi).
          </li>
          <li>
            ✔ Ülke genelinde aynı anda <strong>en fazla 8 ağ</strong>{" "}
            desteklenebiliyor; bu da programı son derece seçici kılıyor.
          </li>
          <li>
            ✔ Her ağ en fazla 5 yıl destekleniyor, performansa göre bu süre
            5 yıl daha uzatılabiliyor.
          </li>
          <li>
            ✔ Başvuru süreci üç aşamalı: <strong>ön onay</strong>,{" "}
            <strong>onay</strong> ve fiilen gerçekleşen giderler için{" "}
            <strong>destek başvurusu</strong>. Süreci Ticaret Bakanlığı
            Uluslararası Hizmet Ticareti Genel Müdürlüğü yürütüyor.
          </li>
          <li>
            ✔ Yararlanıcının <strong>Hizmet İhracatçıları Birliği&apos;ne
            üye</strong> olması şart; üyelik YLDA Projesi onay tarihine kadar
            tamamlanabiliyor.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#program-nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. YLDA Programı Nedir, Hangi Karara Dayanıyor?
          </Link>
          <Link href="#destek-kalemleri" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Dört Destek Kalemi ve Üst Limitler
          </Link>
          <Link href="#kimler-basvurabilir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Kimler Yararlanıcı ve İşbirliği Kuruluşu Sayılıyor?
          </Link>
          <Link href="#basvuru-sureci" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Başvuru Süreci: Ön Onaydan Ödemeye
          </Link>
          <Link href="#eski-karar-farki" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Eski 5449 Sayılı Karar ile Farkları
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. PROGRAM NEDİR */}
      <section id="program-nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. YLDA Programı Nedir, Hangi Karara Dayanıyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Yurt Dışı Lojistik Dağıtım Ağı (YLDA), bir Türk lojistik şirketinin
          yurt dışında kurduğu veya işlettiği, merkez depo ile buna bağlı cep
          depolardan oluşan, gümrükleme dahil depoculuk ve taşımacılık
          hizmetlerini uçtan uca yöneten bir ağı ifade ediyor. Programın
          amacı, ihracatçıların uluslararası tedarik ve dağıtım zincirlerine
          daha hızlı ve daha rekabetçi fiyatlarla erişmesini sağlamak,
          böylece önemli pazarlardaki ihracat performansını istikrarlı kılacak
          altyapıyı oluşturmak.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Programın güncel hukuki dayanağı, 26 Şubat 2026 tarihinde
          Cumhurbaşkanı tarafından imzalanan ve 27 Şubat 2026 tarihli, 33181
          sayılı Resmî Gazete&apos;de yayımlanan <strong>10962 sayılı
          &quot;Hizmet İhracatının Tanımlanması, Sınıflandırılması ve Hizmet
          Sektörlerinin Desteklenmesi Hakkında Karar&quot;</strong>. YLDA
          Programı&apos;na ilişkin destek unsurları, Kararın &quot;Yurt dışı
          lojistik dağıtım ağı desteği&quot; başlıklı 35. maddesinde
          düzenleniyor. Uygulama usul ve esasları ise 5 Mart 2026 tarihli
          Bakanlık onayıyla yürürlüğe giren ayrı bir genelgeyle belirlendi.
          Hem Karar hem de genelge, geriye dönük olarak 1 Ocak 2026
          tarihinden itibaren geçerli sayılıyor.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Program yeni değil: 2022&apos;den beri 5449 sayılı Karar
            çerçevesinde yürütülüyordu ve o dönemde ikisi Amerika, üçü Avrupa
            merkezli olmak üzere 5 ağ hayata geçirilmişti. 2026&apos;daki
            düzenleme, programı sıfırdan kurmuyor; destek oranlarını, üst
            limitlerini ve işleyişini güncelleyerek 10962 sayılı Karar
            çatısı altına taşıyor. Aşağıdaki 5. bölümde iki düzenleme
            arasındaki temel farkları karşılaştırıyoruz.
          </p>
        </div>
      </section>

      {/* 2. DESTEK KALEMLERİ */}
      <section id="destek-kalemleri" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Dört Destek Kalemi ve Üst Limitler
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          10962 sayılı Kararın 35. maddesi, destek kapsamına alınan bir YLDA
          için dört ayrı gider kalemi tanımlıyor. Dördünde de destek oranı
          %50; değişen tek şey üst limitler ve giderin türü:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Destek Kalemi</th>
                <th className="p-5">Kapsadığı Giderler</th>
                <th className="p-5">Oran</th>
                <th className="p-5">Üst Limit</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kurulum ve işletme giderleri</td>
                <td className="p-5">İnşaat ve kira, lojistik ekipman, teknik altyapı, yazılım/donanım, bakım-onarım, dekorasyon, 3PL ve destek hizmetleri, ruhsat/izin, belgelendirme, hukuki danışmanlık, sektör/ülke raporu</td>
                <td className="p-5">%50</td>
                <td className="p-5">Ağ başına 300.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Cep depo kira giderleri</td>
                <td className="p-5">Yurt dışında kiralanan cep depolar için kira, komisyon ve hukuki danışmanlık giderleri</td>
                <td className="p-5">%50</td>
                <td className="p-5">Ağ başına yıllık 120.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Tanıtım ve saha ziyareti giderleri</td>
                <td className="p-5">Tanıtım faaliyeti, etkinlik katılımı ve saha ziyareti giderleri (nakliye, stant, tercümanlık, konaklama vb.)</td>
                <td className="p-5">%50</td>
                <td className="p-5">Ağ başına yıllık 20.000.000 TL</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">İstihdam giderleri</td>
                <td className="p-5">Ağda ilk defa istihdam edilen, en fazla 10 personelin brüt ücreti</td>
                <td className="p-5">%50</td>
                <td className="p-5">Personel başına aylık 250.000 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Bu limitler sabit kalmıyor: Kararda yer alan destek üst limitleri,
          her takvim yılı başında 213 sayılı Vergi Usul Kanunu&apos;nun
          mükerrer 298. maddesinin (B) fıkrası uyarınca belirlenen yeniden
          değerleme oranında güncelleniyor ve Bakanlık internet sitesinde ilan
          ediliyor. Bir YLDA en fazla 5 yıl boyunca destekleniyor; Genel
          Müdürlük, ağın performansına göre bu süreyi ek olarak en fazla 5 yıl
          daha uzatabiliyor.
        </p>
        <div className="mt-8 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-8">
          <p className="leading-8 text-gray-700">
            Önemli bir ayrıntı: %50&apos;lik oran sabit değil, performansa
            bağlı olarak değişebiliyor. Destek başlangıcından sonraki ilk üç
            yılın performans puanı ortalaması yeterli bulunmazsa oran
            %40&apos;a düşüyor; takip eden yılda da yetersiz kalırsa %25&apos;e
            iniyor ve bir sonraki yıl hâlâ yetersizse ağ programdan tamamen
            çıkarılıyor. Performansı yeterli bulunan ağlar ise %50 oranıyla
            desteklenmeye devam ediyor. Bu nedenle YLDA, başvuru anında alınan
            sabit bir oran değil, yıllık izlemeye tabi dinamik bir destek
            mekanizması.
          </p>
        </div>
      </section>

      {/* 3. KİMLER BAŞVURABİLİR */}
      <section id="kimler-basvurabilir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Kimler Yararlanıcı ve İşbirliği Kuruluşu Sayılıyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Program, bireysel bir KOBİ desteği gibi işlemiyor; başvuru bir{" "}
          <strong>işbirliği kuruluşu</strong> aracılığıyla yapılıyor ve
          destekten faydalanan şirket <strong>yararlanıcı</strong> olarak
          tanımlanıyor. Kararın 35. maddesinin beşinci fıkrasına göre
          yararlanıcı sayılabilmek için bir şirketin şu şartları birlikte
          sağlaması gerekiyor:
        </p>
        <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-orange-500">
          <li>
            13/1/2011 tarihli ve 6102 sayılı Türk Ticaret Kanunu hükümlerine
            göre Türkiye&apos;de kurulmuş, yerleşik bir şirket olmak.
          </li>
          <li>
            Ağın faaliyet gösterdiği ülkede <strong>gümrükleme dahil
            depoculuk ve taşımacılık hizmetlerinin tamamını</strong> fiilen
            yerine getirmek.
          </li>
          <li>
            Bunun yanı sıra <strong>dağıtım, katma değerli lojistik hizmeti
            veya tedarik zinciri yönetimi</strong> hizmetlerinden en az
            birini sunmak. Katma değerli lojistik hizmeti; paketleme,
            etiketleme, sınıflandırma, konsolidasyon, sipariş hazırlama,
            montaj, tersine lojistik ve gümrük/belge süreçlerine destek gibi
            faaliyetleri kapsıyor.
          </li>
          <li>
            Ağın faaliyet gösterdiği ülkede <strong>en az 5.000 metrekare
            depo alanına veya en az 50 ticari araca</strong> (Karayolları
            Trafik Yönetmeliği&apos;ne göre N2, N3, O3, O4 sınıfı) sahip
            olmak.
          </li>
          <li>
            Destekten yararlanabilmek için <strong>Hizmet İhracatçıları
            Birliği&apos;ne üye olmak</strong> şart; bu üyeliğin YLDA Projesi
            onay tarihine kadar tamamlanması yeterli.
          </li>
        </ul>
        <p className="mt-8 mb-4 leading-8 text-gray-700">
          Başvuru doğrudan yararlanıcı tarafından değil, bir{" "}
          <strong>işbirliği kuruluşu</strong> üzerinden yapılıyor. Kararın
          tanımına göre işbirliği kuruluşu; Türkiye İhracatçılar Meclisi,
          Türkiye Odalar ve Borsalar Birliği, Dış Ekonomik İlişkiler Kurulu,
          ilgili ihracatçı birliği, ticaret ve/veya sanayi odası, sektörde
          faaliyet gösteren dernek, kamu kurumu niteliğindeki meslek
          kuruluşu, meslek birliği veya Genel Müdürlükçe uygun görülen diğer
          kuruluşları kapsıyor. Ayrıca işbirliği kuruluşları tarafından
          kurulan ve bu kuruluşun en az <strong>%51 oranında ortak</strong>{" "}
          olduğu Türk sermayeli şirketler de işbirliği kuruluşu sayılarak
          YLDA Projesi başvurusu yapabiliyor.
        </p>

        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın: YLDA, &quot;Yurt Dışı Birim Desteği&quot; Değil
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            Ticaret Bakanlığı&apos;nın hizmet ve ihracat destekleri içinde
            birbirine benzeyen ama tamamen farklı iki mekanizma var:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-600">
            <li>
              <strong>Yurt Dışı Birim Desteği</strong> (5973 sayılı İhracat
              Destekleri Hakkında Karar kapsamında): herhangi bir ihracatçı
              şirketin yurt dışında açtığı mağaza, ofis, şube veya depo gibi
              birimlerin kira ve kuruluş giderlerine yönelik, görece küçük
              ölçekli ve çok sayıda şirketin yararlanabildiği bir destek.
            </li>
            <li>
              <strong>YLDA Programı</strong> (bu yazının konusu): yalnızca
              5.000 m² depo veya 50 ticari araç ölçeğini aşmış, uçtan uca
              lojistik hizmet sunan şirketlerin kurduğu bütüncül bir dağıtım
              ağına yönelik, ağ başına 300 milyon TL&apos;ye varan çok daha
              büyük ölçekli ve ülke genelinde en fazla 8 ağla sınırlı, seçici
              bir destek.
            </li>
          </ul>
          <p className="mt-4 leading-8 text-gray-700">
            Küçük ölçekli bir e-ihracat deposu veya tek bir yurt dışı showroom
            açmayı planlıyorsanız muhtemelen aradığınız YLDA değil, Yurt Dışı
            Birim Desteği&apos;dir. YLDA, yalnızca gerçekten büyük ölçekli bir
            lojistik altyapısı kuran veya işleten şirketler için anlamlı.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Başvuru öncesinde en sık gözden kaçan nokta, &quot;en az 5.000
            m² depo alanı veya 50 ticari araç&quot; şartının şirketin
            Türkiye&apos;deki büyüklüğüne değil, ağın kurulacağı veya
            kurulu olduğu ülkedeki fiilî kapasiteye göre değerlendirilmesidir.
            Türkiye&apos;de büyük bir filoya sahip olmak tek başına yeterli
            değil; aynı ölçeğin hedef ülkede de sağlanması ve bunun
            belgelenmesi gerekiyor. Ayrıca ağın yalnızca en fazla 8 ağla
            sınırlı ulusal kontenjana tabi olduğu unutulmamalı: başvuru
            şartlarını sağlamak, otomatik olarak destek kapsamına alınmak
            anlamına gelmiyor, proje Genel Müdürlükçe ayrıca değerlendirilip
            onaylanmak zorunda.
          </p>
        </div>
      </section>

      {/* 4. BAŞVURU SÜRECİ */}
      <section id="basvuru-sureci" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Başvuru Süreci: Ön Onaydan Ödemeye
        </h2>
        <p className="mb-10 text-lg leading-9 text-gray-700">
          Programın başvuru dönemi belirli bir çağrı takvimine bağlı değil;
          başvurular sürekli olarak alınıyor ve Genel Müdürlük, proje bazında
          değerlendirme yapıyor. Süreç kabaca beş aşamadan oluşuyor:
        </p>
        <div className="grid gap-5 md:grid-cols-5">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Proje Ön Onay Başvurusu</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">Genel Müdürlük Değerlendirmesi</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">Proje Onay Başvurusu (3 Ay İçinde)</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">Giderlerin Gerçekleştirilmesi</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">5</div>
            <h3 className="text-lg font-bold">Destek Başvurusu ve Ödeme</h3>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            4.1. Ön Onay ve Onay Aşaması
          </h3>
          <p className="leading-8 text-gray-700">
            İşbirliği kuruluşu veya yararlanıcı önce bir <strong>YLDA Proje
            ön onay başvurusu</strong> yapıyor. Genel Müdürlük, kuruluş
            coğrafyasının fiziksel imkanlarını, lojistik kabiliyetlerini,
            Bakanlıkça belirlenen politikalara uygunluğunu ve ihracat
            performansına katkısını değerlendirerek başvuruyu
            sonuçlandırıyor. Ön onay verilen projede, işletici şirketle
            merkez deponun kurulması ve işletilmesine ilişkin hizmet
            sözleşmesi ile kira sözleşmesi veya tapu kaydıyla{" "}
            <strong>üç ay içinde</strong> (Genel Müdürlük uygun görürse üç
            aya kadar uzatılabilir) onay başvurusu yapılması gerekiyor. Ön
            onayı uygun görülmeyen bir başvuru, bildirim tarihinden en erken
            altı ay sonra yeniden yapılabiliyor.
          </p>
        </div>
        <div className="mt-14">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            4.2. İzleme, Değerlendirme ve Destek Başvurusu
          </h3>
          <p className="leading-8 text-gray-700">
            Onay sonrası gerçekleştirilen faaliyetler ve ödemeler destek
            kapsamında değerlendiriliyor. Giderler için destek başvurusu,
            belgenin düzenlenme tarihinden itibaren genel olarak{" "}
            <strong>altı ay içinde</strong> yapılmalı. Ayrıca işbirliği
            kuruluşu veya yararlanıcı, her takvim yılını takip eden yılda en
            geç haziran ayı sonuna kadar &quot;YLDA Finansal Bilgi
            Formu&quot; ve &quot;YLDA Faaliyet Raporu&quot;nu Genel
            Müdürlüğe sunmak zorunda; bu rapor 2. bölümde anlatılan
            performans değerlendirmesinin ve dolayısıyla destek oranının
            temelini oluşturuyor.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Ön onay başvurusundan yıllık izleme raporlarına kadar sürecin
            tamamını birlikte yürütebiliriz.{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              Şirketinizin bu programa uygunluğunu ücretsiz ön analizle
              birlikte değerlendirelim.
            </Link>
          </p>
        </div>
      </section>

      {/* 5. ESKİ KARAR İLE FARKI */}
      <section id="eski-karar-farki" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Eski 5449 Sayılı Karar ile Farkları
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          2022&apos;den beri yürürlükte olan 5449 sayılı Karar, 10962 sayılı
          Kararın yürürlüğe girmesiyle mülga edildi. İki düzenlemenin
          destek yapısı aynı mantıkla çalışsa da üst limitlerde ve oranlarda
          dikkat çekici farklar var:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Destek Kalemi</th>
                <th className="p-5">Eski 5449 Sayılı Karar</th>
                <th className="p-5">Yeni 10962 Sayılı Karar</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kurulum ve işletme</td>
                <td className="p-5">%70, ağ başına 60.000.000 TL</td>
                <td className="p-5">%50, ağ başına 300.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Cep depo kira giderleri</td>
                <td className="p-5">İlk iki yıl %70, sonrası %50; yıllık 24.000.000 TL</td>
                <td className="p-5">%50 sabit; yıllık 120.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Tanıtım giderleri</td>
                <td className="p-5">Yurt dışı %50 (yıllık 3.000.000 TL), yurt içi %50 (yıllık 1.200.000 TL) ayrı ayrı</td>
                <td className="p-5">%50, tek kalemde yıllık 20.000.000 TL</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">İstihdam giderleri</td>
                <td className="p-5">İlk iki yıl %70, sonrası %50; kişi başı yıllık 600.000 TL, ağ başına yıllık 4.800.000 TL</td>
                <td className="p-5">%50 (performansa göre değişken); kişi başı aylık 250.000 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Özetle: destek oranı ilk yıllarda görece düştü (%70&apos;ten
          %50&apos;ye), ama üst limitler katlanarak arttı (kurulum/işletmede
          60 milyon TL&apos;den 300 milyon TL&apos;ye). Bu da programın artık
          daha az sayıda ama çok daha büyük ölçekli lojistik yatırımını
          hedeflediğini gösteriyor. Eski Karar kapsamında desteklenen ve
          halen devam eden ağlar için, kalan süre ve üst limit, eski
          dönemdeki destek tutarları düşülerek yeni Karar hükümlerine göre
          hesaplanıyor.
        </p>
      </section>

      {/* 6. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ağın kurulacağı ülkede fiilen en az 5.000 m² depo veya 50
            ticari araç ölçeğine sahip olmanız gerekiyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ülke genelinde en fazla 8 ağ desteklendiğinden, şartları
            sağlamak tek başına onay garantisi vermiyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Destek oranı sabit değil; yıllık performans raporlarıyla
            %25 ile %50 arasında değişebiliyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ön onaydan sonra merkez depo sözleşmesi için yalnızca üç
            aylık bir süreniz var
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Destekten yararlanmak için Hizmet İhracatçıları Birliği
            üyeliği şart
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ YLDA ile açılan merkez/cep depo konut olarak kullanılamaz,
            fiilen faal olmalı
          </div>
        </div>
      </section>

      {/* 7. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2026/02/20260227-10.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 27 Şubat 2026/33181 - Hizmet İhracatının Tanımlanması, Sınıflandırılması ve Hizmet Sektörlerinin Desteklenmesi Hakkında Karar (Karar Sayısı: 10962)
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr/data/69aac3c6269de14590be9ee7/0. Yurt Dışı Lojistik Dağıtım Ağları Programının Uygulama Usul ve Esaslarına İlişkin Genelge.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı - Yurt Dışı Lojistik Dağıtım Ağları Programının Uygulama Usul ve Esaslarına İlişkin Genelge
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr/destekler/hizmet-sektoru-destekleri/yurt-disi-lojistik-dagitim-aglari-programina-iliskin-genelge-ve-ekleri/destek-unsurlari-basvuru-belgeleri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı - YLDA Programı Destek Unsurları ve Başvuru Belgeleri
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr/destekler/hizmet-sektoru-destekleri/mulga-mevzuat/mulga-5449-sayili-yurt-disi-lojistik-dagitim-aglarinin-desteklenmesi-hakkinda-karar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı - Mülga 5449 Sayılı Yurt Dışı Lojistik Dağıtım Ağlarının Desteklenmesi Hakkında Karar
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              T.C. Ticaret Bakanlığı Resmî Web Sitesi
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Lojistik Yatırımınız İçin Uygunluk Kontrolü
          </h3>
          <p className="leading-8 text-gray-700">
            Yurt dışındaki depo veya dağıtım ağı projenizin YLDA Programı
            kapsamına girip girmediğini, hangi giderlerin desteklenebileceğini
            ve işbirliği kuruluşu sürecinin nasıl işleyeceğini başvuru
            öncesinde birlikte netleştirebiliriz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            İhracatçı birliği üyeliğiniz henüz yoksa, önce{" "}
            <Link href="/blog/ihracatci-birligine-uye-olmak-zorunlu-mu-2026" className="text-orange-600 underline">
              ihracatçı birliği üyeliğine dair rehberimize
            </Link>{" "}
            göz atabilirsiniz.
          </p>
        </div>
      </section>

      {/* 8. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              YLDA Programı&apos;ndan kimler yararlanabilir?
            </h3>
            <p className="leading-8 text-gray-700">
              Türkiye&apos;de 6102 sayılı Türk Ticaret Kanunu&apos;na göre
              kurulmuş, yurt dışında gümrükleme dahil depoculuk ve
              taşımacılık hizmetinin tamamını sunan, ayrıca dağıtım, katma
              değerli lojistik veya tedarik zinciri yönetiminden en az birini
              yerine getiren ve ilgili ülkede en az 5.000 m² depo alanına
              veya en az 50 ticari araca sahip şirketler yararlanıcı olarak
              kabul ediliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              YLDA desteği hibe mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet, geri ödemesiz bir destektir; ancak her bir gider kalemi
              için destek oranı %50 ile sınırlı, kalan kısmı şirket
              karşılıyor. Üstelik oran sabit değil, yıllık performans
              değerlendirmesine göre %25&apos;e kadar düşebiliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Aynı anda kaç YLDA desteklenebiliyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Kararda ülke genelinde aynı anda en fazla 8 lojistik dağıtım
              ağının desteklenebileceği belirtiliyor. Bu sınır, programı
              genel KOBİ desteklerine kıyasla çok daha seçici hale getiriyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              İşbirliği kuruluşu olmadan şirket doğrudan başvurabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır, başvuru bir işbirliği kuruluşu (ihracatçı birliği,
              oda, TİM, TOBB, DEİK gibi) üzerinden yapılıyor. Ancak işbirliği
              kuruluşu tarafından kurulan ve kuruluşun en az %51 oranında
              ortak olduğu Türk sermayeli şirketler de işbirliği kuruluşu
              sayılarak başvuru yapabiliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              YLDA Programı&apos;na başvuru için belirli bir dönem var mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Başvurular belirli bir çağrı dönemine bağlı değil;
              sürekli olarak alınıyor ve Ticaret Bakanlığı her bir projeyi
              ayrı ayrı değerlendiriyor. Bakanlık ayrıca kendi belirlediği
              bölge veya ülkelerde özel çağrılar da açabiliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              YLDA, Yurt Dışı Birim Desteği ile aynı şey mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Yurt Dışı Birim Desteği, herhangi bir ihracatçının
              açtığı mağaza, ofis veya depo gibi birimlere yönelik görece
              küçük ölçekli bir destek. YLDA ise yalnızca 5.000 m² depo veya
              50 ticari araç ölçeğini aşmış, uçtan uca lojistik hizmet sunan
              şirketlerin kurduğu ağlara yönelik, çok daha büyük ölçekli ve
              sayıca sınırlı bir destek.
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
          Yurt Dışı Lojistik Dağıtım Ağları Programı, ihracatçıların çoğunun
          duymadığı ama gerçek ölçekli lojistik yatırımı yapan şirketler için
          son derece cazip bir destek mekanizması. 26 Şubat 2026 tarihli ve
          10962 sayılı Karar ile destek oranı %70&apos;ten %50&apos;ye
          inerken, üst limitler kurulum ve işletme giderlerinde 60 milyon
          TL&apos;den 300 milyon TL&apos;ye kadar yükseldi. Buna karşılık
          ülke genelinde en fazla 8 ağla sınırlı kalan program, hem şartları
          sağlamayı hem de Genel Müdürlük nezdinde güçlü bir proje sunmayı
          gerektiriyor. Yurt dışında kendi deposunu veya dağıtım ağını kuran
          ya da kurmayı planlayan bir lojistik şirketiyseniz, bu desteği
          görmezden gelmeden önce başvuru şartlarınızı ve ağın bulunduğu
          ülkedeki fiilî kapasitenizi dikkatle değerlendirmeniz gerekiyor.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/ihracatci-birligine-uye-olmak-zorunlu-mu-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT DESTEKLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">İhracatçı Birliğine Üye Olmak Zorunlu mu?</h3>
          </Link>
          <Link
            href="/blog/ticaret-bakanligi-ihracat-destekleri-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TİCARET BAKANLIĞI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Ticaret Bakanlığı İhracat Destekleri 2026</h3>
          </Link>
          <Link
            href="/blog/turk-eximbank-ihracat-kredisi-ve-alacak-sigortasi-rehberi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT FİNANSMANI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Türk Eximbank İhracat Kredisi ve Alacak Sigortası Rehberi</h3>
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"YLDA Programı'ndan kimler yararlanabilir?","acceptedAnswer":{"@type":"Answer","text":"Türkiye'de 6102 sayılı Türk Ticaret Kanunu'na göre kurulmuş, yurt dışında gümrükleme dahil depoculuk ve taşımacılık hizmetinin tamamını sunan, ayrıca dağıtım, katma değerli lojistik veya tedarik zinciri yönetiminden en az birini yerine getiren ve ilgili ülkede en az 5.000 m² depo alanına veya en az 50 ticari araca sahip şirketler yararlanıcı olarak kabul ediliyor."}},{"@type":"Question","name":"YLDA desteği hibe mi?","acceptedAnswer":{"@type":"Answer","text":"Evet, geri ödemesiz bir destektir; ancak her bir gider kalemi için destek oranı %50 ile sınırlı, kalan kısmı şirket karşılıyor. Üstelik oran sabit değil, yıllık performans değerlendirmesine göre %25'e kadar düşebiliyor."}},{"@type":"Question","name":"Aynı anda kaç YLDA desteklenebiliyor?","acceptedAnswer":{"@type":"Answer","text":"Kararda ülke genelinde aynı anda en fazla 8 lojistik dağıtım ağının desteklenebileceği belirtiliyor. Bu sınır, programı genel KOBİ desteklerine kıyasla çok daha seçici hale getiriyor."}},{"@type":"Question","name":"İşbirliği kuruluşu olmadan şirket doğrudan başvurabilir mi?","acceptedAnswer":{"@type":"Answer","text":"Hayır, başvuru bir işbirliği kuruluşu (ihracatçı birliği, oda, TİM, TOBB, DEİK gibi) üzerinden yapılıyor. Ancak işbirliği kuruluşu tarafından kurulan ve kuruluşun en az %51 oranında ortak olduğu Türk sermayeli şirketler de işbirliği kuruluşu sayılarak başvuru yapabiliyor."}},{"@type":"Question","name":"YLDA Programı'na başvuru için belirli bir dönem var mı?","acceptedAnswer":{"@type":"Answer","text":"Hayır. Başvurular belirli bir çağrı dönemine bağlı değil; sürekli olarak alınıyor ve Ticaret Bakanlığı her bir projeyi ayrı ayrı değerlendiriyor. Bakanlık ayrıca kendi belirlediği bölge veya ülkelerde özel çağrılar da açabiliyor."}},{"@type":"Question","name":"YLDA, Yurt Dışı Birim Desteği ile aynı şey mi?","acceptedAnswer":{"@type":"Answer","text":"Hayır. Yurt Dışı Birim Desteği, herhangi bir ihracatçının açtığı mağaza, ofis veya depo gibi birimlere yönelik görece küçük ölçekli bir destek. YLDA ise yalnızca 5.000 m² depo veya 50 ticari araç ölçeğini aşmış, uçtan uca lojistik hizmet sunan şirketlerin kurduğu ağlara yönelik, çok daha büyük ölçekli ve sayıca sınırlı bir destek."}}]}) }}
      />
    </BlogLayout>
  );
}
