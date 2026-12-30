import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "İklim Kanunu İdari Para Cezaları 2027: Emisyon Raporu ve ETS Cezaları | Koray Akdağ",
  description:
    "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın 30 Aralık 2026 tarihli ve 33476 sayılı Resmî Gazete'de yayımladığı 2027/1 sayılı tebliğle, 7552 sayılı İklim Kanunu'nun 14. maddesindeki idari para cezaları 2027 için yüzde 27,83 artırıldı. Doğrulanmış emisyon raporunu süresinde sunmamanın cezası, Emisyon Ticaret Sistemi'ne (ETS) kimlerin dahil olduğu ve 2027 takvimiyle güncel rehber.",
  keywords: [
    "iklim kanunu idari para cezaları 2027",
    "7552 sayılı kanun madde 14",
    "emisyon ticaret sistemi cezaları",
    "doğrulanmış emisyon raporu cezası",
    "ETS kapsamı kimler giriyor",
    "sera gazı emisyon izni",
    "iklim değişikliği başkanlığı",
    "karbon piyasası kurulu",
    "pilot dönem iklim kanunu",
    "2027 yeniden değerleme oranı iklim kanunu",
  ],
  alternates: {
    canonical:
      "/blog/iklim-kanunu-idari-para-cezalari-2027-emisyon-raporu",
  },
};

export default function IklimKanunuIdariParaCezalari2027Page() {
  return (
    <BlogLayout
      title="Emisyon Raporunuzu Zamanında Vermezseniz Ne Olur? İklim Kanunu'nda 2027 İdari Para Cezaları Açıklandı"
      description="Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın 30 Aralık 2026 tarihli ve 33476 sayılı Resmî Gazete'de yayımladığı 2027/1 sayılı tebliğle, 7552 sayılı İklim Kanunu'nun 14. maddesindeki idari para cezaları 2027 için yüzde 27,83 artırıldı. Emisyon Ticaret Sistemi'ne (ETS) kimlerin girdiği, raporlama takvimi ve şirketlerin dikkat etmesi gerekenlerle güncel rehber."
      category="SÜRDÜRÜLEBİLİRLİK • İKLİM KANUNU İDARİ PARA CEZALARI • 2027"
      date="Aralık 2026"
      readTime="12 Dakika"
      coverImage="https://images.unsplash.com/photo-1757266706012-9dcf5e1626c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      slug="iklim-kanunu-idari-para-cezalari-2027-emisyon-raporu"
      ctaHeading="Şirketinizin İklim Kanunu ve ETS Uyumunu Birlikte Değerlendirelim"
      ctaText="Tesisinizin Emisyon Ticaret Sistemi (ETS) kapsamına girip girmediğini, izleme-raporlama-doğrulama (MRV) yükümlülüğünüzü ve sürdürülebilirlik raporlama hazırlığınızı birlikte değerlendirelim; ayrı bir yerel danışman aramanıza gerek kalmadan."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Türkiye&apos;nin ilk iklim kanunu olan 7552 sayılı İklim Kanunu, yürürlüğe
        girdiği 9 Temmuz 2025&apos;ten bu yana sanayi şirketleri için yeni bir
        yükümlülükler zinciri oluşturdu: emisyon izni, izleme planı,
        doğrulanmış emisyon raporu ve Emisyon Ticaret Sistemi&apos;ne (ETS)
        tahsisat teslimi. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı,
        30 Aralık 2026 tarihli ve 33476 sayılı Resmî Gazete&apos;de yayımladığı
        2027/1 sayılı tebliğle, bu yükümlülüklere uymayanlara kesilecek idari
        para cezalarını 2027 yılı için güncelledi. Bu yazıda tebliğin güncel
        tutarlarını, kanunun kimleri kapsadığını ve bir sanayi tesisinin 2027
        takviminde nelere dikkat etmesi gerektiğini resmî kaynaklara dayanarak
        anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ 7552 sayılı İklim Kanunu madde 14&apos;teki idari para cezaları,
            2026&apos;nın yeniden değerleme oranı olan <strong>%27,83</strong>{" "}
            esas alınarak 1 Ocak 2027&apos;den itibaren güncellendi.
          </li>
          <li>
            ✔ Doğrulanmış sera gazı emisyon raporunu süresinde sunmamanın
            cezası 802.069 TL ile 8.020.693 TL arasına, Emisyon Ticaret
            Sistemi (ETS) kapsamındaki tesislerde bu tutar iki katına çıktı.
          </li>
          <li>
            ✔ Doğrulanmış raporu olmadan emisyon izni almadan faaliyet
            göstermenin cezası 1.604.138 TL ile 16.041.386 TL arasında.
          </li>
          <li>
            ✔ Her bir fiil için uygulanacak ceza üst sınırı (tavan)
            80.206.933 TL&apos;ye yükseldi.
          </li>
          <li>
            ✔ ETS&apos;nin pilot dönemi (2026-2027) şu an yalnızca elektrik
            üretimi, çimento, demir-çelik, alüminyum ve gübre sektörlerini
            kapsıyor; ama izleme-raporlama-doğrulama (MRV) yükümlülüğü daha
            geniş bir tesis grubunu ilgilendiriyor.
          </li>
          <li>
            ✔ Pilot dönemde yükümlülük ihlallerine kesilen cezalarda geçici
            madde 1 uyarınca %80 indirim uygulanıyor.
          </li>
          <li>
            ✔ 2026 yılına ait doğrulanmış emisyon raporunun son teslim tarihi
            30 Nisan 2027.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#nereden" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Bu Artış Nereden Geliyor?
          </Link>
          <Link href="#tutarlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. 2027 Yılı Ceza Tutarları
          </Link>
          <Link href="#kapsam" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. ETS&apos;ye Kimler Giriyor?
          </Link>
          <Link href="#takvim" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. 2027 Takvimi: İzleme Planından Rapor Teslimine
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Karıştırmayın: MRV Yükümlülüğü mü, ETS&apos;ye Girmek mi?
          </Link>
          <Link href="#kimler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Kimler Risk Altında?
          </Link>
          <Link href="#kontrol" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. 2027 Başı Kontrol Listesi
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            10. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. NEREDEN GELİYOR */}
      <section id="nereden" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Bu Artış Nereden Geliyor?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          7552 sayılı İklim Kanunu&apos;nun 14. maddesi, kanuna aykırı
          davranışlar için uygulanacak idari para cezalarını tek tek sayıyor.
          Ancak kanun metni bu cezaları sabit bir rakam olarak vermiyor. 5326
          sayılı Kabahatler Kanunu&apos;nun 17. maddesinin yedinci fıkrası,
          idari para cezalarının her takvim yılı başında bir önceki yıl için
          Vergi Usul Kanunu&apos;na göre belirlenen yeniden değerleme
          oranında artırılacağını öngörür. Bu nedenle Bakanlık, her yıl sonunda
          o yıl açıklanan yeniden değerleme oranını uygulayarak gelecek
          yılın ceza tutarlarını içeren bir tebliğ yayımlıyor. 2027 için esas
          alınan oran, Kasım 2026&apos;da{" "}
          <Link
            href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
            className="text-orange-600 underline"
          >
            TÜİK verileriyle açıklanan %27,83
          </Link>{" "}
          yeniden değerleme oranı; aynı oran bu yıl{" "}
          <Link
            href="/blog/cevre-kanunu-idari-para-cezalari-2027"
            className="text-orange-600 underline"
          >
            Çevre Kanunu
          </Link>
          , TTK ve gümrük cezalarında da uygulandı.
        </p>
        <div className="my-10 rounded-2xl border border-blue-200 bg-blue-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-[#071A2F]">
            📌 Tebliğin Künyesi
          </h3>
          <ul className="space-y-4 text-lg text-gray-700">
            <li>✔ Yayımlayan: Çevre, Şehircilik ve İklim Değişikliği Bakanlığı (İklim Değişikliği Başkanlığı)</li>
            <li>✔ Yayım tarihi: 30 Aralık 2026, Resmî Gazete Sayı: 33476</li>
            <li>✔ Tam adı: &quot;7552 Sayılı İklim Kanunu Uyarınca Uygulanacak İdari Para Cezalarına İlişkin Tebliğ (2027/1)&quot;</li>
            <li>✔ Yürürlük: 1 Ocak 2027 - 31 Aralık 2027</li>
            <li>✔ Dayanak: İklim Kanunu madde 14, Türkiye Emisyon Ticaret Sistemi Yönetmeliği madde 35, Kabahatler Kanunu madde 17/7 ve VUK mükerrer 298&apos;deki %27,83 yeniden değerleme oranı</li>
          </ul>
        </div>
      </section>

      {/* 2. TUTARLAR */}
      <section id="tutarlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. 2027 Yılı Ceza Tutarları
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Tebliğ, madde 14&apos;teki fıkra ve bentlerin her biri için ayrı bir
          tutar belirliyor. Aşağıdaki tablo, sanayi tesislerini en çok
          ilgilendiren kalemlerde kanunun öngördüğü esas tutarla 2027&apos;de
          uygulanacak güncel tutarı karşılaştırıyor.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Madde 14 Fıkrası</th>
                <th className="p-4">İhlal</th>
                <th className="p-4">Kanundaki Tutar</th>
                <th className="p-4">2027 Tutarı</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">1/a</td>
                <td className="p-4">Doğrulanmış emisyon raporunu süresinde sunmamak (ETS kapsamındaysa iki katı)</td>
                <td className="p-4">500.000 - 5.000.000 TL</td>
                <td className="p-4 font-bold text-orange-600">802.069 - 8.020.693 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">4/b(1)</td>
                <td className="p-4">Doğrulanmış raporu olan işletmenin izinsiz/süresi geçmiş izinle faaliyeti (ton CO2e başına)</td>
                <td className="p-4">5 TL / ton</td>
                <td className="p-4 font-bold text-orange-600">8,02 TL / ton</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">4/b(2)</td>
                <td className="p-4">Doğrulanmış raporu olmayan işletmenin izinsiz faaliyeti</td>
                <td className="p-4">1.000.000 - 10.000.000 TL</td>
                <td className="p-4 font-bold text-orange-600">1.604.138 - 16.041.386 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">2/a</td>
                <td className="p-4">Ozon tabakasını inceltici madde kullanma/ithalat/ticaret/piyasaya arz</td>
                <td className="p-4">2.500.000 TL</td>
                <td className="p-4 font-bold text-orange-600">4.010.346 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">3/a</td>
                <td className="p-4">Florlu sera gazı kullanma/ticaret/piyasaya arz (3-6 ay HFC kontrol belgesi verilmemesiyle birlikte)</td>
                <td className="p-4">2.500.000 TL</td>
                <td className="p-4 font-bold text-orange-600">4.010.346 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">3/b</td>
                <td className="p-4">Kotasız veya kota aşımıyla hidroflorokarbon ithalatı</td>
                <td className="p-4">1.000.000 TL</td>
                <td className="p-4 font-bold text-orange-600">1.604.138 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">2/b, 2/c, 3/c, 3/ç, 3/d, 5</td>
                <td className="p-4">Etiketleme, bildirim/veri tabanı, ekipmana müdahale ve karbon kredisi kayıt ihlalleri</td>
                <td className="p-4">120.000 - 250.000 TL</td>
                <td className="p-4 font-bold text-orange-600">192.496 - 401.034 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">6</td>
                <td className="p-4">Bilgi, belge veya veri verme yükümlülüğünü yerine getirmemek ya da yanıltıcı beyanda bulunmak</td>
                <td className="p-4">170.000 TL</td>
                <td className="p-4 font-bold text-orange-600">272.703 TL</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">11</td>
                <td className="p-4">Her bir fiil için ceza üst sınırı (tavan)</td>
                <td className="p-4">50.000.000 TL</td>
                <td className="p-4 font-bold text-red-600">80.206.933 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          Not: Tutarlar, 30 Aralık 2026 tarihli ve 33476 sayılı Resmî
          Gazete&apos;de yayımlanan 2027/1 sayılı tebliğe dayanır.
          Tahsisatını süresinde veya yeterli miktarda teslim etmeyenlere ise
          sabit bir tutar değil, eksik kalan her tahsisat için ilgili
          dönemdeki ortalama tahsisat fiyatının iki katı üzerinden nispi ceza
          uygulanıyor. Ayrıca aynı tebliğ, Türkiye Emisyon Ticaret Sistemi
          Yönetmeliği madde 35&apos;teki izleme-raporlama ihlalleri için
          gecikme süresine göre kademeli, 802.069 TL ile 16.041.386 TL
          arasında değişen ayrı bir ceza skalası daha içeriyor; bir tesisin
          hangi kademeye gireceği tebliğ ekindeki tabloya göre belirleniyor.
        </p>
      </section>

      {/* 3. KAPSAM */}
      <section id="kapsam" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. ETS&apos;ye Kimler Giriyor?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Türkiye Emisyon Ticaret Sistemi Yönetmeliği (27 Ağustos 2026 tarihli
          ve 33353 sayılı Resmî Gazete), sera gazı emisyonu yaratan
          faaliyetleri iki ayrı katmanda ele alıyor. Birinci katman, Ek-1
          listesindeki bir faaliyeti belirli bir eşiğin üzerinde yürüten her
          tesisin emisyonlarını izleme, raporlama ve doğrulama (MRV)
          yükümlülüğü; bu yükümlülük tesisin ETS&apos;ye girip girmediğinden
          bağımsız olarak doğuyor. İkinci katman ise asıl Emisyon Ticaret
          Sistemi: yıllık emisyonu, kurulu kapasiteye göre ihtiyatlı şekilde
          hesaplandığında 50.000 ton CO2 eşdeğerini aşan B ve C kategorisi
          tesisler bu sisteme dahil oluyor.
        </p>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Sistemin pilot dönemi 2026-2027&apos;yi kapsıyor ve bu dönemde
          kapsam henüz dar: yalnızca elektrik üretimi, çimento, demir-çelik,
          alüminyum ve gübre sektörlerindeki tesisler ETS&apos;ye tabi.
          Ar-Ge tesis bölümleri, yalnızca biyokütle kullanan tesisler ve
          askeri unsurlar tamamen kapsam dışında; okul, üniversite, hastane
          gibi tesisler ise yürüttükleri faaliyetle sınırlı olarak ETS
          dışında tutuluyor ama izleme-raporlama yükümlülükleri sürüyor.
          Doğal gaz ve ham petrol iletim/depolama faaliyetleri ise birinci
          uygulama dönemi sonuna kadar (2028&apos;e kadar) ETS dışında.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Sera gazı emisyonuna neden olan faaliyeti yürüten işletmelerin
            İklim Değişikliği Başkanlığı&apos;ndan sera gazı emisyon izni
            alması zorunlu. Kanunun yürürlüğe girdiği 9 Temmuz 2025&apos;ten
            itibaren üç yıllık bir geçiş süresi tanınmış durumda, yani izin
            alma zorunluluğu en geç 9 Temmuz 2028&apos;de doluyor; Karbon
            Piyasası Kurulu kararıyla bu süre iki yıla kadar uzatılabiliyor.
            İzin başvurusu elektronik ortamda yapılıyor, inceleme süresi en
            fazla 60 gün; izin beş yıl geçerli oluyor.
          </p>
        </div>
      </section>

      {/* 4. TAKVİM */}
      <section id="takvim" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. 2027 Takvimi: İzleme Planından Rapor Teslimine
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kapsamdaki bir tesisin önündeki yükümlülükler, tek bir tarihe değil
          birbirini izleyen bir takvime yayılıyor.
        </p>
        <div className="space-y-5">
          <div className="flex gap-5 rounded-xl border p-6 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">1</div>
            <div>
              <h3 className="text-lg font-bold text-[#071A2F]">İzleme Planının Onaya Gönderilmesi</h3>
              <p className="mt-1 text-gray-700">İzlemenin başlayacağı tarihten en az altı ay önce, emisyonların nasıl ölçüleceğini belgeleyen izleme planı Başkanlığın onayına sunulmalı.</p>
            </div>
          </div>
          <div className="flex gap-5 rounded-xl border p-6 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">2</div>
            <div>
              <h3 className="text-lg font-bold text-[#071A2F]">İzleme Metodolojisi Planı (İMP) - 27 Ocak 2027</h3>
              <p className="mt-1 text-gray-700">Ücretsiz tahsisat hesabına esas faaliyet seviyelerinin nasıl izleneceğini gösteren İMP için, pilot dönemdeki tesislere tanınan ek süre 27 Ocak 2027&apos;de doluyor.</p>
            </div>
          </div>
          <div className="flex gap-5 rounded-xl border p-6 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">3</div>
            <div>
              <h3 className="text-lg font-bold text-[#071A2F]">2026 Yılı Doğrulanmış Emisyon Raporu - 30 Nisan 2027</h3>
              <p className="mt-1 text-gray-700">Her yıl olduğu gibi, bir önceki yılın doğrulanmış sera gazı emisyon raporu 30 Nisan&apos;a kadar sunulmalı; doğrulayıcı MEDAS üzerinden atanıyor.</p>
            </div>
          </div>
          <div className="flex gap-5 rounded-xl border p-6 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">4</div>
            <div>
              <h3 className="text-lg font-bold text-[#071A2F]">Elektrik Tesislerinde Geçmiş Yıl Raporları - 30 Haziran 2027</h3>
              <p className="mt-1 text-gray-700">Elektrik üretim tesisleri, 2023, 2024 ve 2025 yıllarına ait emisyon raporlarını da 30 Haziran 2027&apos;ye kadar tamamlamak zorunda.</p>
            </div>
          </div>
          <div className="flex gap-5 rounded-xl border p-6 shadow-sm">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">5</div>
            <div>
              <h3 className="text-lg font-bold text-[#071A2F]">2027 Emisyonu İçin Tahsisat Teslimi - Kasım 2028</h3>
              <p className="mt-1 text-gray-700">Pilot dönemde 2026 emisyonları için teslim yükümlülüğü yok; ancak 2027 emisyonuna karşılık gelen tahsisatın, doğrulanmış rapor esas alınarak 2028 Kasım ayının son iş gününe kadar teslim edilmesi gerekiyor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Karıştırmayın: MRV Yükümlülüğü mü, ETS&apos;ye Girmek mi?
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ İki Ayrı Yükümlülük, Tek Bir Tesis İkisine de Tabi Olabilir
          </h3>
          <p className="leading-8 text-gray-700">
            Sahada en çok karıştırılan nokta burası. <strong>İzleme,
            raporlama ve doğrulama (MRV) yükümlülüğü</strong>, Ek-1
            listesindeki bir faaliyeti eşiğin üzerinde yürüten her tesis
            için geçerli; tesisin fiilen ETS&apos;ye dahil olup olmadığına
            bakılmaksızın doğuyor. <strong>Emisyon Ticaret Sistemi&apos;ne
            (ETS) girmek</strong> ise ayrı bir eşiğe bağlı: yalnızca B ve C
            kategorisindeki, yıllık emisyonu 50.000 ton CO2 eşdeğerini aşan
            ve pilot dönemde kapsamdaki beş sektörden birinde faaliyet
            gösteren tesisler buraya giriyor. Yani bir tesis emisyon raporu
            hazırlamak ve sunmakla yükümlü olabilir, ama tahsisat teslim
            etme yükümlülüğü olmayabilir. Buna karşılık rapor hiç
            sunulmazsa, tesisin ETS&apos;ye girip girmediğine bakılmaksızın
            madde 14/1-a&apos;daki ceza devreye giriyor; ETS kapsamındaki
            tesislerde bu ceza ayrıca iki katına çıkıyor.
          </p>
        </div>
      </section>

      {/* 6. KİMLER RİSK ALTINDA */}
      <section id="kimler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Kimler Risk Altında?
        </h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-orange-700">
              ⚠️ Yüksek Risk Grubu
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Elektrik üretimi, çimento, demir-çelik, alüminyum veya gübre sektöründe, yıllık emisyonu 50.000 ton CO2 eşdeğerini aşan tesisler</li>
              <li>✔ Ek-1 kapsamında bir faaliyeti yürütüp henüz izleme planı onaylatmamış veya doğrulayıcı ataması yapmamış işletmeler</li>
              <li>✔ 2026 yılı doğrulanmış emisyon raporunu 30 Nisan 2027&apos;ye kadar hazırlama sürecini henüz başlatmamış tesisler</li>
              <li>✔ Hidroflorokarbon (HFC) veya ozon tabakasını inceltici madde ithal eden, kullanan veya ticaretini yapan şirketler</li>
              <li>✔ Elektrik üretim tesisleri arasında 2023-2025 dönemine ait geçmiş emisyon raporlarını henüz tamamlamayanlar</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-green-700">
              ✅ Düşük Risk Grubu
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ İzleme planını onaylatmış ve doğrulayıcı süreci düzenli işleyen tesisler</li>
              <li>✔ Emisyon raporlarını her yıl 30 Nisan&apos;dan önce tamamlayan işletmeler</li>
              <li>✔ Sera gazı emisyon izni başvurusunu geçiş süresi dolmadan tamamlamış tesisler</li>
              <li>✔ Ek-1 kapsamı dışında kalan veya kapasitesi 50.000 ton CO2 eşdeğeri eşiğinin altında olan küçük ölçekli işletmeler</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. KONTROL LİSTESİ + UZMAN NOTU */}
      <section id="kontrol" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. 2027 Başı Kontrol Listesi
        </h2>
        <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-5">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">📋</div>
            <h3 className="text-lg font-bold">1. Kapsam Tespiti</h3>
            <p className="mt-2 text-sm text-gray-600">Tesisinizin Ek-1 faaliyeti yürütüp yürütmediğini ve 50.000 ton eşiğini aşıp aşmadığını netleştirin</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">📝</div>
            <h3 className="text-lg font-bold">2. İzleme Planı</h3>
            <p className="mt-2 text-sm text-gray-600">İzleme planınızın onaylı olduğunu ve İMP süresinin 27 Ocak 2027&apos;yi geçmediğini kontrol edin</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">✅</div>
            <h3 className="text-lg font-bold">3. Doğrulayıcı</h3>
            <p className="mt-2 text-sm text-gray-600">MEDAS üzerinden doğrulayıcı atamasının 30 Nisan 2027&apos;den önce tamamlanacağından emin olun</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">🪪</div>
            <h3 className="text-lg font-bold">4. Emisyon İzni</h3>
            <p className="mt-2 text-sm text-gray-600">Geçiş süresi dolmadan sera gazı emisyon izni başvurunuzu hazırlamaya başlayın</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">🗂️</div>
            <h3 className="text-lg font-bold">5. Kayıt Saklama</h3>
            <p className="mt-2 text-sm text-gray-600">İzleme ve raporlamaya ilişkin tüm verilerin en az 10 yıl saklandığından emin olun</p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Şirketlerin en sık karıştırdığı nokta, pilot dönem indiriminin
            cezaları otomatik olarak sembolik seviyeye çektiğini düşünmek.
            Geçici madde 1&apos;deki %80 indirim yalnızca pilot dönemde
            (2026-2027) kanundaki yükümlülüklerin yerine getirilmemesinden
            kaynaklanan cezalara uygulanıyor; bu, tebliğdeki tam tutarın
            hiç kesilmeyeceği anlamına gelmiyor, yalnızca kesilen cezanın
            yüzde 20&apos;sinin tahsil edileceği anlamına geliyor. Ayrıca bu
            indirim bir muafiyet değil, Bakanlık&apos;ın takdirine değil
            kanun metnine dayanan bir hesaplama kuralı; dolayısıyla
            yükümlülüğü hiç yerine getirmemeyi göze almak yerine, izleme
            planı ve doğrulayıcı sürecini zamanında tamamlamak her zaman
            daha düşük maliyetli kalıyor.
          </p>
        </div>
      </section>

      {/* 8. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Tutarlar 1 Ocak 2027&apos;den itibaren geçerli; 2026 içindeki ihlaller için 2026 tutarları uygulanır
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Madde 14/9 uyarınca aynı fiilin üç yıl içinde tekrarında ceza ilk tekrarda bir kat, sonraki tekrarlarda iki kat artırılıyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Bakanlık, madde 14/10 uyarınca bir defaya mahsus ve bir yılı geçmeyen düzeltme süresi verebiliyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Fiil aynı zamanda suç oluşturuyorsa Türk Ceza Kanunu hükümleri saklı tutuluyor (madde 14/8)
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Cezaya karşı idare mahkemesinde dava açma süresi tebliğden itibaren 60 gün; dava, tahsili kendiliğinden durdurmuyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ İklim Kanunu uyumunuzu, TSRS ve sürdürülebilirlik raporlama hazırlığınızla birlikte, ayrı bir yerel danışman aramadan mevcut danışmanlık ilişkinizle değerlendirebilirsiniz
          </div>
        </div>
      </section>

      {/* 9. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261230-6.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              7552 Sayılı İklim Kanunu Uyarınca Uygulanacak İdari Para Cezalarına İlişkin Tebliğ (2027/1), 30 Aralık 2026 tarihli ve 33476 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2025/07/20250709.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              7552 Sayılı İklim Kanunu, 9 Temmuz 2025 tarihli ve 32951 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://resmigazete.gov.tr/eskiler/2026/08/20260827-7.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Türkiye Emisyon Ticaret Sistemi Yönetmeliği, 27 Ağustos 2026 tarihli ve 33353 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2025/12/20251227-11.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              7552 Sayılı İklim Kanunu Uyarınca Verilecek İdari Para Cezalarına İlişkin Tebliğ (2026/1), 27 Aralık 2025 tarihli ve 33120 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://iklim.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              İklim Değişikliği Başkanlığı
            </a>
          </li>
        </ul>
      </section>

      {/* 10. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              İklim Kanunu idari para cezaları neden her yıl artıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              5326 sayılı Kabahatler Kanunu&apos;nun 17. maddesinin yedinci
              fıkrası, idari para cezalarının her takvim yılı başında bir
              önceki yıl için belirlenen yeniden değerleme oranında
              artırılmasını öngörür. 2027 tutarları, 2026 için açıklanan
              %27,83 oranına göre hesaplanmıştır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Doğrulanmış emisyon raporumu geç verirsem ne kadar ceza öderim?
            </h3>
            <p className="leading-8 text-gray-700">
              2027&apos;de bu ihlalin cezası 802.069 TL ile 8.020.693 TL
              arasında belirleniyor. Tesisiniz Emisyon Ticaret
              Sistemi&apos;ne (ETS) tabi ise bu tutar iki katına çıkıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Şirketimin Emisyon Ticaret Sistemi&apos;ne (ETS) girip girmediğini nasıl anlarım?
            </h3>
            <p className="leading-8 text-gray-700">
              Türkiye Emisyon Ticaret Sistemi Yönetmeliği&apos;nin Ek-1
              listesindeki bir faaliyeti yürütüyor ve yıllık emisyonunuz
              (kurulu kapasiteye göre ihtiyatlı hesaplandığında) 50.000 ton
              CO2 eşdeğerini aşıyorsa B veya C kategorisine giriyor
              olabilirsiniz. Pilot dönemde (2026-2027) ETS kapsamı yalnızca
              elektrik üretimi, çimento, demir-çelik, alüminyum ve gübre
              sektörleriyle sınırlı.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              ETS kapsamında olmayan bir tesis de ceza riskiyle karşılaşabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. İzleme, raporlama ve doğrulama (MRV) yükümlülüğü,
              Ek-1&apos;deki bir faaliyeti eşiğin üzerinde yürüten her
              tesis için geçerli; tesisin fiilen ETS&apos;ye dahil olup
              olmamasından bağımsız olarak doğuyor. Rapor hiç sunulmazsa
              madde 14/1-a&apos;daki ceza uygulanır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Pilot dönemde kesilen cezalarda gerçekten indirim var mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet, İklim Kanunu geçici madde 1 uyarınca 2026-2027 pilot
              döneminde kanundaki yükümlülüklerin yerine getirilmemesinden
              kaynaklanan cezalara %80 indirim uygulanıyor. Bu, tam tutarın
              hiç kesilmeyeceği anlamına gelmiyor; kesilen cezanın yüzde
              20&apos;si tahsil ediliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              2026 yılı emisyon raporumu ne zamana kadar vermeliyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Doğrulanmış 2026 yılı sera gazı emisyon raporunun son teslim
              tarihi 30 Nisan 2027. Elektrik üretim tesisleri ayrıca 2023,
              2024 ve 2025 yıllarına ait geçmiş raporlarını 30 Haziran
              2027&apos;ye kadar tamamlamak zorunda.
            </p>
          </div>
        </div>
      </section>

      {/* SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Sonuç
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          İklim Kanunu, Türkiye&apos;deki sanayi tesisleri için henüz çok
          yeni ve pilot dönemde dar kapsamlı bir yükümlülükler zinciri
          oluşturuyor olsa da, idari para cezaları zaten tam ölçekte
          işliyor. 2027&apos;de en düşük ceza kalemleri yüz binlerce lira
          seviyesindeyken, emisyon izni olmadan faaliyet gösterme ve rapor
          hiç sunmama gibi ağır ihlallerde ceza on altı milyon liraya,
          tavan sınırında ise seksen milyon liranın üzerine çıkabiliyor.
        </p>
        <p className="text-lg leading-9 text-gray-700">
          Bu riskten kaçınmanın yolu karmaşık değil: tesisinizin Ek-1
          kapsamına girip girmediğini netleştirmek, izleme planınızı
          zamanında onaylatmak ve doğrulanmış emisyon raporunuzu her yıl
          30 Nisan&apos;dan önce tamamlamak büyük ölçüde yeterli. 2027&apos;ye
          girerken bu adımları bir kez gözden geçirmek, hem gereksiz bir
          cezayı hem de ETS uyumunda geriden gelmenin getireceği rekabet
          dezavantajını önemli ölçüde azaltıyor.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/cevre-kanunu-idari-para-cezalari-2027"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SÜRDÜRÜLEBİLİRLİK • ÇEVRE KANUNU İDARİ PARA CEZALARI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Çevre Kanunu Cezaları Yüzde 27,83 Arttı</h3>
          </Link>
          <Link
            href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • YENİDEN DEĞERLEME ORANI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">2027 Yeniden Değerleme Oranı %27,83 Oldu</h3>
          </Link>
          <Link
            href="/blog/tsrs-surdurulebilirlik-raporlama-zorunlulugu-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SÜRDÜRÜLEBİLİRLİK • TSRS • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">TSRS Sürdürülebilirlik Raporlama Zorunluluğu</h3>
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
                name: "İklim Kanunu idari para cezaları neden her yıl artıyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "5326 sayılı Kabahatler Kanunu'nun 17. maddesinin yedinci fıkrası, idari para cezalarının her takvim yılı başında bir önceki yıl için belirlenen yeniden değerleme oranında artırılmasını öngörür. 2027 tutarları, 2026 için açıklanan %27,83 oranına göre hesaplanmıştır.",
                },
              },
              {
                "@type": "Question",
                name: "Doğrulanmış emisyon raporumu geç verirsem ne kadar ceza öderim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "2027'de bu ihlalin cezası 802.069 TL ile 8.020.693 TL arasında belirleniyor. Tesisiniz Emisyon Ticaret Sistemi'ne (ETS) tabi ise bu tutar iki katına çıkıyor.",
                },
              },
              {
                "@type": "Question",
                name: "Şirketimin Emisyon Ticaret Sistemi'ne (ETS) girip girmediğini nasıl anlarım?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Türkiye Emisyon Ticaret Sistemi Yönetmeliği'nin Ek-1 listesindeki bir faaliyeti yürütüyor ve yıllık emisyonunuz (kurulu kapasiteye göre ihtiyatlı hesaplandığında) 50.000 ton CO2 eşdeğerini aşıyorsa B veya C kategorisine giriyor olabilirsiniz. Pilot dönemde (2026-2027) ETS kapsamı yalnızca elektrik üretimi, çimento, demir-çelik, alüminyum ve gübre sektörleriyle sınırlı.",
                },
              },
              {
                "@type": "Question",
                name: "ETS kapsamında olmayan bir tesis de ceza riskiyle karşılaşabilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet. İzleme, raporlama ve doğrulama (MRV) yükümlülüğü, Ek-1'deki bir faaliyeti eşiğin üzerinde yürüten her tesis için geçerli; tesisin fiilen ETS'ye dahil olup olmamasından bağımsız olarak doğuyor. Rapor hiç sunulmazsa madde 14/1-a'daki ceza uygulanır.",
                },
              },
              {
                "@type": "Question",
                name: "Pilot dönemde kesilen cezalarda gerçekten indirim var mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet, İklim Kanunu geçici madde 1 uyarınca 2026-2027 pilot döneminde kanundaki yükümlülüklerin yerine getirilmemesinden kaynaklanan cezalara %80 indirim uygulanıyor. Bu, tam tutarın hiç kesilmeyeceği anlamına gelmiyor; kesilen cezanın yüzde 20'si tahsil ediliyor.",
                },
              },
              {
                "@type": "Question",
                name: "2026 yılı emisyon raporumu ne zamana kadar vermeliyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Doğrulanmış 2026 yılı sera gazı emisyon raporunun son teslim tarihi 30 Nisan 2027. Elektrik üretim tesisleri ayrıca 2023, 2024 ve 2025 yıllarına ait geçmiş raporlarını 30 Haziran 2027'ye kadar tamamlamak zorunda.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
