import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "Sektörel Ticaret Heyeti ve Alım Heyeti Desteği: 16 Kasım 2026'da Ne Değişti? | Koray Akdağ",
  description:
    "Ticaret Bakanlığı'nın 16 Kasım 2026 tarihli genelge değişikliğiyle sektörel ticaret heyeti ve alım heyeti desteklerinde üç önemli yenilik geldi: fuarla eş zamanlı alım heyetlerinde stantta ikili görüşme imkânı, yeni Alıcı Şirket Bilgi Formu zorunluluğu ve heyet programına geç katılan/erken ayrılan katılımcılar için netleşen destek kuralı. Destek oranları, üst limitler, kimler organize edebilir ve KOBİ'ler nasıl katılır; 5973 sayılı Karar'a dayanan güncel rehber.",
  keywords: [
    "sektörel ticaret heyeti desteği",
    "alım heyeti desteği",
    "5973 sayılı karar madde 24",
    "ticaret bakanlığı heyet desteği 2026",
    "sektörel alım heyeti nasıl katılınır",
    "DYS başvuru ticaret heyeti",
    "işbirliği kuruluşu ihracat desteği",
  ],
  alternates: {
    canonical: "/blog/sektorel-ticaret-heyeti-alim-heyeti-destegi-2026-guncelleme",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Sektörel Ticaret Heyeti ve Alım Heyeti Desteğinde 16 Kasım 2026'da Ne Değişti?"
      description="Ticaret Bakanlığı'nın Sektörel Ticaret Heyeti ve Alım Heyeti Desteklerine İlişkin Genelgesi 16 Kasım 2026'da üç noktada değişti: fuarla eş zamanlı alım heyetlerinde ikili görüşmelerin stantta yapılabilmesi, yeni Alıcı Şirket Bilgi Formu (EK A-9) zorunluluğu ve heyet programına geç katılan/erken ayrılan katılımcılar için netleşen ulaşım/konaklama desteği kuralı. 5973 sayılı Karar'a dayanan destek oranları, üst limitler, kimlerin organize edebileceği ve bir KOBİ'nin bu heyetlere nasıl katılacağıyla güncel rehber."
      category="TİCARET BAKANLIĞI • İHRACAT DESTEKLERİ • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="sektorel-ticaret-heyeti-alim-heyeti-destegi-2026-guncelleme"
      coverImage="https://images.unsplash.com/photo-1522199873717-bc67b1a5e32b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Şirketinizin Bir Sektörel Ticaret veya Alım Heyetine Katılım Fırsatını Birlikte Değerlendirelim"
      ctaText="Hangi ihracatçı birliği, oda veya kümelenmenin sektörünüze yönelik bir heyet planladığını, heyete katılım şartlarınızı ve ihracat destek dosyanızın bu süreçle nasıl bütünleşeceğini birlikte değerlendirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        İhracatçı birlikleri, TOBB, odalar ve kümelenmelerin düzenlediği
        sektörel ticaret heyeti ve alım heyeti programları, bir KOBİ&apos;nin
        yurt dışında yeni bir pazara veya yabancı alıcıyla ikili görüşmeye
        kendi bütçesiyle gitmesine göre çok daha düşük maliyetli bir yol
        sunuyor. Bu mekanizmayı düzenleyen Ticaret Bakanlığı genelgesi 16
        Kasım 2026&apos;da üç noktada değişti. Bu yazıda, destek bu haliyle
        ne demek, kimler organize edebiliyor, bir şirketin bu heyetlere nasıl
        dahil olabileceği ve son değişikliklerin pratikte ne anlama geldiğini
        5973 sayılı Karar ve Bakanlık genelgesine dayanarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Bu destekten doğrudan para alan taraf, katılımcı şirket değil;{" "}
            <strong>işbirliği kuruluşu</strong> (ihracatçı birlikleri, TOBB,
            odalar, OSB&apos;ler, dernekler, kümelenmeler vb.) heyeti organize
            ediyor ve giderler bu kuruluş üzerinden destekleniyor.
          </li>
          <li>
            ✔ Sektörel ticaret heyeti faaliyetlerinde ulaşım, konaklama,
            tanıtım ve organizasyon giderleri <strong>%50 oranında ve
            faaliyet başına 1.500.000 TL&apos;ye kadar</strong>, alım
            heyetlerinde aynı giderler <strong>%50 oranında ve faaliyet
            başına 1.250.000 TL&apos;ye kadar</strong> destekleniyor.
          </li>
          <li>
            ✔ Bakanlığın belirlediği hedef ülkelere yönelik faaliyetlerde
            destek oranına <strong>20 puan</strong>, hedef sektörlerde{" "}
            <strong>5 puan</strong> daha ekleniyor; toplam destek oranı hiçbir
            durumda <strong>%75&apos;i</strong> aşamıyor.
          </li>
          <li>
            ✔ <strong>16 Kasım 2026&apos;da üç değişiklik geldi:</strong>{" "}
            yurt içindeki bir fuarla eş zamanlı düzenlenen alım heyetlerinde
            ikili görüşmelerin fuar katılımcılarının standında yapılabilmesi,
            alım heyetlerinde yeni bir Alıcı Şirket Bilgi Formu (EK A-9)
            zorunluluğu ve heyet programına geç katılan/erken ayrılan
            katılımcılar için ulaşım/konaklama desteğinin netleşen kuralı.
          </li>
          <li>
            ✔ Bir heyet başvurusunun değerlendirmeye alınması için{" "}
            <strong>en az 8 şirketin katılımı</strong> ve mutlaka{" "}
            <strong>ikili iş görüşmesi programı</strong> içermesi şart; sadece
            fuar ziyareti/pazar araştırması olarak düzenlenen geziler
            desteklenmiyor.
          </li>
          <li>
            ✔ Başvuru, işbirliği kuruluşu tarafından{" "}
            <strong>DYS (Destek Yönetim Sistemi)</strong> üzerinden, faaliyet
            başlangıcından <strong>en az 1 ay önce</strong> yapılıyor.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#destek-ne" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Destek Ne, Kim Organize Ediyor?
          </Link>
          <Link href="#oranlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Desteklenen Giderler, Oranlar ve Üst Limitler
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Karıştırmayın: Heyet mi, Sanal Heyet mi, UR-GE mi?
          </Link>
          <Link href="#degisiklikler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. 16 Kasım 2026&apos;da Tam Olarak Ne Değişti?
          </Link>
          <Link href="#katilim" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Bir KOBİ Bu Heyetlere Nasıl Katılır?
          </Link>
          <Link href="#basvuru" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. İşbirliği Kuruluşu İçin Başvuru Süreci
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

      {/* 1. DESTEK NE */}
      <section id="destek-ne" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Destek Ne, Kim Organize Ediyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sektörel ticaret heyeti, bir grup Türk şirketinin yurt dışındaki bir
          pazarda yabancı alıcılarla ikili iş görüşmeleri yapmak üzere birlikte
          düzenlediği bir ziyaret programı. Alım heyeti ise bunun tersi:
          yabancı şirketlerin Türkiye&apos;ye davet edilip Türk ihracatçılarla
          burada bir araya getirilmesi. Her iki modelde de amaç aynı: ihracatçı
          şirketin tek başına kuramayacağı yurt dışı bağlantıları, organize bir
          program üzerinden ve paylaşılan maliyetle kurmak.
        </p>
        <p className="leading-8 text-gray-700">
          Bu programları düzenleyebilecek <strong>işbirliği kuruluşları</strong>{" "}
          şunlar: Türkiye İhracatçılar Meclisi (TİM), Türkiye Odalar ve
          Borsalar Birliği (TOBB), Dış Ekonomik İlişkiler Kurulu (DEİK),
          İhracatçı Birlikleri, ticaret/sanayi odaları, organize sanayi
          bölgeleri, endüstri bölgeleri, teknoloji geliştirme bölgeleri ve
          merkezleri (TEKMER), sektör dernekleri, sektörel dış ticaret
          şirketleri (SDŞ), ticaret borsaları, işveren sendikaları,
          federasyonlar, konfederasyonlar, imalatçı dernek/birlik/kooperatifleri
          ile ihracat ve e-ihracat konsorsiyumları. Tek bir şirketin kendi
          başına bu destekten yararlanması mümkün değil; şirketler bu
          kuruluşların düzenlediği bir heyete katılımcı olarak dahil oluyor.
        </p>
      </section>

      {/* 2. ORANLAR */}
      <section id="oranlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Desteklenen Giderler, Oranlar ve Üst Limitler
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          5973 sayılı İhracat Destekleri Hakkında Karar&apos;ın 24&apos;üncü
          maddesi, bu desteğin temel oran ve limitlerini belirliyor:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Faaliyet Türü</th>
                <th className="p-4">Destek Oranı</th>
                <th className="p-4">Üst Limit (faaliyet başına)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Sektörel Ticaret Heyeti</td>
                <td className="p-4">%50</td>
                <td className="p-4">1.500.000 TL</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold">Sektörel Alım Heyeti</td>
                <td className="p-4">%50</td>
                <td className="p-4">1.250.000 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 mb-6 leading-8 text-gray-700">
          Desteklenen gider kalemleri arasında şunlar var:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <strong>Ulaşım:</strong> ticaret heyetinde bir şirketten en fazla 2
            kişinin, alım heyetinde bir davetli yabancı şirketten en fazla 2
            kişinin ekonomi sınıfı uçak/tren/gemi/otobüs bileti ile toplu
            taşımaya yönelik araç kiralama giderleri.
          </li>
          <li>
            <strong>Konaklama:</strong> aynı kişi sınırı dahilinde, kişi başı
            günlük <strong>2.500 TL&apos;yi</strong> geçmemek kaydıyla oda +
            kahvaltı gideri.
          </li>
          <li>
            <strong>Tanıtım ve organizasyon:</strong> tercümanlık,
            seminer/toplantı/ikili görüşme mekân kirası, şirket eşleştirme,
            fuar katılımı, görsel/yazılı tanıtım, halkla ilişkiler, katalog ve
            sergileme giderleri.
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Bakanlığın belirlediği hedef ülkelere yönelik faaliyetlerde destek
          oranına <strong>20 puan</strong>, hedef sektörlerde{" "}
          <strong>5 puan</strong> daha ekleniyor (ikisi birden sağlanabilir).
          Ancak Karar&apos;ın 29&apos;uncu maddesi gereği, toplam destek
          oranı hangi kombinasyonla hesaplanırsa hesaplansın{" "}
          <strong>%75&apos;i aşamıyor</strong>.
        </p>
      </section>

      {/* 3. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Karıştırmayın: Heyet mi, Sanal Heyet mi, UR-GE mi?
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            Ticaret Bakanlığı mevzuatında birbirine benzeyen ama ayrı maddeler
            ve ayrı limitlerle düzenlenen birkaç &quot;heyet&quot; kavramı var:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-500">
            <li>
              <strong>Sektörel Ticaret Heyeti / Alım Heyeti (Madde 24):</strong>{" "}
              Bu yazının konusu; fiziki olarak yurt dışına gidilen veya
              yabancı heyetin Türkiye&apos;ye davet edildiği programlar.
            </li>
            <li>
              <strong>Sanal Ticaret Heyeti (Madde 25):</strong> Bakanlık
              koordinasyonunda çevrim içi düzenlenen, faaliyet başına
              1.000.000 TL&apos;ye kadar %50 oranında desteklenen ayrı bir
              mekanizma; seyahat gideri içermiyor.
            </li>
            <li>
              <strong>
                <Link href="/blog/ur-ge-destegine-nasil-basvurulur-2026" className="underline">
                  UR-GE Projesi kapsamındaki alım heyeti (Madde 19)
                </Link>
              </strong>{" "}
              farklı bir destek yolu: işbirliği kuruluşunun yürüttüğü çok
              yıllı bir UR-GE projesi içinde, proje başına azami 10 alım
              heyeti faaliyeti ayrı bir limitle (1.500.000 TL) destekleniyor.
              Bu yazıdaki Madde 24 desteği ise UR-GE projesi şartı aranmadan,
              tek seferlik heyet faaliyetleri için kullanılıyor.
            </li>
          </ul>
        </div>
      </section>

      {/* 4. DEĞİŞİKLİKLER */}
      <section id="degisiklikler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. 16 Kasım 2026&apos;da Tam Olarak Ne Değişti?
        </h2>
        <div className="space-y-4">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1.</span>{" "}
            <strong>Fuarla eş zamanlı alım heyetlerinde stant kolaylığı
            (yeni Madde 6/A).</strong> Yurt içinde gerçekleştirilen bir fuar
            ile eş zamanlı düzenlenen alım heyeti programlarında, ikili iş
            görüşmelerinin artık fuar katılımcılarının kendi standlarında
            yapılması mümkün. İş görüşmelerinin müstakil bir alanda
            yapılması tercih edilirse, tüm katılımcıların görüşmelerini bu
            alanda gerçekleştirmesi gerekiyor; bu durumda seminer/mekân
            kirası, şirket eşleştirme ve sergileme gibi giderler de
            destekleniyor.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">2.</span>{" "}
            <strong>Yeni belge zorunluluğu: Alıcı Şirket Bilgi Formu
            (EK A-9).</strong> Alım heyeti programlarında ulaşım, konaklama
            ve acente hizmet giderlerinin desteklenebilmesi için, işbirliği
            kuruluşu tarafından doldurulan ve Bakanlığın ilgili ülkedeki yurt
            dışı temsilcisi tarafından onaylanan bu formun ibrazı artık şart.
            Bu, davet edilen yabancı şirketin gerçekliğini ve niteliğini
            doğrulamaya yönelik bir sıkılaştırma.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">3.</span>{" "}
            <strong>Programdan erken ayrılan/geç katılan katılımcılar için
            netleşen kural (değişik Madde 8/13).</strong> Heyete katılan
            şirket çalışanının gidiş-dönüş tarihleri onaylanan tarihlerden
            farklıysa, bu fark onaylanan tarihler dahil 15 günü (yol hariç)
            aşmadığı sürece, güzergaha bakılmaksızın heyetteki ortalama kişi
            başı ulaşım bedelini aşmayacak şekilde destekleniyor. Programı
            erken ayrılan veya geç katılan kişilerin konaklama ve ulaşım
            giderleri de, ikili iş görüşmelerine katılmış olmaları
            kaydıyla destekleniyor.
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Bu üç değişiklik arasında işbirliği kuruluşları açısından en
            kritik olanı EK A-9 zorunluluğu. Alım heyeti organize eden
            kuruluşlar genellikle yabancı alıcıyı davet sürecini kendi
            network&apos;leri veya aracı kuruluşlar üzerinden yürütüyor ve bu
            sürecin belgelenmesini ikinci plana atıyor. Yeni kuralla birlikte,
            davet edilen yabancı şirketin bilgilerinin Bakanlık yurt dışı
            temsilcisi tarafından önceden onaylanmamış olması, heyet
            tamamlandıktan sonra o katılımcıya ilişkin ulaşım ve konaklama
            giderinin tamamının destek dışı kalması anlamına gelebilir. Bu
            nedenle heyet planlama takviminde, davetli listesinin netleşmesiyle
            birlikte EK A-9 onay sürecinin de paralel başlatılması gerekiyor.
          </p>
        </div>
      </section>

      {/* 5. KATILIM */}
      <section id="katilim" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Bir KOBİ Bu Heyetlere Nasıl Katılır?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          İhracatçı bir şirketin bu destekten faydalanması için kendi başına
          Bakanlığa başvurması gerekmiyor; aşağıdaki yolu izlemesi yeterli:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Üyesi olduğunuz{" "}
            <Link href="/blog/ihracatci-birligine-uye-olmak-zorunlu-mu-2026" className="text-orange-600 underline">
              ihracatçı birliğinin
            </Link>{" "}
            veya bağlı olduğunuz ticaret/sanayi odasının, OSB&apos;nin ya da
            sektör derneğinin yıllık heyet takvimini takip edin; çoğu
            işbirliği kuruluşu bu programları kendi internet sitesinde ve
            üyelerine gönderdiği duyurularla ilan ediyor.
          </li>
          <li>
            Sektörünüze ve hedef pazarınıza uygun bir sektörel ticaret heyeti
            veya alım heyeti ilanı bulduğunuzda, DYS&apos;ye yararlanıcı
            olarak kayıtlı olmanız şartıyla başvurunuzu organizatör
            kuruluşa iletin.
          </li>
          <li>
            Heyete katılacak şirketlerin aynı sektörde veya tamamlayıcı/alt
            sektörlerde faaliyet göstermesi bekleniyor; aralarında organik
            bağ bulunan şirketlerin (örneğin aynı grup şirketleri) birbiri
            yerine heyete katılımı destek kapsamında değerlendirilmiyor.
          </li>
          <li>
            Katılımınız karşılığında ulaşım ve konaklama giderlerinizin
            belirtilen limitler dahilinde işbirliği kuruluşu üzerinden
            karşılanacağını, ancak programın mutlaka bir{" "}
            <strong>ikili iş görüşmesi</strong> bileşeni içermesi gerektiğini
            unutmayın; yalnızca fuar ziyareti olarak düzenlenen gezilerde bu
            destek uygulanmıyor.
          </li>
        </ul>
      </section>

      {/* 6. BAŞVURU */}
      <section id="basvuru" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. İşbirliği Kuruluşu İçin Başvuru Süreci
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Heyeti organize edecek kuruluş için süreç özetle şöyle işliyor:
        </p>
        <div className="space-y-4">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1.</span> Program
            taslağı ve tahmini bütçeyle birlikte, faaliyet başlangıç
            tarihinden <strong>en az 1 ay önce</strong> DYS üzerinden
            Bakanlığa (İhracat Genel Müdürlüğü) onay başvurusunda bulunulur.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">2.</span>{" "}
            Başvurunun değerlendirmeye alınması için programa{" "}
            <strong>en az 8 şirketin</strong> katılımı gerekiyor (OSB/alt
            bölge destekleriyle örtüşen bazı özel durumlarda bu sayı 5&apos;e
            kadar inebiliyor).
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">3.</span> Onay
            sonrası, katılımcı şirket bilgileri (ticaret heyetinde EK A-1,
            alım heyetinde EK A-4 ve yabancı şirketler için EK A-9) heyet
            başlangıcından en geç 1 gün öncesine kadar DYS üzerinden
            tamamlanır.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">4.</span> Faaliyet
            tamamlandıktan sonra gerçekleşen giderler ve kesinleşmiş katılımcı
            bilgileri yine DYS üzerinden Bakanlığa bildirilir; destek ödemesi
            bu bildirim ve varsa Bakanlık yurt dışı temsilcisinin
            değerlendirmesi esas alınarak yapılır.
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Destek süresi, heyet programlarının her biri için yol hariç en fazla{" "}
          <strong>10 gün</strong>; koordinasyon amaçlı düzenlenen ön heyet
          için ise en fazla <strong>7 gün</strong>.
        </p>
      </section>

      {/* 7. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Programın mutlaka ikili iş görüşmesi içerdiğinden emin olun;
            yalnızca fuar ziyareti desteklenmiyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Uçak bileti ekonomi sınıfı olmalı; First/Business/Comfort
            sınıf bilet tutarının tamamı destek dışı
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Konaklama gideri kişi başı günlük 2.500 TL&apos;yi aşarsa
            aşan kısım karşılanmıyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Alım heyetinde davetli yabancı şirket için EK A-9 onayı
            olmadan ulaşım/konaklama gideri desteklenmiyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Aralarında organik bağ olan (aynı grup) şirketlerin birbiri
            yerine katılımı destek kapsamı dışında
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Yurt dışı faaliyetlerde Bakanlıkça uygun görülmeyen logo
            kullanımı tespit edilirse harcama tamamen desteklenmiyor
          </div>
        </div>
      </section>

      {/* 8. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://ticaret.gov.tr/data/63403a7b13b87692b0e3b9cb/Sekt%C3%B6rel%20Ticaret%20Heyeti%20ve%20Al%C4%B1m%20Heyeti%20Desteklerine%20%C4%B0li%C5%9Fkin%20Genelge%2016.11.2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı: Sektörel Ticaret Heyeti ve Alım Heyeti
              Desteklerine İlişkin Genelge (16.11.2026 güncel sürüm)
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr/data/69afdacb269de120c032b73a/5973%20Say%C4%B1l%C4%B1%20Karar.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı: 5973 Sayılı İhracat Destekleri Hakkında Karar
              (resmî metin, Madde 24 ve 29)
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr/destekler/ihracat-destekleri/5973-sayili-ihracat-destekleri-hakkinda-karara-iliskin-genelgeler/sektorel-ticaret-heyeti-ve-alim-heyeti-destekleri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı: Sektörel Ticaret Heyeti ve Alım Heyeti
              Destekleri (program sayfası)
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Şirketinizin Bir Sektörel Ticaret veya Alım Heyetine Katılım
            Fırsatını Birlikte Değerlendirelim
          </h3>
          <p className="leading-8 text-gray-700">
            Hangi ihracatçı birliğinin, odanın veya kümelenmenin sektörünüze
            ve hedef pazarınıza yönelik bir heyet planladığını araştırmaktan,
            katılım başvurunuzun ihracat destek dosyanızla (UR-GE, TURQUALITY,
            pazara giriş belgesi gibi diğer programlarla) nasıl
            bütünleşeceğine kadar süreci birlikte planlayabiliriz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Ayrıca{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              Destek Uygunluk Analizi hizmetimizi
            </Link>{" "}
            inceleyebilirsiniz.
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
              Bir şirket olarak doğrudan Ticaret Bakanlığı&apos;na bu destek
              için başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Destekten yararlanan ve DYS üzerinden başvuru yapan taraf
              işbirliği kuruluşudur (ihracatçı birliği, oda, TOBB, dernek vb.).
              Şirketler, bu kuruluşların düzenlediği bir heyete katılımcı
              olarak dahil oluyor; kendi adlarına ayrı bir destek başvurusu
              yapmıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Sadece fuar ziyareti amacıyla düzenlenen bir gezi bu kapsamda
              desteklenir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Genelgenin 6&apos;ncı maddesi gereği, ikili iş görüşmesi
              programı içermeyen sektörel ticaret heyeti/alım heyeti
              başvuruları Bakanlıkça değerlendirmeye alınmıyor; sadece fuar
              ziyareti veya yerinde pazar araştırması olarak organize edilen
              programlar da desteklenmiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              16 Kasım 2026 değişikliği hangi tür heyetleri ilgilendiriyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Yeni Madde 6/A, özellikle yurt içinde bir fuarla eş zamanlı
              düzenlenen sektörel alım heyetlerini ilgilendiriyor. EK A-9
              zorunluluğu ve Madde 8/13&apos;teki netleşme ise hem sektörel
              ticaret heyeti hem alım heyeti programlarını kapsıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Destek oranı her zaman %50 mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Temel oran %50, ancak faaliyet Bakanlığın belirlediği hedef
              ülkelere yönelikse 20 puan, hedef sektörlerdeyse 5 puan daha
              ekleniyor. İki ilave birden uygulanabiliyor ama toplam oran
              hiçbir durumda %75&apos;i geçemiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Heyete katılacak şirket sayısında bir alt sınır var mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. Genel kuralda bir heyet başvurusunun değerlendirmeye
              alınması için en az 8 şirketin katılımı gerekiyor. Yatırım
              teşvik sisteminin 4, 5 ve 6. bölge illerindeki veya alt bölge
              desteği kapsamındaki ilçelerdeki işbirliği kuruluşları ile
              sektörel dış ticaret şirketi/ihracat konsorsiyumu/e-ihracat
              konsorsiyumu statüsündeki kuruluşlar için bu sayı 5&apos;e
              kadar inebiliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Alıcı Şirket Bilgi Formu (EK A-9) kim tarafından onaylanıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Form işbirliği kuruluşu tarafından doldurulur ve Bakanlığın
              ilgili ülkedeki yurt dışı temsilcisi (Ticaret Müşaviri/Ataşesi
              veya görevlendirilen Bakanlık temsilcisi) tarafından onaylanır.
              Onay olmadan, alım heyetindeki davetli yabancı şirkete ilişkin
              ulaşım, konaklama ve acente hizmet giderleri desteklenmiyor.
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
          Sektörel ticaret heyeti ve alım heyeti desteği, yurt dışı pazarlara
          açılmak isteyen ihracatçı şirketler için hâlâ en düşük maliyetli
          yollardan biri; yeter ki doğru işbirliği kuruluşunun heyet
          takvimine zamanında dahil olunsun. 16 Kasım 2026&apos;daki
          değişiklikler büyük bir oran veya limit artışı getirmedi, ama hem
          fuarla birleşik alım heyetlerinde pratik bir kolaylık sağladı hem de
          davetli yabancı şirketlerin belgelendirilmesinde yeni bir disiplin
          getirdi. İşbirliği kuruluşlarının heyet planlamasını buna göre
          güncellemesi, katılımcı şirketlerin ise heyet duyurularını yakından
          takip etmesi gerekiyor.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar ve Hizmetler
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/destek-uygunluk-analizi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • DESTEK UYGUNLUK ANALİZİ</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Destek Uygunluk Analizi</h3>
          </Link>
          <Link
            href="/blog/ur-ge-destegine-nasil-basvurulur-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT DESTEKLERİ • UR-GE • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">UR-GE Desteğine Nasıl Başvurulur?</h3>
          </Link>
          <Link
            href="/blog/ihracatci-birligine-uye-olmak-zorunlu-mu-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT DESTEKLERİ • İHRACATÇI BİRLİĞİ ÜYELİĞİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">İhracatçı Birliğine Üye Olmak Zorunlu mu?</h3>
          </Link>
          <Link
            href="/blog/ticaret-bakanligi-ihracat-destekleri-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT DESTEKLERİ • TİCARET BAKANLIĞI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Ticaret Bakanlığı İhracat Destekleri (2026 Rehberi)</h3>
          </Link>
          <Link
            href="/blog/marka-turquality-genelgesi-degisikligi-fuar-destegi-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TİCARET BAKANLIĞI • MARKA VE TURQUALITY DESTEĞİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Marka ve TURQUALITY Genelgesi Değişikliği</h3>
          </Link>
          <Link
            href="/blog/pazara-giris-belgesi-destegi-sertifika-ruhsat-giderleri-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TİCARET BAKANLIĞI • PAZARA GİRİŞ BELGESİ DESTEĞİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Pazara Giriş Belgesi Desteği</h3>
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
                name: "Bir şirket olarak doğrudan Ticaret Bakanlığı'na bu destek için başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Destekten yararlanan ve DYS üzerinden başvuru yapan taraf işbirliği kuruluşudur (ihracatçı birliği, oda, TOBB, dernek vb.). Şirketler, bu kuruluşların düzenlediği bir heyete katılımcı olarak dahil oluyor; kendi adlarına ayrı bir destek başvurusu yapmıyor.",
                },
              },
              {
                "@type": "Question",
                name: "Sadece fuar ziyareti amacıyla düzenlenen bir gezi bu kapsamda desteklenir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Genelgenin 6'ncı maddesi gereği, ikili iş görüşmesi programı içermeyen sektörel ticaret heyeti/alım heyeti başvuruları Bakanlıkça değerlendirmeye alınmıyor; sadece fuar ziyareti veya yerinde pazar araştırması olarak organize edilen programlar da desteklenmiyor.",
                },
              },
              {
                "@type": "Question",
                name: "16 Kasım 2026 değişikliği hangi tür heyetleri ilgilendiriyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yeni Madde 6/A, özellikle yurt içinde bir fuarla eş zamanlı düzenlenen sektörel alım heyetlerini ilgilendiriyor. EK A-9 zorunluluğu ve Madde 8/13'teki netleşme ise hem sektörel ticaret heyeti hem alım heyeti programlarını kapsıyor.",
                },
              },
              {
                "@type": "Question",
                name: "Destek oranı her zaman %50 mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Temel oran %50, ancak faaliyet Bakanlığın belirlediği hedef ülkelere yönelikse 20 puan, hedef sektörlerdeyse 5 puan daha ekleniyor. İki ilave birden uygulanabiliyor ama toplam oran hiçbir durumda %75'i geçemiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Heyete katılacak şirket sayısında bir alt sınır var mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet. Genel kuralda bir heyet başvurusunun değerlendirmeye alınması için en az 8 şirketin katılımı gerekiyor. Yatırım teşvik sisteminin 4, 5 ve 6. bölge illerindeki veya alt bölge desteği kapsamındaki ilçelerdeki işbirliği kuruluşları ile sektörel dış ticaret şirketi/ihracat konsorsiyumu/e-ihracat konsorsiyumu statüsündeki kuruluşlar için bu sayı 5'e kadar inebiliyor.",
                },
              },
              {
                "@type": "Question",
                name: "Alıcı Şirket Bilgi Formu (EK A-9) kim tarafından onaylanıyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Form işbirliği kuruluşu tarafından doldurulur ve Bakanlığın ilgili ülkedeki yurt dışı temsilcisi (Ticaret Müşaviri/Ataşesi veya görevlendirilen Bakanlık temsilcisi) tarafından onaylanır. Onay olmadan, alım heyetindeki davetli yabancı şirkete ilişkin ulaşım, konaklama ve acente hizmet giderleri desteklenmiyor.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
