import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "Almanya GmbH Sermaye Şartı: 12.500 Euro Yatırma, Ayni Sermaye ve UG Farkı | Koray Akdağ",
  description:
    "Almanya GmbH sermaye şartı: 25.000 euroluk Stammkapital'in ne kadarı yatırılır, ayni sermaye (Sacheinlage) nasıl kabul edilir, kuruluş masrafları sermayeden mi çıkar, sermaye kaybında müdür ve ortak ne risk taşır, UG ile fark nedir.",
  keywords: [
    "almanya gmbh sermaye şartı",
    "gmbh sermaye",
    "almanya gmbh sermaye",
    "gmbh stammkapital 25.000 euro",
    "12.500 euro yatırma",
    "ayni sermaye sacheinlage",
    "gmbh kurucu hesabı",
    "gründungskosten gmbh",
    "gmbhg 7 8 sermaye ödeme",
    "ug haftungsbeschränkt 1 euro sermaye",
  ],
  alternates: {
    canonical: "/blog/almanya-gmbh-sermaye-sarti",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Almanya GmbH Sermaye Şartı: 25.000 Euro'nun Ne Kadarı Yatırılır, Ayni Sermaye ve UG Alternatifi"
      description="GmbH Kanunu'nun 5, 7, 8 ve 9. maddeleri çerçevesinde 25.000 euroluk sermayenin kuruluşta ne kadarının ödenmesi gerektiği, ayni sermayenin (Sacheinlage) koşulları, kuruluş masraflarının sermayeye etkisi, sermaye kaybında sorumluluk ve UG ile farkı."
      category="YURT DIŞI ŞİRKET • ALMANYA • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="almanya-gmbh-sermaye-sarti"
      ctaHeading="GmbH Sermaye Yapınızı Birlikte Netleştirelim"
      ctaText="Sermayenin kaç euro olacağı, nakit mi ayni mi konulacağı, hangi hesaba hangi belgeyle yatırılacağı ve Türkiye tarafındaki bildirimler. Almanya'da GmbH kuruluşunuzun sermaye kurgusunu baştan sona birlikte planlayalım."
    >
      {/* KISA CEVAP */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          📌 Kısa Cevap
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Almanya&apos;da GmbH için asgari sermaye (Stammkapital) 25.000
          euro&apos;dur. Ancak sicile başvurmadan önce bunun tamamını yatırmak
          zorunda değilsiniz. Kuruluş anında asıl soru, &quot;ne kadarını
          yatırmalıyım&quot; ve &quot;hangi biçimde yatırabilirim&quot;
          sorusudur. Cevap, GmbH Kanunu&apos;nun (GmbHG) 5, 7 ve 8.
          maddelerinde yazılı.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Asgari sermaye 25.000 EUR. Her pay (Geschäftsanteil) en az 1 EUR
            nominal değerli olmalı (§ 5)
          </li>
          <li>
            ✔ Nakit sermayede her payın en az dörtte biri ve toplamda en az
            12.500 EUR ödenmeden sicil başvurusu yapılamaz (§ 7 Abs. 2)
          </li>
          <li>
            ✔ Ayni sermayede (makine, patent, alacak vb.) hiçbir indirim yok:
            tamamı, sicil başvurusundan önce şirketin serbest tasarrufuna
            geçmiş olmalı (§ 7 Abs. 3)
          </li>
          <li>
            ✔ Müdür, başvuruda ödemelerin gerçekten yapıldığını yazılı
            beyan eder. Yanlış beyan cezai sorumluluk doğurur (§ 8 Abs. 2)
          </li>
          <li>
            ✔ Yatırılmayan kısım silinmez. Taahhüt olarak kalır ve şirket
            ihtiyaç duyduğunda ortaktan istenir
          </li>
          <li>
            ✔ UG&apos;de bu esneklik yok: sermaye peşin ve nakit olmak
            zorunda, ayni sermaye kabul edilmez (§ 5a)
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Bu yazı yalnızca sermaye kuralına odaklanıyor. Kuruluş adımları için{" "}
          <Link
            href="/blog/almanyada-sirket-nasil-kurulur"
            className="text-orange-600 underline"
          >
            Almanya&apos;da Şirket Nasıl Kurulur?
          </Link>
          , noter ve işletme maliyetleri ile UG karşılaştırması için{" "}
          <Link
            href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi"
            className="text-orange-600 underline"
          >
            GmbH Kuruluş Maliyeti ve UG Alternatifi
          </Link>{" "}
          yazılarımıza bakabilirsiniz. Genel çerçeve için{" "}
          <Link
            href="/yurt-disinda-sirket-kurulusu/almanya"
            className="text-orange-600 underline"
          >
            Almanya şirket kuruluşu hizmet sayfamız
          </Link>{" "}
          da mevcut.
        </p>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="#yasal-cerceve"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            1. Yasal Çerçeve: § 5, § 7, § 8 Ne Diyor?
          </Link>
          <Link
            href="#ne-kadar-yatirilir"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            2. 25.000 Euro&apos;nun Ne Kadarı Yatırılır?
          </Link>
          <Link
            href="#hesap"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            3. Bankaya Yatırma ve Müdür Beyanı
          </Link>
          <Link
            href="#ayni-sermaye"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            4. Ayni Sermaye (Sacheinlage)
          </Link>
          <Link
            href="#kurulus-masraflari"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            5. Kuruluş Masrafları ve Sermaye
          </Link>
          <Link
            href="#sermaye-kaybi"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            6. Sermaye Kaybı ve Sorumluluk
          </Link>
          <Link
            href="#ug-farki"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            7. UG ile Sermaye Farkı
          </Link>
          <Link
            href="#turk-ortak"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            8. Türk Ortak İçin Pratik Noktalar
          </Link>
          <Link
            href="#kaynaklar"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            9. Resmî Kaynaklar
          </Link>
          <Link
            href="#sss"
            className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
          >
            10. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. YASAL ÇERÇEVE */}
      <section id="yasal-cerceve" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Yasal Çerçeve: § 5, § 7, § 8 Ne Diyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Almanya&apos;da sermaye konusu üç maddede toplanır ve her biri farklı
          bir soruyu cevaplar. Bunları ayırmak, internette dolaşan &quot;25.000
          euro şart ama 12.500 euro yeter&quot; gibi yarım cümlelerin yarattığı
          kafa karışıklığını ortadan kaldırır.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Madde</th>
                <th className="p-5">Cevapladığı Soru</th>
                <th className="p-5">Özet</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">§ 5 GmbHG</td>
                <td className="p-5">Sermaye ne kadar olmalı?</td>
                <td className="p-5">
                  Stammkapital en az 25.000 EUR. Her pay en az 1 EUR nominal
                  değerli ve tam euro olarak belirlenir. Payların toplamı
                  sermayeye eşit olmak zorundadır
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">§ 7 GmbHG</td>
                <td className="p-5">Başvuru için ne kadarı ödenmeli?</td>
                <td className="p-5">
                  Nakitte her payın dörtte biri ve toplam en az 12.500 EUR.
                  Ayni sermayede tamamı
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">§ 8 GmbHG</td>
                <td className="p-5">Bunu sicile nasıl ispatlarım?</td>
                <td className="p-5">
                  Müdürler, ödemelerin yapıldığını ve şirketin serbest
                  tasarrufunda olduğunu başvuruda beyan eder. Ayni sermayede
                  değerleme belgeleri eklenir
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">§ 9 GmbHG</td>
                <td className="p-5">Ayni sermaye şişirilirse ne olur?</td>
                <td className="p-5">
                  Aşırı değerlenen ayni sermayede, farkı ortak nakit olarak
                  öder (Differenzhaftung)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Bir ayrıntı daha önemli: yatırılması şart olan 12.500 euro,
          hukuken &quot;ödemeniz gereken asgari tutar&quot; değil,
          &quot;başvurunun kabul edilebilmesi için asgari tutar&quot;dır.
          Ortak olarak üstlendiğiniz borç 25.000 euro&apos;nun tamamıdır. Bu
          fark, yazının geri kalanındaki tüm riskleri belirliyor.
        </p>

        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Karıştırmayın: Taahhüt Edilen Sermaye, Yatırılan Sermaye ve
            Kuruluş Masrafı
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            Bu üç kavram aynı değildir ve en sık karıştırılan noktadır:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-500">
            <li>
              <strong>Taahhüt edilen sermaye:</strong> ana sözleşmede yazan
              ve sicile tescil edilen 25.000 EUR (veya daha fazlası).
              Ortağın şirkete borcudur.
            </li>
            <li>
              <strong>Yatırılan sermaye:</strong> kuruluş sırasında hesaba
              fiilen yatan tutar, en az 12.500 EUR. Kalan 12.500 EUR ortağın
              ödenmemiş borcudur.
            </li>
            <li>
              <strong>Kuruluş masrafı:</strong> noter ve sicil ücretleri
              sermayeye <em>dahil değildir</em>. Bunlar ayrıca ödenir (ya da
              ana sözleşmedeki kurala göre şirket üstlenir).
            </li>
          </ul>
          <p className="mt-4 leading-8 text-gray-700">
            12.500 euro yatırıp &quot;sermayem tamamlandı&quot; sanmak, kalan
            12.500 euroluk borcun varlığını unutmak anlamına gelir.
          </p>
        </div>
      </section>

      {/* 2. NE KADAR */}
      <section id="ne-kadar-yatirilir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. 25.000 Euro&apos;nun Ne Kadarı Yatırılır?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          § 7 Abs. 2 uyarınca sicil başvurusu, her payın nominal değerinin en
          az dörtte biri ödendikten sonra yapılabilir. Ayrıca ödenen toplam
          tutar, asgari sermayenin yarısına, yani 12.500 euroya ulaşmalıdır.
          Pratikte bu iki koşul şöyle sonuç verir:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Senaryo</th>
                <th className="p-5">Taahhüt</th>
                <th className="p-5">Kuruluşta Asgari Ödeme</th>
                <th className="p-5">Ödenmemiş Borç</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Tek ortak, asgari sermaye</td>
                <td className="p-5">25.000 EUR</td>
                <td className="p-5">12.500 EUR</td>
                <td className="p-5">12.500 EUR</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">
                  İki ortak, %50 / %50, asgari sermaye
                </td>
                <td className="p-5">12.500 + 12.500 EUR</td>
                <td className="p-5">6.250 + 6.250 EUR</td>
                <td className="p-5">12.500 EUR</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Tek ortak, 50.000 EUR sermaye</td>
                <td className="p-5">50.000 EUR</td>
                <td className="p-5">
                  Payın dörtte biri olan 12.500 EUR, toplam alt sınır da
                  12.500 EUR
                </td>
                <td className="p-5">37.500 EUR</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">
                  Tek ortak, 100.000 EUR sermaye
                </td>
                <td className="p-5">100.000 EUR</td>
                <td className="p-5">
                  Dörtte bir kuralı belirleyicidir: 25.000 EUR
                </td>
                <td className="p-5">75.000 EUR</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Tablodan çıkan sonuç: sermaye 50.000 euroyu aştığında belirleyici
          olan dörtte bir kuralıdır, 12.500 euro değil. Çok ortaklı yapılarda
          ise her ortak kendi payının dörtte birini ayrı ayrı ödemek zorundadır,
          bir ortağın fazla yatırması diğerinin eksiğini kapatmaz.
        </p>

        <h3 className="mb-5 mt-14 text-2xl font-bold text-[#071A2F]">
          2.1. Ödenmeyen kısım ne zaman istenir?
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Ödenmemiş tutar için kanunda sabit bir tarih yoktur. Ana sözleşme
          veya ortaklar kurulu kararı belirler, ya da müdürler ihtiyaç
          duyduklarında ortaktan talep eder. Dikkat edilmesi gereken iki
          sonuç var. Birincisi, ortak bu borcu şirket borçlandığında ya da
          iflas ettiğinde de ödemekten kurtulamaz, hatta alacaklılar bu tutarı
          şirket adına talep edebilir. İkincisi, bir ortak ödeyemezse yasa,
          eksik kalan tutarın diğer ortaklara paylarına göre yüklenmesini
          öngörür (Ausfallhaftung, § 24). Yani bu borç, ortaklar arasında
          dayanışmalıdır.
        </p>

        <h3 className="mb-5 mt-14 text-2xl font-bold text-[#071A2F]">
          2.2. &quot;Hep 12.500 euro ile kalayım&quot; stratejisi işler mi?
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Bu yaklaşım, nakit akışı için cazip görünür ve hukuka aykırı
          değildir. Ancak üç pratik sorun getirir. Bankalar ve büyük
          müşteriler, sicil kaydındaki 25.000 euroluk sermayeyi görür,
          bilançodaki ödenmiş kısmı ise ayrıca inceler. Ödenmemiş borç bilançoda
          alacak olarak değil, ortak borcu olarak yer alır ve güven
          değerlendirmesinde sorgulanır. Son olarak şirket zarar etmeye
          başladığında, ödenmemiş kısmı tahsil etme zorunluluğu tam da en
          zor zamanda ortaya çıkar. Sermayeyi başlangıçta tamamlamak, çoğu
          zaman daha öngörülebilir bir seçimdir.
        </p>
      </section>

      {/* 3. HESAP */}
      <section id="hesap" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Bankaya Yatırma ve Müdür Beyanı
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sermaye, ana sözleşmenin noterde imzalanmasından sonra, sicil
          başvurusundan önce şirketin kuruluş aşamasındaki hesabına
          yatırılır. Bu aşamadaki şirket, henüz GmbH sayılmayan bir
          &quot;ön şirket&quot;tir (Vor-GmbH). Yatırma sürecinin yürütülmesi
          dört adımda özetlenebilir:
        </p>
        <div className="grid gap-5 md:grid-cols-4">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Noterde ana sözleşme imzalanır</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">
              Kuruluş hesabı açılır ve euro yatırılır
            </h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">
              Banka teyidi ve müdür beyanı hazırlanır
            </h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">
              Noter, sicil başvurusunu elektronik iletir
            </h3>
          </div>
        </div>

        <h3 className="mb-5 mt-14 text-2xl font-bold text-[#071A2F]">
          3.1. &quot;Serbest tasarruf&quot; ne demek?
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          § 8 Abs. 2 uyarınca müdürler, ödemelerin yapıldığını ve tutarın
          &quot;endgültig zur freien Verfügung der Geschäftsführer&quot;
          olduğunu, yani müdürlerin elinde ve geri alınamayacak şekilde
          bulunduğunu beyan eder. Sicil mahkemesi sıradan durumlarda bu beyanla
          yetinir. Bir ödemenin kuşkulu görülmesi halinde ise banka
          dekontu veya hesap özeti gibi belge isteyebilir.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Buradaki en ciddi kural, paranın ortağa geri akmaması gerektiğidir.
          Sermaye hesaba yatıp aynı gün ortağa borç veya başka bir adla geri
          aktarılırsa bu, &quot;Hin- und Herzahlen&quot; olarak
          değerlendirilir. § 19 Abs. 5 bunu belirli koşullarda kabul eder, ancak
          ayrıca belgelenmesini ve sicile bildirilmesini ister. Bu bildirimi
          yapmadan geri akış sağlamak, sermayenin ödenmemiş sayılmasına yol
          açabilir.
        </p>

        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Sermaye süreçlerinde en sık gözden kaçan nokta, § 8 Abs. 2
            beyanının sıradan bir form olmadığıdır. Müdürün yanlış beyanı,
            GmbHG § 82 uyarınca yaptırıma bağlanmıştır ve müdür bunu şahsen
            imzalar. Bu nedenle ödemenin tarihi, tutarı, hesap sahibi ve
            kullanım amacı ayrı ayrı belgelenmeli, paranın şirketin
            hesabından kuruluş sürecinin hemen başında çıkmamasına özen
            gösterilmelidir. Kuruluş masrafı ile sermaye ödemesini farklı
            kalemlerde tutmak, ileride sorulabilecek her sorunun cevabını
            baştan hazır hale getirir.
          </p>
        </div>

        <h3 className="mb-5 mt-14 text-2xl font-bold text-[#071A2F]">
          3.2. Sicile tescilden önce harcama yapılabilir mi?
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Evet, ancak riskli. Sicile tescil edilene kadar şirket, GmbH olarak
          sınırlı sorumluluktan yararlanamaz. Bu aşamada şirket adına
          yapılan işlemlerden dolayı, işlemi yapan kişi şahsen sorumlu
          olabilir (§ 11 Abs. 2, Handelndenhaftung). Alman Federal Mahkemesi
          (BGH) ayrıca, tescil anında şirket varlığının sermayenin altına
          düşmesi halinde kurucu ortakların farkı tamamlamakla yükümlü olduğunu
          kabul etmiştir (Vorbelastungshaftung / Unterbilanzhaftung). Yani
          tescil tarihinde bilançoda 25.000 euro olması gereken sermaye,
          harcamalar nedeniyle örneğin 21.000 euroya düşmüşse, 4.000 euroluk
          eksik ortaktan istenir.
        </p>
      </section>

      {/* 4. AYNİ SERMAYE */}
      <section id="ayni-sermaye" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Ayni Sermaye (Sacheinlage)
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sermaye, para yerine parasal değeri olan bir varlıkla da
          karşılanabilir. Almanya&apos;da bu seçenek Türk girişimciler için
          özellikle ilginçtir: Türkiye&apos;de üretilmiş makine, lisans,
          yazılım hakkı ya da bir ticari alacak, kâğıt üzerinde Almanya&apos;daki
          GmbH&apos;nin sermayesi olabilir. Ancak yasa, bu esnekliği sıkı
          koşullara bağlamıştır.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kriter</th>
                <th className="p-5">Nakit Sermaye</th>
                <th className="p-5">Ayni Sermaye</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Başvuru öncesi ödeme</td>
                <td className="p-5">Dörtte bir ve en az 12.500 EUR</td>
                <td className="p-5">Tamamı, eksiksiz</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ana sözleşmede yazılma</td>
                <td className="p-5">Pay tutarı yeterli</td>
                <td className="p-5">
                  Varlığın tanımı, değeri ve karşılığında alınan pay mutlaka
                  yazılır
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ek belge</td>
                <td className="p-5">Banka belgesi, dekont</td>
                <td className="p-5">
                  Sachgründungsbericht (kuruluş raporu) ve değerleme belgeleri
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Sicil denetimi</td>
                <td className="p-5">Genellikle beyana dayanır</td>
                <td className="p-5">
                  Aşırı değerleme şüphesinde mahkeme değerliliği inceler (§ 9c)
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">UG&apos;de kullanılabilir mi?</td>
                <td className="p-5">Evet, tamamı peşin</td>
                <td className="p-5">Hayır</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mb-5 mt-14 text-2xl font-bold text-[#071A2F]">
          4.1. Ne ayni sermaye olabilir, ne olamaz?
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          IHK rehberlerine göre mülkiyet hakkı olan eşya, alacaklar, fikri
          mülkiyet hakları, bir ticari işletme veya şirkete devredilebilen
          diğer parasal değerli varlıklar ayni sermaye olabilir. Varlığın
          muhasebe kaydında yer alması veya serbestçe satılabilir olması şart
          değildir, ancak şirkete devredilebilir olmalıdır. Pratikte bu, bir
          makinenin mülkiyetinin, bir alacağın temlikinin ya da bir marka
          hakkının gerçekten GmbH&apos;ye geçirilmesi anlamına gelir. Taşınır
          bir mal için mülkiyet devri, alacak için temlik, taşınmaz için tapu
          sicili işlemi gibi hukuki adımlar sicil başvurusundan önce
          tamamlanmış olmalıdır.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Tersine, ortağın ileride vereceği hizmet sermaye olarak kabul
          edilmez. Kısacası &quot;ben
          emek koyacağım&quot; ya da &quot;ilerde yazılım geliştireceğim&quot;
          gibi vaatler pay karşılığı sayılmaz. Sermaye, kuruluş anında somut
          ve devredilebilir olmalıdır.
        </p>

        <h3 className="mb-5 mt-14 text-2xl font-bold text-[#071A2F]">
          4.2. Değerleme hatası ve Differenzhaftung
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Ayni sermayenin ana riski, değerlemedir. Varlığın değeri, sicile
          başvuru anındaki gerçek değer (Zeitwert) üzerinden belirlenir. Bir
          işletme getiriliyorsa son iki yılın sonuçları da raporlanır. Mahkeme,
          değerleme kusuru önemsiz olduğunda kaydı reddetmek zorunda değildir,
          ancak ciddi bir aşırı değerleme varsa ret verebilir. Daha da
          önemlisi, şirket tescil edilse bile § 9 uyarınca ortak,
          varlığın değeri ile taahhüt ettiği pay bedeli arasındaki farkı nakit
          olarak ödemekle yükümlüdür. Örneğin 25.000 euro karşılığı
          getirilen makine fiilen 15.000 euro değerindeyse, ortaktan 10.000
          euro nakit istenebilir. Değerlemeyi bağımsız bir uzman raporuyla
          belgelemek, bu riski kontrol altına almanın en doğrudan yoludur.
        </p>

        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Gizli Ayni Sermaye (verdeckte Sacheinlage)
          </h3>
          <p className="leading-8 text-gray-700">
            Nakit sermaye taahhüdüyle kurulup, yatırılan paranın hemen ardından
            ortağın kendi malını GmbH&apos;ye satmasıyla geri çekilmesi,
            hukuken gizli ayni sermaye sayılabilir. Bu durumda ortak, nakit
            borcunu yeniden ödemekle karşı karşıya kalabilir. IHK rehberlerine
            göre 2008 reformundan sonra malın değeri ödemeden mahsup
            edilebilir, ancak bunu ispatlama yükü ortağın üzerindedir. Kuruluş
            sonrası ilk günlerdeki ortak-şirket işlemleri bu nedenle önceden
            planlanmalıdır.
          </p>
        </div>
      </section>

      {/* 5. KURULUŞ MASRAFLARI */}
      <section id="kurulus-masraflari" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Kuruluş Masrafları (Gründungskosten) ve Sermaye
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Noter ve sicil ücretlerinin tutarı{" "}
          <Link
            href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi"
            className="text-orange-600 underline"
          >
            maliyet yazımızda
          </Link>{" "}
          ayrıntılı verildi. Burada ilgilendiğimiz soru farklıdır: bu masraflar
          kimin üzerine kalır ve sermayeyi nasıl etkiler?
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Kural olarak kuruluş masraflarını ortaklar öder. Şirketin bunları
          üstlenebilmesi için ana sözleşmede, üstlenilen tutarın bir üst sınırıyla
          birlikte yazılması gerekir. Standart kuruluş metni olan
          Musterprotokoll&apos;de bu üst sınır 300 euro olarak sabit
          tutulmuştur ve değiştirilemez. Bireysel ana sözleşmede ise ortaklar
          kendi hesaplarına uygun bir tutar belirleyebilir. Ana sözleşmede
          belirtilen sınırın üzerinde bir masrafı şirket öderse, bu bir örtülü
          kâr dağıtımı (verdeckte Gewinnausschüttung) olarak değerlendirilebilir
          ve vergisel sonuç doğurur.
        </p>
        <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-green-700">
            ✅ Pratik Hesap: 25.000 Euro Sermayeli GmbH
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-green-600">
            <li>
              Hesaba yatırılan sermaye: asgari 12.500 EUR, tercihen tamamı
              (25.000 EUR)
            </li>
            <li>
              Noter, sicil ve işletme kaydı masrafları: ana sözleşmeye göre
              ortaktan ya da şirketten
            </li>
            <li>
              İlk aylarda gerekebilecek işletme gideri (adres, muhasebe,
              banka): sermayeden ayrı bütçelenmeli
            </li>
            <li>
              Sermaye, tescilden sonra işletme sermayesi olarak kullanılabilir.
              Ancak ortaklara geri ödenemez (§ 30)
            </li>
          </ul>
        </div>
      </section>

      {/* 6. SERMAYE KAYBI */}
      <section id="sermaye-kaybi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Sermaye Kaybı ve Sorumluluk
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          GmbH sermayesi, hesapta tutulması zorunlu bir para değildir. Tescilden
          sonra kira, maaş, mal alımı gibi şirket giderleri için
          harcanabilir. Ama sermaye, şirket varlıklarının ortaklara
          aktarılmasına karşı bir koruma çizgisi işlevi görür.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              Sermaye koruma kuralı (§ 30)
            </h3>
            <p className="leading-8 text-gray-700">
              Şirketin net varlığı sermayenin altındaysa, ortaklara kâr payı veya
              borç adı altında para çıkışı yapılamaz. Yasaklı bir ödeme alan
              ortak, bunu iade etmek zorunda kalabilir.
            </p>
          </div>
          <div className="rounded-xl border p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              Yarı sermaye kaybı (§ 49 Abs. 3)
            </h3>
            <p className="leading-8 text-gray-700">
              Bilançoda sermayenin yarısının kaybedildiği anlaşıldığında,
              müdür ortaklar kurulunu derhal toplantıya çağırmak zorundadır.
              Bu görev ihmal edilirse müdür sorumlu olur.
            </p>
          </div>
          <div className="rounded-xl border p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              İflas başvurusu yükümlülüğü (InsO § 15a)
            </h3>
            <p className="leading-8 text-gray-700">
              Ödeme güçsüzlüğü veya borca batıklık halinde müdür, kanundaki
              sürelerde (ödeme güçsüzlüğünde 3, borca batıklıkta 6 hafta)
              iflas başvurusu yapmalıdır. Bu, ortak değil, doğrudan müdürün
              kişisel görevidir.
            </p>
          </div>
          <div className="rounded-xl border p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              Ödenmemiş sermaye borcu (§ 19)
            </h3>
            <p className="leading-8 text-gray-700">
              Henüz ödenmemiş taahhüt, iflas halinde müflis idaresi tarafından
              ortaktan istenir. Ortağın bu borçtan bağışlanması veya
              takasla ortadan kaldırılması kanunen sınırlıdır.
            </p>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Özet olarak GmbH sınırlı sorumlu bir yapıdır, ama sınır, ortağın
          ödemediği sermaye taahhüdü ve kuruluş aşamasındaki işlemlerle
          başlar. Müdür sıfatıyla görev alan ortak ise ayrıca kendi görev
          ihlalinden şahsen sorumlu olabilir (§ 43).
        </p>
      </section>

      {/* 7. UG FARKI */}
      <section id="ug-farki" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. UG ile Sermaye Farkı
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          UG (haftungsbeschränkt), § 5a ile düzenlenen ve 25.000 euroluk alt
          sınırın altında kurulabilen GmbH varyantıdır. Sermaye açısından
          fark, yalnızca &quot;1 euro&quot; ile sınırlı değildir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Sermaye Konusu</th>
                <th className="p-5">GmbH</th>
                <th className="p-5">UG (haftungsbeschränkt)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Asgari sermaye</td>
                <td className="p-5">25.000 EUR</td>
                <td className="p-5">1 EUR ve üstü, 25.000 EUR&apos;nun altında</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kuruluşta ödeme</td>
                <td className="p-5">Dörtte bir, en az 12.500 EUR</td>
                <td className="p-5">Tamamı peşin</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ayni sermaye</td>
                <td className="p-5">Mümkün, koşullu</td>
                <td className="p-5">Kabul edilmez</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Yasal yedek akçe</td>
                <td className="p-5">Zorunlu değil</td>
                <td className="p-5">
                  Yıllık kârın %25&apos;i, sermaye 25.000 EUR&apos;ya ulaşana
                  dek
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">GmbH&apos;ye geçiş</td>
                <td className="p-5">Gerekmez</td>
                <td className="p-5">
                  Sermayeyi 25.000 EUR ve üzerine çıkararak mümkün
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Dikkat çekici nokta şu: GmbH&apos;de ayni sermaye ve yalnızca dörtte
          bir ödeme imkânı varken, UG&apos;de sermaye çok düşük olsa da tamamı
          peşin ve nakittir. Hangi yapının uygun olduğu kararı,
          sermaye rakamından çok şirketin muhatabına bağlıdır. Bu karar
          çerçevesi ve senaryolar için{" "}
          <Link
            href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi"
            className="text-orange-600 underline"
          >
            GmbH mi UG mu karar tablosunu
          </Link>{" "}
          inceleyebilirsiniz. Şahıs işletmesi ile GmbH arasında vergi
          bakımından yapacağınız seçim ise{" "}
          <Link
            href="/blog/almanyada-sahis-sirketi-mi-gmbh-mi-vergi-oranlari"
            className="text-orange-600 underline"
          >
            Almanya&apos;da şahıs şirketi mi GmbH mi
          </Link>{" "}
          yazımızda ele alınıyor.
        </p>
      </section>

      {/* 8. TÜRK ORTAK */}
      <section id="turk-ortak" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Türk Ortak İçin Pratik Noktalar
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sermaye kuralları Alman ve yabancı ortak için aynıdır. Uygulamadaki
          fark, paranın yolculuğunda ve belgeler konusunda ortaya çıkar.
        </p>
        <ul className="ml-6 list-disc space-y-5 leading-8 text-gray-700 marker:text-orange-500">
          <li>
            <strong>Paranın kaynağı:</strong> Alman bankaları kara para
            aklamayla mücadele mevzuatı gereği yatırılacak tutarın kaynağını
            sorar. Türkiye&apos;den gelen havaleler için hesap sahibi,
            açıklama ve gerekirse kaynağı gösteren belgelerin hazır olması,
            hesap açılış sürecini hızlandırır.
          </li>
          <li>
            <strong>Euro ve kur:</strong> Sermaye euro cinsinden taahhüt
            edilir. Ödeme tarihindeki kur farkı yüzünden tutarın eksik kalması,
            12.500 euro şartının sağlanmamasına yol açabilir. Havalede küçük bir
            pay bırakmak pratik bir önlemdir.
          </li>
          <li>
            <strong>Şirket ortak olacaksa:</strong> Türkiye&apos;deki bir
            şirket GmbH ortağı olacaksa, şirketin sicil belgeleri
            (faaliyet belgesi, imza sirküleri, ortaklık bilgisi) genellikle
            apostil ve yeminli tercümeyle birlikte istenir.
          </li>
          <li>
            <strong>Ayni sermaye için gümrük ve vergi:</strong> Türkiye&apos;den
            makine veya ekipman getirilecekse, ihracat ve ithalat
            işlemleri, KDV ve gümrük boyutu ayrıca planlanmalıdır. Sermaye
            olarak devir yapan ortağın Türkiye tarafındaki işlem sonucu da
            ayrı değerlendirilmelidir.
          </li>
          <li>
            <strong>Türkiye&apos;deki bildirimler:</strong> Yurt dışına
            sermaye çıkışı ve yurt dışı iştirak edinimi Türkiye mevzuatında
            bildirim ve beyan yükümlülükleri doğurur. Ayrıntıları{" "}
            <Link
              href="/blog/yurt-disinda-sirket-nasil-kurulur-avantajlari"
              className="text-orange-600 underline"
            >
              yurt dışında şirket kuruluşu rehberimizde
            </Link>{" "}
            bulabilirsiniz. Sicil sürecinin kendisi için{" "}
            <Link
              href="/blog/almanyada-sirket-tescili-ticaret-sicili-handelsregister"
              className="text-orange-600 underline"
            >
              Handelsregister tescil yazımıza
            </Link>
            , gerekli belgelerin tam listesi için{" "}
            <Link
              href="/blog/almanyada-sirket-kurmak-icin-gerekenler-ve-sartlar"
              className="text-orange-600 underline"
            >
              Almanya&apos;da şirket kurmak için gerekenler ve şartlar
            </Link>{" "}
            yazımıza bakabilirsiniz.
          </li>
        </ul>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Kuruluşu ve Sonrasını Tek Elden Yürütüyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Sermaye tutarının belirlenmesinden ana sözleşmeye yazılmasına,
            hesap açılışından müdür beyanına, kuruluş sonrasında Almanya
            tarafındaki muhasebe ve raporlama ile Türkiye tarafındaki
            bildirimlere kadar süreci bizzat Koray Akdağ / Sistem Global
            Danışmanlık yürütür. Ayrı bir yerel firma aramanıza gerek kalmaz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Sermaye kurgunuzu değerlendirmek için bizimle iletişime
              geçebilirsiniz.
            </Link>
          </p>
        </div>
      </section>

      {/* 9. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Resmî Kaynaklar
        </h2>
        <p className="mb-6 leading-8 text-gray-700">
          Bu yazıdaki hukuki çerçeve aşağıdaki birincil kaynaklara
          dayanmaktadır. Bilgilendirme amaçlıdır, kişiye özel hukuki görüş
          niteliği taşımaz. Kararınızdan önce güncel metni kontrol etmenizi
          öneririz.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.gesetze-im-internet.de/gmbhg/__5.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              GmbHG § 5: Stammkapital, Geschäftsanteil (gesetze-im-internet.de)
            </a>
          </li>
          <li>
            <a
              href="https://www.gesetze-im-internet.de/gmbhg/__5a.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              GmbHG § 5a: Unternehmergesellschaft (haftungsbeschränkt)
            </a>
          </li>
          <li>
            <a
              href="https://www.gesetze-im-internet.de/gmbhg/__7.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              GmbHG § 7: Anmeldung, Mindesteinzahlung
            </a>
          </li>
          <li>
            <a
              href="https://www.gesetze-im-internet.de/gmbhg/__8.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              GmbHG § 8: Inhalt der Anmeldung, Versicherung der Geschäftsführer
            </a>
          </li>
          <li>
            <a
              href="https://www.gesetze-im-internet.de/gmbhg/__9.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              GmbHG § 9: Überbewertung der Sacheinlagen (Differenzhaftung)
            </a>
          </li>
          <li>
            <a
              href="https://www.gesetze-im-internet.de/gmbhg/__19.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              GmbHG § 19: Einzahlungen auf Geschäftsanteile
            </a>
          </li>
          <li>
            <a
              href="https://www.gesetze-im-internet.de/inso/__15a.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              InsO § 15a: Antragspflicht bei juristischen Personen
            </a>
          </li>
          <li>
            <a
              href="https://www.ihk.de/aachen/recht/rechtsinformationen/gmbh-sacheinlagen-bei-der-gruendung-607398"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              IHK Aachen: GmbH, Sacheinlagen bei der Gründung
            </a>
          </li>
          <li>
            <a
              href="https://www.ihk.de/duesseldorf/recht-und-steuern/recht/die-gesellschaft-mit-beschraenkter-haftung-gmbh--6950330"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              IHK Düsseldorf: Die Gesellschaft mit beschränkter Haftung (GmbH)
            </a>
          </li>
          <li>
            <a
              href="https://www.handelsregister.de"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              handelsregister.de: Ticaret sicili portalı
            </a>
          </li>
          <li>
            <a
              href="https://www.bundesanzeiger.de"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Bundesanzeiger: resmî ilan ve yıllık hesap yayın platformu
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
              Almanya&apos;da GmbH kurmak için hesapta kaç euro olmalı?
            </h3>
            <p className="leading-8 text-gray-700">
              Nakit sermayede, sicil başvurusundan önce her payın en az dörtte
              biri ve toplamda en az 12.500 euro ödenmiş olmalıdır. Sermaye
              25.000 euro ise bu, yarısıdır. Sermaye daha yüksekse dörtte bir
              kuralı belirleyici hale gelir. Ödenmeyen kısım silinmez, ortağın
              şirkete borcu olarak kalır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              GmbH sermayesini makine veya ekipmanla karşılayabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet, ayni sermaye (Sacheinlage) mümkündür. Ancak varlığın ana
              sözleşmede tanımlanması, değerinin belgelenmesi (Sachgründungsbericht
              ve değerleme belgeleri) ve sicil başvurusundan önce eksiksiz
              olarak şirkete devredilmiş olması gerekir. Değer fazla
              gösterilmişse, aradaki fark nakit olarak ortaktan tahsil edilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              GmbH sermayesi hesapta bekletilmek zorunda mı, harcayabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Tescil sonrası sermaye, işletme sermayesi olarak
              kullanılabilir. Ancak ortaklara geri ödenemez ve şirket
              varlığının sermayenin altına düşmesine yol açacak şekilde
              ortaklara ödeme yapılamaz (§ 30). Kuruluş aşamasında ise tescilden
              önce yapılan harcamalar, sermaye eksikliği sorumluluğuna yol
              açabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Noter ve sicil masrafları 25.000 euroluk sermayeden mi karşılanır?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır, sermayeye ek masraflardır. Masrafı ortak ödeyebilir veya
              ana sözleşmede yazmak koşuluyla şirket üstlenebilir.
              Musterprotokoll kullanıldığında şirketin üstleneceği tutar 300
              euroyla sınırlıdır. Daha yüksek tutarlarda şirketin ödemesi,
              örtülü kâr dağıtımı sayılabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Müdür sermayenin ödendiğini yanlış beyan ederse ne olur?
            </h3>
            <p className="leading-8 text-gray-700">
              Müdürler, sicil başvurusunda ödemelerin yapıldığını beyan eder
              (§ 8 Abs. 2). Yanlış beyan, GmbHG § 82 uyarınca cezai yaptırıma
              bağlıdır. Ayrıca ödeme gerçekte yapılmamış sayılırsa ortak,
              sermayeyi ikinci kez ödemekle karşılaşabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              UG kurup sonra sermayeyi artırarak GmbH olabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. UG, sermayesini 25.000 euroya veya üzerine çıkardığında
              GmbH statüsüne geçebilir, yeni şirket kurmak gerekmez. UG&apos;de
              kuruluşta sermayenin tamamı nakit ve peşin yatırılır, ayni
              sermaye kabul edilmez. Geçişte noter ve sicil işlemleri yeniden
              yapılır, bu nedenle toplam maliyet çoğu zaman baştan GmbH kurmaktan
              yüksek olur.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Türkiye&apos;den euro göndermeden GmbH kurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Sermaye nakitse bir biçimde Almanya&apos;daki hesaba yatması
              gerekir. Bunun alternatifi ayni sermayedir ve o da değerleme,
              devir ve vergi adımlarını gerektirir. Türkiye&apos;den çıkışla
              ilgili bildirim ve beyan yükümlülükleri ayrıca yerine
              getirilmelidir.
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
          Almanya GmbH sermaye şartı, &quot;25.000 euro şart, 12.500 euro
          yeter&quot; cümlesinin sandığından daha katmanlıdır. Sicil başvurusu
          için yarısı yeterli olabilir, ama ortağın borcu 25.000 euroluk
          taahhüdün tamamıdır. Ayni sermaye avantajlı bir yol olsa da
          değerleme hatasının bedelini nakit olarak ödetir. Sicile tescilden
          önceki harcamalar ve ortak ile şirket arasındaki ilk işlemler,
          sermaye sorumluluğunun doğduğu asıl yerlerdir.
        </p>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sermaye kararını verirken şirketin muhatabını, ilk iki yılın
          işletme giderini ve Türkiye tarafındaki bildirim yükümlülüklerini
          birlikte düşünmek gerekir. Şirketinizin sermaye yapısını birlikte
          değerlendirmek isterseniz,{" "}
          <Link
            href="/yurt-disinda-sirket-kurulusu/almanya"
            className="text-orange-600 underline"
          >
            Almanya şirket kuruluşu hizmet sayfamızdan
          </Link>{" "}
          bize ulaşabilirsiniz.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/almanyada-sirket-nasil-kurulur"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">
              YURT DIŞI ŞİRKET • ALMANYA • 2026
            </div>
            <h3 className="text-lg font-bold text-[#071A2F]">
              Almanya&apos;da Şirket Nasıl Kurulur? Kuruluş Süreci ve Avantajları
            </h3>
          </Link>
          <Link
            href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">
              YURT DIŞI ŞİRKET • ALMANYA • 2026
            </div>
            <h3 className="text-lg font-bold text-[#071A2F]">
              Almanya&apos;da GmbH Kuruluş Maliyeti, Sermaye Şartı ve UG
              Alternatifi
            </h3>
          </Link>
          <Link
            href="/blog/almanyada-sirket-tescili-ticaret-sicili-handelsregister"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">
              YURT DIŞI ŞİRKET • ALMANYA • 2026
            </div>
            <h3 className="text-lg font-bold text-[#071A2F]">
              Almanya&apos;da Şirket Tescili ve Ticaret Sicili (Handelsregister)
            </h3>
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Almanya'da GmbH kurmak için hesapta kaç euro olmalı?","acceptedAnswer":{"@type":"Answer","text":"Nakit sermayede, sicil başvurusundan önce her payın en az dörtte biri ve toplamda en az 12.500 euro ödenmiş olmalıdır. Sermaye 25.000 euro ise bu, yarısıdır. Sermaye daha yüksekse dörtte bir kuralı belirleyici hale gelir. Ödenmeyen kısım silinmez, ortağın şirkete borcu olarak kalır."}},{"@type":"Question","name":"GmbH sermayesini makine veya ekipmanla karşılayabilir miyim?","acceptedAnswer":{"@type":"Answer","text":"Evet, ayni sermaye (Sacheinlage) mümkündür. Ancak varlığın ana sözleşmede tanımlanması, değerinin belgelenmesi (Sachgründungsbericht ve değerleme belgeleri) ve sicil başvurusundan önce eksiksiz olarak şirkete devredilmiş olması gerekir. Değer fazla gösterilmişse, aradaki fark nakit olarak ortaktan tahsil edilir."}},{"@type":"Question","name":"GmbH sermayesi hesapta bekletilmek zorunda mı, harcayabilir miyim?","acceptedAnswer":{"@type":"Answer","text":"Hayır. Tescil sonrası sermaye, işletme sermayesi olarak kullanılabilir. Ancak ortaklara geri ödenemez ve şirket varlığının sermayenin altına düşmesine yol açacak şekilde ortaklara ödeme yapılamaz (§ 30). Kuruluş aşamasında ise tescilden önce yapılan harcamalar, sermaye eksikliği sorumluluğuna yol açabilir."}},{"@type":"Question","name":"Noter ve sicil masrafları 25.000 euroluk sermayeden mi karşılanır?","acceptedAnswer":{"@type":"Answer","text":"Hayır, sermayeye ek masraflardır. Masrafı ortak ödeyebilir veya ana sözleşmede yazmak koşuluyla şirket üstlenebilir. Musterprotokoll kullanıldığında şirketin üstleneceği tutar 300 euroyla sınırlıdır. Daha yüksek tutarlarda şirketin ödemesi, örtülü kâr dağıtımı sayılabilir."}},{"@type":"Question","name":"Müdür sermayenin ödendiğini yanlış beyan ederse ne olur?","acceptedAnswer":{"@type":"Answer","text":"Müdürler, sicil başvurusunda ödemelerin yapıldığını beyan eder (§ 8 Abs. 2). Yanlış beyan, GmbHG § 82 uyarınca cezai yaptırıma bağlıdır. Ayrıca ödeme gerçekte yapılmamış sayılırsa ortak, sermayeyi ikinci kez ödemekle karşılaşabilir."}},{"@type":"Question","name":"UG kurup sonra sermayeyi artırarak GmbH olabilir miyim?","acceptedAnswer":{"@type":"Answer","text":"Evet. UG, sermayesini 25.000 euroya veya üzerine çıkardığında GmbH statüsüne geçebilir, yeni şirket kurmak gerekmez. UG'de kuruluşta sermayenin tamamı nakit ve peşin yatırılır, ayni sermaye kabul edilmez. Geçişte noter ve sicil işlemleri yeniden yapılır, bu nedenle toplam maliyet çoğu zaman baştan GmbH kurmaktan yüksek olur."}},{"@type":"Question","name":"Türkiye'den euro göndermeden GmbH kurabilir miyim?","acceptedAnswer":{"@type":"Answer","text":"Sermaye nakitse bir biçimde Almanya'daki hesaba yatması gerekir. Bunun alternatifi ayni sermayedir ve o da değerleme, devir ve vergi adımlarını gerektirir. Türkiye'den çıkışla ilgili bildirim ve beyan yükümlülükleri ayrıca yerine getirilmelidir."}}]}) }}
      />
    </BlogLayout>
  );
}
