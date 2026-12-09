import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "İstihdamı Koruma Destek Programı 2028'e Uzatıldı: 2026-2 Dönemi Sonrası Ne Olacak? | Koray Akdağ",
  description: "7590 sayılı Kanun'la (31 Temmuz 2026, RG 33326) programın yasal dayanağı 31/12/2028'e uzatıldı. 2026-2 dönemi (1 Eylül-30 Kasım 2026) başvuruları kapandı; KOBİ 50M TL/büyük işletme 150M TL kredi limiti, referans dönem kuralları ve yeni dönem beklentisiyle güncel rehber.",
  keywords: [
    "İstihdamı Koruma Destek Programı",
    "İstihdamı Koruma Destek Programı 2028",
    "7590 sayılı kanun istihdamı koruma",
    "KOSGEB finansman desteği 2026",
    "imalat sanayi istihdam desteği",
    "istihdamı koruma kredi limiti hesaplama",
    "KOBİ istihdam koruma programı",
    "büyük işletme istihdamı koruma",
    "4447 sayılı kanun geçici 35 madde",
  ],
  alternates: {
    canonical: "/blog/istihdami-koruma-destek-programi-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="İstihdamı Koruma Destek Programı 2028'e Uzatıldı: 2026-2 Dönemi Sonrası Ne Olacak?"
      description="7590 sayılı Kanun'la (31 Temmuz 2026, RG 33326) programın yasal dayanağı 31/12/2028'e uzatıldı. 2026-2 dönemi (1 Eylül-30 Kasım 2026) başvuruları kapandı; KOBİ/büyük işletme kredi limitleri, referans dönem kuralları ve yeni dönem beklentisiyle güncel rehber."
      category="KOSGEB • İSTİHDAM DESTEĞİ • 2026-2028"
      date="Aralık 2026"
      readTime="13 Dakika"
      slug="istihdami-koruma-destek-programi-2026"
      programDurumu="kapali"
      sonBasvuruTarihi="30 Kasım 2026 (2026-2 dönemi)"
      coverImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    >
        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
          <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
            📌 Bu Rehberde Neler Bulacaksınız?
          </h2>
          <p className="mb-8 text-lg leading-9 text-gray-700">
            İstihdamı Koruma Destek Programı, imalat sanayinde faaliyet
            gösteren işletmelerin istihdamını korumaları karşılığında
            geri ödemesiz destek ve uygun koşullu kredi imkânı sunan,
            KOSGEB tarafından dönemsel olarak (belirli tarih
            aralıklarında açılıp kapanan &quot;dönem&quot;ler hâlinde)
            yürütülen bir destek mekanizmasıdır. Program şu ana kadar
            iki farklı dönemde, iki farklı kural setiyle uygulandı:{" "}
            <strong>2026-1 döneminde</strong> (3 Mart-30 Nisan 2026
            başvuru) hem 3.500 TL&apos;lik performans desteği hem de
            10 puanlık finansman desteği birlikte sunulmuştu.{" "}
            <strong>2026-2 döneminde</strong> (1 Eylül-30 Kasım
            2026 başvuru, şu an kapalı) ise kurallar değişti:
            performans desteği bu dönemde YOK, yalnızca finansman
            desteği (12 puana çıkarıldı) uygulanıyor ve kapsam artık
            büyük işletmeleri de kapsayacak şekilde genişletildi.
            Programın yasal süresi ise 7590 sayılı Kanun&apos;la 2028
            sonuna uzatıldı. Bu rehberi, hangi dönemin hangi kurala
            tabi olduğunu ve güncel yasal durumu net ayırt edecek
            şekilde güncelledik.
          </p>
          <ul className="space-y-4 text-lg text-gray-700">
            <li>✔ Programın yasal süresi neden 2026&apos;dan 2028&apos;e uzatıldı?</li>
            <li>✔ 2026-2 dönemi (1 Eylül-30 Kasım 2026) ile geçmiş dönem (2026-1) arasındaki fark</li>
            <li>✔ Kimler başvurabilir, hangi şart aranıyor?</li>
            <li>✔ Kredi limiti nasıl hesaplanıyor? (KOBİ ve büyük işletme, formüllü örnekler)</li>
            <li>✔ Referans dönem ve koruma dönemi hangi aylar?</li>
            <li>✔ Aralık 2026 itibarıyla başvuru durumu ve 2027&apos;de yeni dönem beklentisi</li>
            <li>✔ Şirketlerden gerçekçi örnek hesaplamalar</li>
            <li>✔ Dikkat edilmesi gereken kritik noktalar</li>
          </ul>
        </div>

        {/* GÜNCELLEME KUTUSU */}
        <div className="mt-10 rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🆕 Güncelleme (9 Aralık 2026): Program 2028&apos;e Kadar Uzatıldı
          </h2>
          <p className="leading-8 text-gray-700">
            31 Temmuz 2026 tarihli ve 33326 sayılı Resmî Gazete&apos;de
            yayımlanan <strong>7590 sayılı Kanun&apos;un 10. maddesi</strong>{" "}
            ile, programın yasal dayanağı olan 4447 sayılı İşsizlik
            Sigortası Kanunu geçici 35. maddesinin birinci fıkrasındaki
            &quot;31/12/2026&quot; ibaresi <strong>&quot;31/12/2028&quot;</strong>{" "}
            olarak değiştirildi; aynı cümlede İşsizlik Sigortası
            Fonu&apos;ndan ayrılacak kaynağın hesaplanmasına esas yıllara
            da &quot;2026 ve 2027&quot; eklendi. Yani İmalat Sanayinde
            İstihdamı Koruma Destek Programı, bu ayki hâliyle sona
            ermiyor: kanuni çerçeve 2028 sonuna kadar yürürlükte kalacak
            ve önümüzdeki dönemlerde yeni başvuru pencereleri açılması
            bekleniyor. Ancak bugün itibarıyla (9 Aralık 2026),
            aşağıda detaylandırılan <strong>2026-2 dönemi başvuruları
            30 Kasım 2026&apos;da kapanmış</strong> durumda ve KOSGEB
            henüz yeni bir dönem (2027-1) duyurusu yapmadı. Bu rehberi,
            hem güncel yasal durumu hem de kapanan son dönemin kurallarını
            (gelecekteki dönemler için de referans olması amacıyla)
            gösterecek şekilde güncelledik.
          </p>
        </div>

        {/* KISACA / TEK CÜMLE ÖZET */}
        <div className="mt-10 rounded-2xl border-2 border-[#071A2F] bg-white p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🎯 Kısaca: Program Ne Yapıyor?
          </h2>
          <p className="text-xl leading-9 text-gray-800">
            Programın yasal süresi 2028 sonuna kadar uzatıldı, ancak{" "}
            <strong>son açık dönem olan 2026-2&apos;de</strong> (başvuru:
            1 Eylül-30 Kasım 2026, şu an kapalı), <strong>2026 yılı
            Ocak-Haziran ayları ortalama SGK prim gün sayısını
            Temmuz-Aralık 2026 döneminde koruyan imalat sanayi
            işletmelerine</strong>{" "}
            kredi faizinin/kâr payının bir kısmını karşılayan{" "}
            <strong>finansman desteği</strong> sağlanıyordu; bu
            dönemde çalışan başına nakdi <strong>performans desteği
            (3.500 TL) yoktu</strong>, sadece finansman kanalı
            açıktı. Şirketin yeni personel almak zorunda olmaması,
            Ocak-Haziran 2026 döneminde çalıştırdığı kişi sayısını
            (prim günü olarak) Temmuz-Aralık 2026&apos;da düşürmeden
            sürdürmesinin yeterli olması gibi temel kurallar, 2027&apos;de
            açılacak yeni dönemler için de büyük olasılıkla benzer
            mantıkla devam edecektir. (Daha eski 2026-1 döneminde hem
            3.500 TL performans desteği hem finansman desteği birlikte
            sunulmuştu ve referans dönem Kasım-Aralık 2025&apos;ti. Bu
            eski dönemin kuralları Bölüm 3&apos;te ayrıca özetlenmiştir.)
          </p>
        </div>

        {/* İÇİNDEKİLER */}
        <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
            📑 İçindekiler
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Link href="#nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              1. Program Nedir, Neden Önemli?
            </Link>
            <Link href="#kimler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              2. Kimler Başvurabilir?
            </Link>
            <Link href="#tutarlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              3. Destek Türleri, Tutarları ve Kredi Limiti Formülü
            </Link>
            <Link href="#ornekler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              4. Şirketlerden Gerçekçi Örnek Hesaplamalar
            </Link>
            <Link href="#sektorler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              5. Hangi Sektörler Hangi Destekten Yararlanıyor?
            </Link>
            <Link href="#takvim" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              6. Başvuru Süreci ve Eylül 2026 İtibarıyla Durum
            </Link>
            <Link href="#surec" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              7. Adım Adım Süreç ve Ödeme Mekanizması
            </Link>
            <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              8. Dikkat Edilmesi Gerekenler
            </Link>
            <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              9. Sık Sorulan Sorular
            </Link>
            <Link href="#sonuc" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
              10. Sonuç
            </Link>
          </div>
        </div>

        {/* 1. BÖLÜM */}
        <section id="nedir" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            1. Program Nedir, Neden Önemli?
          </h2>
          <p className="mb-6 text-lg leading-9 text-gray-700">
            İstihdamı Koruma Destek Programı, imalat sanayinde üretim
            sürekliliğini korumak, işverenlerin personel maliyetlerini
            hafifletmek ve işletmelerin finansmana erişimini
            kolaylaştırmak amacıyla 2026 yılında hayata geçirilen bir
            destek mekanizmasıdır. Program, 4447 sayılı Kanun&apos;un
            geçici 35. maddesi uyarınca İşsizlik Sigortası Fonu
            kaynaklarıyla, Sanayi ve Teknoloji Bakanlığı ile KOSGEB
            tarafından uygulanıyor. Bu maddenin uygulama süresi, 31
            Temmuz 2026 tarihli ve 33326 sayılı Resmî Gazete&apos;de
            yayımlanan <strong>7590 sayılı Kanun&apos;un 10.
            maddesi</strong> ile 31/12/2026&apos;dan <strong>31/12/2028&apos;e
            uzatıldı</strong>, yani program tek seferlik bir uygulama
            değil, en az 2028 sonuna kadar sürecek kalıcı bir mekanizma.
            KOSGEB&apos;in duyurusuna göre 2026-2 döneminde hem
            KOBİ&apos;ler hem de büyük işletmeler finansman desteği
            başvurusunu KOSGEB e-hizmetleri üzerinden yapmıştı.
          </p>
          <div className="my-10 rounded-2xl border border-blue-200 bg-blue-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-[#071A2F]">
              📌 Programın Öne Çıkan Amaçları
            </h3>
            <ul className="space-y-4 text-lg text-gray-700">
              <li>✔ İmalat sanayinde mevcut istihdam seviyesinin korunması</li>
              <li>✔ Özellikle emek yoğun sektörlerde işten çıkarmaların önüne geçilmesi</li>
              <li>✔ Üretim sürekliliğinin ve tedarik zincirinin güçlendirilmesi</li>
              <li>✔ İşletmelerin uygun koşullu krediyle finansmana erişiminin kolaylaştırılması</li>
              <li>✔ Rekabet gücü zayıflayan alt sektörlere hedefli destek sağlanması</li>
            </ul>
          </div>
          <p className="leading-8 text-gray-700">
            Program, tarihe göre iki ayrı destek unsurunu barındırabiliyor:
            belirli emek yoğun sektörlerde çalışan başına doğrudan
            ödenen <strong>geri ödemesiz performans desteği</strong>{" "}
            (2026-1 döneminde vardı, 2026-2&apos;de yok) ve imalat
            sanayinin geneline yönelik <strong>kredi faiz/kâr payı
            desteği</strong> (her iki dönemde de mevcut). Ağustos 2026
            itibarıyla KOSGEB, sadece bu program üzerinden 17.843
            işletmeye 11,2 milyar TL destek sağlandığını ve 685.953
            istihdamın korunmasına katkı sunulduğunu açıkladı. Bu da
            programın klasik KOSGEB hibelerine kıyasla çok daha büyük
            bir bütçeyle tasarlandığını gösteriyor.
          </p>
          <div className="mt-10 rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-8">
            <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
              🆕 2026-2 Dönemi (1 Eylül-30 Kasım 2026): Ne Değişti?
            </h3>
            <p className="mb-4 leading-8 text-gray-700">
              28 Ağustos 2026&apos;da KOSGEB &quot;İstihdamı Koruma
              Destek Programının Kapsamı Genişletildi&quot; başlıklı
              duyuruyla yeni bir başvuru dönemini (2026-2) açtı. Bu
              dönemde geçerli başlıca kurallar:
            </p>
            <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-emerald-600">
              <li><strong>Performans desteği (3.500 TL) bu dönemde uygulanmıyor</strong>: sadece finansman desteği açık.</li>
              <li>Finansman desteğinde destek puanı <strong>10 puandan 12 puana</strong> çıkarıldı.</li>
              <li>Kredi limiti KOBİ&apos;ler için <strong>50 milyon TL</strong>, büyük işletmeler için <strong>150 milyon TL</strong>&apos;ye kadar.</li>
              <li>Kapsam ilk kez <strong>büyük işletmeleri</strong> de içerecek şekilde genişletildi (önceki dönemde sadece KOBİ&apos;ler başvurabiliyordu).</li>
              <li>Referans dönem <strong>Ocak-Haziran 2026</strong>, koruma dönemi <strong>Temmuz-Aralık 2026</strong> olarak belirlendi (önceki dönemden farklı).</li>
              <li>Kredi vadesi yine azami 36 ay, anapara ödemesiz dönem azami 6 ay. Faiz sabit en fazla %37 veya TLREF+1, komisyon kredinin %1&apos;ini geçemez.</li>
              <li>Geri ödemesiz destek tutarı yalnızca vergi dairesi ve SGK prim borcu ödemesinde kullanılabiliyor.</li>
            </ul>
          </div>
        </section>

        {/* 2. KİMLER BAŞVURABİLİR */}
        <section id="kimler" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            2. Kimler Başvurabilir, Kimler Başvuramaz?
          </h2>
          <p className="mb-8 text-lg leading-9 text-gray-700">
            Programdan yararlanmak isteyen işletmelerin hem sektörel hem
            de istihdam ile ilgili belirli koşulları sağlaması
            gerekiyor. Başvuru öncesinde aşağıdaki kriterlerin
            tamamının karşılandığından emin olunmalıdır.
          </p>
          <div className="mb-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
            <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
              ❓ Mevcut Personel mi, Yeni İşe Alım mı? En Çok Karıştırılan Nokta
            </h3>
            <p className="mb-4 leading-8 text-gray-700">
              Programın adı (&quot;istihdamı <strong>koruma</strong>&quot;)
              zaten cevabı veriyor: KOBİ&apos;ler ve genel imalat
              işletmeleri için bu program <strong>yeni personel almayı
              değil, mevcut personeli işten çıkarmamayı</strong>
              destekliyor. Somut bir kişi sayısı şartı yok; ölçüt tamamen
              göreceli: kendi geçmiş ortalamanıza göre.
            </p>
            <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-500">
              <li><strong>KOBİ / genel imalat işletmesi iseniz:</strong> referans döneminizdeki ortalama aylık prim gün sayınızı (2026-2&apos;de Ocak-Haziran 2026, 2026-1&apos;de Kasım-Aralık 2025), koruma dönemi boyunca (en az 6 ay) koruyor veya aşıyor olmanız yeterli. 40 çalışanla başladıysanız 41. kişiyi işe almanız gerekmiyor; 40 kişiyi (veya eşdeğer prim gününü) korumanız yeterli.</li>
              <li><strong>Yatırım teşvik belgeli büyük ölçekli işletme iseniz:</strong> Durum farklı. Bu işletmelerin, bu programdan bağımsız olarak zaten teşvik belgelerinde taahhüt ettikleri bir &quot;ilave istihdam&quot; (yeni yaratılacak iş) sayısı var. Destek/kredi almak için, tamamlama vizesini takip eden 6 aylık dönemde toplam SGK prim gün bildiriminin, <strong>taahhüt edilen ilave istihdamın yarısı × 180 gün</strong> eşiğine ulaşması gerekiyor; yani burada gerçekten yeni personel alıp sürdürmeleri gerekiyor (detaylı hesaplama için Bölüm 4, Örnek 3&apos;e bakınız).</li>
            </ul>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
              <h3 className="mb-6 text-2xl font-bold text-green-700">
                ✅ Başvuru Şartları
              </h3>
              <ul className="space-y-4 text-gray-700">
                <li>✔ Merkez veya şube ana ya da yan faaliyetinin NACE Kodu Kısım C (İmalat) altında olması</li>
                <li>✔ KOBİ statüsünde ise KOBİ Bilgi Sistemi kaydının ve beyannamesinin güncel olması</li>
                <li>✔ 2026-2 döneminde: 2026 yılı Ocak-Haziran ortalama aylık prim gün sayısını Temmuz-Aralık 2026&apos;da koruyor olmak (2026-1 döneminde katılanlar için referans Kasım-Aralık 2025&apos;ti)</li>
                <li>✔ İstihdam koruma döneminin en az 6 ay olması</li>
                <li>✔ Referans dönemde ortalama prim gün sayısının sıfırdan büyük olması (sigortalı çalıştırmayan işyerleri kapsam dışıdır)</li>
                <li>✔ 2026-2 döneminde artık büyük işletmeler de başvurabiliyor (önceki dönemde sadece KOBİ&apos;ler kapsamdaydı)</li>
                <li>✔ KOSGEB&apos;e vadesi geçmiş borcunun bulunmaması (ödeme talebi aşamasında sistem tarafından kontrol edilir)</li>
                <li>✔ Programın öngördüğü taahhütname ve başvuru formunun eksiksiz sunulması</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
              <h3 className="mb-6 text-2xl font-bold text-red-700">
                ❌ Başvuramayacak / Dikkat Edilmesi Gereken Durumlar
              </h3>
              <ul className="space-y-4 text-gray-700">
                <li>❌ İmalat sanayi dışında faaliyet gösteren işletmeler</li>
                <li>❌ Referans döneminde ortalama prim gün sayısı sıfır olan veya sigortalı çalıştırmadığı için beyanname vermeyen işyerleri</li>
                <li>❌ Referans dönem ortalamasını koruma dönemi boyunca sağlayamayan işletmeler</li>
                <li>❌ KOBİ Bilgi Sistemi kaydı veya beyannamesi güncel olmayan KOBİ&apos;ler</li>
                <li>❌ Vadesi geçmiş KOSGEB borcu bulunan işletmeler (ödeme talepleri sistem tarafından engellenir)</li>
                <li>❌ Finansman desteği kapsamında kullandığı krediye ilişkin ödenmemiş taksidi bulunan işletmeler (ödeme talebi yapamaz)</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50 p-8">
            <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
              📐 İstihdam Korunmuş Sayılma Yöntemleri
            </h3>
            <p className="mb-4 leading-8 text-gray-700">
              Bir işyerinin istihdamı koruduğu, aşağıdaki iki yöntemden
              biriyle tespit ediliyor (kıyaslama noktası, başvurulan
              döneme göre değişir: 2026-2 döneminde Ocak-Haziran 2026
              ortalaması, 2026-1 döneminde Kasım-Aralık 2025
              ortalamasıdır):
            </p>
            <ol className="ml-6 list-decimal space-y-3 text-gray-700 marker:font-bold marker:text-blue-600">
              <li>Ödeme talep edilen ayın prim gün sayısının, referans dönem ortalamasına eşit veya fazla olması</li>
              <li>Koruma dönemi başından ödeme talep edilen aya kadarki ortalamanın, referans dönem ortalamasına eşit veya fazla olması</li>
            </ol>
            <p className="mt-4 leading-8 text-gray-700">
              Prim gün ortalamasında küsuratlar dikkate alınmıyor. Performans
              desteği, istihdamın korunduğu her ay için sistem tarafından
              (referans dönemi ortalama prim gün sayısı ÷ 30) × 3.500 TL
              formülüyle hesaplanıyor (bkz. Bölüm 3 ve Örnek 1).
            </p>
          </div>
          <div className="mt-12 rounded-2xl border border-blue-200 bg-blue-50 p-8">
            <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
              🏭 İşletme Ölçeğine Göre Başvuru Kanalı
            </h3>
            <p className="mb-4 leading-8 text-gray-700">
              KOSGEB&apos;in 28 Ağustos 2026 tarihli duyurusuna göre
              2026-2 döneminde finansman desteği başvurusu KOSGEB
              e-hizmetleri üzerinden alınıyor:
            </p>
            <div className="rounded-xl border-l-4 border-orange-500 bg-white p-6">
              <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
                <li><strong>KOBİ ölçeğindeki işletmeler</strong>: kredi limiti üst sınırı 50 milyon TL.</li>
                <li><strong>Büyük işletmeler</strong>: ilk kez bu dönemde kapsama alındı, kredi limiti üst sınırı 150 milyon TL.</li>
              </ul>
            </div>
            <p className="mt-6 leading-8 text-gray-700">
              Aynı destek unsuru için KOSGEB ile Sanayi ve Teknoloji
              Bakanlığı&apos;ndan birlikte destek alınamaz. İşletmenin KOBİ
              niteliği, başvuru formunun sistem üzerinden ilk onaylandığı
              tarihteki güncel İşletme Beyanı bilgilerine göre belirlenir.
              Bu nedenle başvuru öncesinde İşletme Beyanı&apos;nın güncel
              olduğundan emin olunması kritik önem taşır.
            </p>
          </div>
        </section>

        {/* 3. TUTARLAR */}
        <section id="tutarlar" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            3. Destek Türleri ve Tutarları
          </h2>
          <p className="mb-8 text-lg leading-9 text-gray-700">
            Program iki farklı destek unsurunu barındırabiliyor:
            belirli emek yoğun sektörlere özgü <strong>geri ödemesiz
            performans desteği</strong> ve imalat sanayinin geneline
            yönelik <strong>kredi + faiz/kâr payı desteği</strong>
            (finansman desteği). Ancak bu iki unsur her dönemde birlikte
            sunulmuyor: <strong>son açık dönem olan 2026-2&apos;de
            (1 Eylül-30 Kasım 2026, şu an kapalı) sadece finansman desteği
            vardı, performans desteği bu dönemde uygulanmamıştı.</strong> Aşağıdaki
            tablo her iki dönemi ayrı ayrı gösteriyor.
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full text-left">
              <thead className="bg-[#071A2F] text-white">
                <tr>
                  <th className="p-5">Kalem</th>
                  <th className="p-5">2026-1 Dönemi (kapandı)</th>
                  <th className="p-5">2026-2 Dönemi (kapandı)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-5 font-semibold">Başvuru Tarihleri</td>
                  <td className="p-5">3 Mart - 30 Nisan 2026</td>
                  <td className="p-5">1 Eylül - 30 Kasım 2026</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-5 font-semibold">Referans Dönem</td>
                  <td className="p-5">Kasım-Aralık 2025 ortalama prim günü</td>
                  <td className="p-5">Ocak-Haziran 2026 ortalama prim günü</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-5 font-semibold">Koruma Dönemi</td>
                  <td className="p-5">Ocak-Aralık 2026</td>
                  <td className="p-5">Temmuz-Aralık 2026</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-5 font-semibold">Performans Desteği</td>
                  <td className="p-5">Var: tekstil/giyim/deri/mobilya/düğme-fermuar, çalışan başına aylık 3.500 TL (KOBİ üst limiti 10.458.000 TL)</td>
                  <td className="p-5 font-semibold text-red-600">Yok</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-5 font-semibold">Finansman Desteği Puanı</td>
                  <td className="p-5">10 puana kadar</td>
                  <td className="p-5">12 puana kadar</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-5 font-semibold">Kredi Üst Limiti</td>
                  <td className="p-5">İşletme başına 50.000.000 TL</td>
                  <td className="p-5">KOBİ: 50.000.000 TL · Büyük işletme: 150.000.000 TL</td>
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="p-5 font-semibold">Kimler Başvurabilir</td>
                  <td className="p-5">Sadece KOBİ&apos;ler</td>
                  <td className="p-5">KOBİ&apos;ler + büyük işletmeler</td>
                </tr>
                <tr>
                  <td className="p-5 font-semibold">Kredi Vadesi</td>
                  <td className="p-5" colSpan={2}>Azami 36 ay (ilk 6 ayı anapara ödemesiz), faiz sabit %37 azami veya TLREF+1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Not: 2026-1 döneminde başvurup onay alan işletmeler, kendi
            koruma dönemleri (Ocak-Aralık 2026) boyunca eski kurallara
            göre ödeme talep etmeye devam edebilir. Yeni başvuru yapacak
            işletmeler için geçerli olan, 2026-2 dönemi kurallarıdır.
          </p>
          <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
            <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
              💡 Destek Nasıl Ödeniyor?
            </h3>
            <p className="leading-8 text-gray-700">
              <strong>Son açık dönem olan 2026-2&apos;de</strong> işletme
              KOSGEB&apos;in protokollü olduğu bir banka veya finans
              kuruluşundan kredi kullanır; anaparayı kendisi öderken
              faiz/kâr payı yükünün <strong>12 puana kadar olan
              kısmı</strong> KOSGEB tarafından geri ödemesiz olarak
              karşılanır; ödeme SGK&apos;nın banka hesabına veya
              işletmenin Go Dijital Cüzdan hesabına aktarılır ve bu tutar
              yalnızca vergi dairesi ile SGK prim borçlarının ödenmesinde
              kullanılabilir. Bu dönemde nakdi/performans desteği talep
              edilemez. (2026-1 döneminde katılmış olan işletmeler,
              kendi koruma dönemleri boyunca eski kurala göre
              (performans desteğinde çalışan başına aylık 3.500 TL,
              işletme/SGK hesabına veya Go Dijital Cüzdan&apos;a
              aktarılarak, finansman desteğinde 10 puana kadar)
              ödeme talep etmeye devam edebiliyor.) Aynı destek unsuru
              için KOSGEB&apos;ten eş zamanlı çifte ödeme yapılmaz.
            </p>
          </div>
          <div className="mt-10 rounded-2xl border border-purple-200 bg-purple-50 p-8">
            <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
              🧮 Kredi Limiti Nasıl Hesaplanıyor?
            </h3>
            <p className="mb-6 leading-8 text-gray-700">
              <strong>Son açık dönem olan 2026-2&apos;de</strong>{" "}
              geçerli olan formül:
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border bg-white p-6">
                <h4 className="mb-3 text-lg font-bold text-[#071A2F]">KOBİ&apos;ler ve Büyük İşletmeler (2026-2)</h4>
                <p className="text-gray-700">
                  2026 Ocak-Haziran dönemine ait muhtasar ve prim
                  hizmet beyannamelerinde beyan edilen, destek
                  kapsamındaki işyerleri bazında prime esas kazanç
                  toplamının aylık ortalaması, koruma dönemindeki ay
                  sayısının altıda biriyle çarpılır (6 aylık Temmuz-Aralık
                  2026 koruma döneminde çarpan 1). Bakanlığın belirlediği
                  teknik kriterlere uyan işletmelerde bu tutar bir kat
                  artırımlı (2 katı) uygulanabilir. KOBİ&apos;lerde üst
                  limit 50.000.000 TL, büyük işletmelerde 150.000.000
                  TL&apos;dir. Kredi kullanımı tek seferde yapılmalıdır.
                </p>
              </div>
              <div className="rounded-xl border bg-white p-6">
                <h4 className="mb-3 text-lg font-bold text-[#071A2F]">Yatırım Teşvik Belgeli İşletmeler (2026-2)</h4>
                <p className="text-gray-700">
                  9903 sayılı Cumhurbaşkanı Kararı&apos;nın 18. maddesinin
                  beşinci fıkrası uyarınca düzenlenen teşvik belgesine
                  sahip işletmeler için: teşvik belgesinde öngörülen ilave
                  istihdam sayısı × başvuru yılının Ocak ayı brüt asgari
                  ücreti × 6. Bu kural 1 Eylül 2026 tarihli güncel
                  Yönerge&apos;de yer alıyor, 2026-1 Yönergesi&apos;nde yoktu:
                  Bölüm 4, Örnek 3&apos;te ayrıca gösterilmiştir.
                </p>
              </div>
            </div>
            <p className="mt-6 leading-8 text-gray-700">
              Aşağıdaki bölümde bu formülleri gerçekçi şirket
              örnekleriyle adım adım hesaplıyoruz.
            </p>
          </div>
        </section>

        {/* 4. ÖRNEK HESAPLAMALAR */}
        <section id="ornekler" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            4. Şirketlerden Gerçekçi Örnek Hesaplamalar
          </h2>
          <p className="mb-10 text-lg leading-9 text-gray-700">
            Aşağıdaki örnekler, resmî yönetmelikteki formüller
            kullanılarak hazırlanmış varsayımsal şirket senaryolarıdır;
            gerçek şirket adları veya verileri değildir. İlk iki örnek{" "}
            <strong>kapanmış 2026-1 dönemine</strong> ait (yeni
            başvuru yapacaklar için artık geçerli değil, sadece o
            dönemde katılmış işletmeler için referans niteliğinde);
            üçüncü ve dördüncü örnek <strong>son açık dönem olan 2026-2&apos;ye</strong>{" "}
            göre hazırlandı. Kendi işletmeniz için kesin tutar, SGK
            kayıtlarınız ve KOSGEB değerlendirmesiyle netleşir.
          </p>

          <div className="space-y-8">
            <div className="rounded-2xl border bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
                🧵 Örnek 1: Tekstil KOBİ&apos;si (2026-1 Dönemi, Performans Desteği: kapandı)
              </h3>
              <p className="mb-4 leading-8 text-gray-700">
                <strong>Anadolu Tekstil Ltd. Şti.</strong>, NACE 13
                kapsamında konfeksiyon üretimi yapan, 40 çalışanlı bir
                KOBİ. 2025 Kasım-Aralık referans döneminde ortalama 40
                çalışanın tamamı 30 prim günü üzerinden bildirilmiş.
              </p>
              <div className="rounded-xl border-l-4 border-orange-500 bg-orange-50 p-6">
                <p className="text-gray-700">
                  Referans dönem ortalaması 40 × 30 = 1.200 prim günü.
                  Ödeme talep edilen ayda (örneğin Ağustos) toplam prim
                  günü bu ortalamaya eşit veya fazlaysa (ya da koruma
                  döneminin başından itibarenki ortalama referansa eşit
                  veya fazlaysa) istihdam korunmuş sayılır. Destek, o
                  ayın fiilî prim gününe değil, referans dönem
                  ortalamasına göre hesaplanır:
                </p>
                <ul className="ml-6 mt-3 list-disc space-y-2 text-gray-700 marker:text-orange-600">
                  <li>(1.200 ÷ 30) × 3.500 TL = <strong>140.000 TL</strong></li>
                  <li>İstihdam korunamayan aylar için ödeme talebi sistem tarafından engellenir</li>
                  <li>Performans desteği toplam üst limiti 249 çalışan üzerinden 360 prim gün karşılığı olarak 10.458.000 TL&apos;dir</li>
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
                ⚙️ Örnek 2: Makine İmalatçısı KOBİ (2026-1 Dönemi, Eski Finansman Formülü: kapandı)
              </h3>
              <p className="mb-4 leading-8 text-gray-700">
                <strong>Ege Makine San. Tic. A.Ş.</strong>, NACE 28
                kapsamında 25 çalışanlı bir makine üreticisi (performans
                desteği kapsamındaki beş sektörün dışında olduğu için
                2026-1&apos;de finansman desteğine başvurabilen bir
                işletme). 2025 Kasım-Aralık referans döneminde tüm
                çalışanların aylık ortalama prime esas kazanç toplamı
                750.000 TL.
              </p>
              <div className="rounded-xl border-l-4 border-orange-500 bg-orange-50 p-6">
                <p className="text-gray-700">Kredi limiti hesaplaması:</p>
                <ul className="ml-6 mt-3 list-disc space-y-2 text-gray-700 marker:text-orange-600">
                  <li>2026-1 Yönergesi&apos;ne göre kredi tutarı, referans dönemi aylık ortalama prime esas kazanç tutarını geçemez: en fazla <strong>750.000 TL</strong></li>
                  <li>İşletme başına üst limit 50.000.000 TL, kredi kullanımının 2026 Haziran ayı sonuna kadar yapılması gerekiyordu</li>
                  <li>Bu tutar üzerinden kullanılan kredinin faiz/kâr payının 10 puana kadarlık kısmı geri ödemesiz karşılanır</li>
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
                🏭 Örnek 3: Yatırım Teşvik Belgeli İşletme (2026-2 Dönemi Kuralı)
              </h3>
              <p className="mb-4 leading-8 text-gray-700">
                <strong>Marmara Otomotiv Yan Sanayi A.Ş.</strong>,
                yatırım teşvik belgesinde 50 kişilik ilave istihdam
                taahhüt etmiş büyük ölçekli bir üretici. 2026 Ocak ayı
                brüt asgari ücret 33.030 TL.
              </p>
              <div className="rounded-xl border-l-4 border-orange-500 bg-orange-50 p-6">
                <p className="text-gray-700">1) Kredi limiti hesaplaması:</p>
                <ul className="ml-6 mt-3 list-disc space-y-2 text-gray-700 marker:text-orange-600">
                  <li>50 kişi × 33.030 TL × 6 = <strong>9.909.000 TL</strong></li>
                  <li>50.000.000 TL üst limitinin altında kaldığı için tutarın tamamı geçerli olabilir</li>
                </ul>
              </div>
              <div className="mt-4 rounded-xl border-l-4 border-red-500 bg-red-50 p-6">
                <p className="text-gray-700">2) Desteği fiilen hak etmek için (bu, kredi limitinden ayrı bir şart):</p>
                <ul className="ml-6 mt-3 list-disc space-y-2 text-gray-700 marker:text-red-600">
                  <li>Tamamlama vizesi en geç 1 Haziran 2028&apos;e kadar alınmalı</li>
                  <li>Vizeyi takip eden 6 aylık dönemde toplam SGK prim gün bildirimi, (50 ÷ 2) × 180 = <strong>4.500 prim günü</strong> eşiğine ulaşmalı</li>
                  <li>Yani Marmara Otomotiv, 50 kişilik taahhüdün tamamını değil, en az yarısını (25 kişi eşdeğeri) 6 ay boyunca fiilen istihdam etmiş olmalı</li>
                </ul>
              </div>
              <p className="mt-4 text-sm text-gray-500">
                Not: Asgari ücret formülde brüt mü net mi esas
                alınacağı Bakanlık tebliğiyle netleşecektir; bu örnekte
                Ocak 2026 brüt asgari ücret (33.030 TL) kullanılmıştır.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-emerald-500 bg-white p-8 shadow-sm">
              <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
                ⚙️ Örnek 4: Metal İşleme KOBİ&apos;si (2026-2 Dönemi, Şu An Açık: Sadece Finansman Desteği)
              </h3>
              <p className="mb-4 leading-8 text-gray-700">
                <strong>Trakya Metal İşleme Ltd. Şti.</strong>, NACE 25
                kapsamında metal işleme yapan bir KOBİ. 2026 Ocak-Haziran
                döneminde, destek kapsamındaki işyerlerinde beyan edilen
                prime esas kazanç toplamının aylık ortalaması 1.200.000 TL.
                İşletme Temmuz-Aralık 2026 boyunca bu seviyeyi (prim günü
                olarak) koruyor.
              </p>
              <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-6">
                <p className="text-gray-700">Kredi limiti hesaplaması:</p>
                <ul className="ml-6 mt-3 list-disc space-y-2 text-gray-700 marker:text-emerald-600">
                  <li>Aylık ortalama prime esas kazanç: <strong>1.200.000 TL</strong> → kredi limiti bu tutar kadar</li>
                  <li>Finansal/Ar-Ge yetkinliği varsa bir kat artırımla ≈ <strong>2.400.000 TL</strong></li>
                  <li>50.000.000 TL (KOBİ üst limiti) altında kaldığı için tutarın tamamı geçerli olabilir</li>
                  <li>Bu tutar üzerinden kullanılan kredinin faiz/kâr payının <strong>12 puana kadarlık</strong> kısmı KOSGEB tarafından geri ödemesiz karşılanır</li>
                  <li>İşletme bu dönemde ayrıca nakdi/performans desteği talep <strong>edemez</strong>: 2026-2&apos;de sadece finansman kanalı açık</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SEKTÖRLER */}
        <section id="sektorler" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            5. Hangi Sektörler Hangi Destekten Yararlanıyor?
          </h2>
          <p className="mb-10 text-lg leading-9 text-gray-700">
            <strong>Son açık dönem olan 2026-2&apos;de bu ayrımın bir
            önemi yoktu</strong>: performans desteği hiçbir sektör için
            uygulanmıyor, NACE Kısım C (İmalat) altındaki tüm KOBİ ve
            büyük işletmeler yalnızca finansman kanalından
            yararlanabiliyor. Aşağıdaki sektör ayrımı, geri ödemesiz
            performans desteğinin uygulandığı 2026-1 dönemi için
            geçerliydi ve o dönemde katılmış işletmeleri ilgilendiriyor.
          </p>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border bg-white p-8 shadow-sm">
              <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
                🧵 Performans Desteği Kapsamındaki NACE Kodları
              </h3>
              <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
                <li><strong>NACE 13</strong> – Tekstil ürünlerinin imalatı</li>
                <li><strong>NACE 14</strong> – Giyim eşyalarının imalatı</li>
                <li><strong>NACE 15</strong> – Deri ve ilgili ürünlerin imalatı</li>
                <li><strong>NACE 31</strong> – Mobilya imalatı</li>
                <li><strong>NACE 32.99.02</strong> – Düğme, fermuar ve benzeri ürünlerin imalatı</li>
              </ul>
            </div>
            <div className="rounded-2xl border bg-white p-8 shadow-sm">
              <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
                🏗️ Finansman Desteği Kapsamındaki İşletmeler
              </h3>
              <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
                <li>Yukarıdaki beş sektör dışındaki tüm imalat sanayi KOBİ&apos;leri</li>
                <li>Metal, makine, kimya, gıda, plastik gibi diğer imalat alt sektörleri</li>
                <li>Uygun koşullu kredi ile faiz/kâr payı desteğinden yararlanabilir</li>
                <li>Kredi kullandırımı, protokollü bankanın kendi değerlendirme sürecine de tabidir</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5. TAKVİM */}
        <section id="takvim" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            6. Başvuru Süreci ve Aralık 2026 İtibarıyla Durum
          </h2>
          <div className="mb-8 rounded-2xl border-l-4 border-blue-500 bg-blue-50 p-6">
            <p className="leading-8 text-gray-700">
              <strong>Güncelleme (9 Aralık 2026):</strong> 2026-2 dönemi
              başvuruları, 30 Ekim 2026 tarihli duyuruyla uzatılan
              son tarih olan <strong>30 Kasım 2026&apos;da kapandı</strong>.
              Aynı zamanda programın yasal çerçevesi 7590 sayılı
              Kanun&apos;la 2028 sonuna kadar uzatıldığı için, KOSGEB&apos;in
              önümüzdeki aylarda yeni bir dönem (muhtemelen 2027-1)
              açması bekleniyor; ancak bu rehberin yayımlandığı tarihte
              resmî bir yeni dönem duyurusu bulunmuyor.
            </p>
          </div>
          <p className="mb-8 text-lg leading-9 text-gray-700">
            Program dönemsel olarak yürütülüyor; her dönemin kendi
            başvuru tarih aralığı var. 2026-2 dönemi başvuruları{" "}
            <strong>kapandı</strong>, yeni dönem henüz duyurulmadı.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#071A2F]">2026-2 Dönemi Başvuru Tarihi</h3>
              <p className="text-gray-700 font-semibold">1 Eylül - 30 Kasım 2026 (kapandı)</p>
            </div>
            <div className="rounded-xl border p-6 shadow-sm">
              <h3 className="mb-3 text-xl font-bold text-[#071A2F]">2026-1 Dönemi Başvuru Tarihi</h3>
              <p className="text-gray-700">3 Mart - 30 Nisan 2026 (kapandı)</p>
            </div>
          </div>
          <div className="mt-10 rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              📅 Aralık 2026 İtibarıyla Durum ve 2027 Beklentisi
            </h3>
            <p className="leading-8 text-gray-700">
              28 Ağustos 2026&apos;da KOSGEB&apos;in yaptığı duyuruyla
              açılan 2026-2 dönemi başvuruları, 30 Kasım 2026&apos;da
              sona erdi. O dönemde sadece finansman desteği başvurusu
              alınmıştı; performans desteği (3.500 TL) için yeni başvuru
              kabul edilmemişti. 2026-1 döneminde (Mart-Nisan 2026) veya
              2026-2 döneminde başvurup onay almış işletmeler, kendi
              koruma dönemleri boyunca istihdamlarını korumaları
              koşuluyla ödeme talebinde bulunmaya devam edebiliyor. Henüz
              başvurmamış işletmeler için ise şu an aktif bir başvuru
              penceresi yok; ancak programın yasal süresinin 2028&apos;e
              uzatılmış olması, 2027 içinde yeni bir dönemin açılacağına
              işaret ediyor. Güncel duyurular KOSGEB&apos;in resmî
              internet sitesi ve KOBİ Bilgi Sistemi üzerinden
              yayımlanmaktadır; işletmelerin başvuruya hazır olmak için
              KOBİ Bilgi Sistemi kayıtlarını ve prim gün verilerini
              güncel tutması önerilir.
            </p>
          </div>
        </section>

        {/* 6. SÜREÇ */}
        <section id="surec" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            7. Adım Adım Süreç ve Ödeme Mekanizması
          </h2>
          <p className="mb-10 text-lg leading-9 text-gray-700">
            Süreç, başvurudan ödeme talebine kadar aşağıdaki adımları
            izler.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-xl border p-6 text-center shadow-sm">
              <div className="mb-4 text-5xl">🖥️</div>
              <h3 className="text-xl font-bold">1. Kayıt Kontrolü</h3>
              <p className="mt-3 text-sm text-gray-600">
                KOBİ Bilgi Sistemi kaydı ve beyannamesinin güncel olduğu teyit edilir.
              </p>
            </div>
            <div className="rounded-xl border p-6 text-center shadow-sm">
              <div className="mb-4 text-5xl">📝</div>
              <h3 className="text-xl font-bold">2. Başvuru Formu ve Taahhütname</h3>
              <p className="mt-3 text-sm text-gray-600">
                Başvuru formu doldurulur, taahhütname onaylanır.
              </p>
            </div>
            <div className="rounded-xl border p-6 text-center shadow-sm">
              <div className="mb-4 text-5xl">✅</div>
              <h3 className="text-xl font-bold">3. KOSGEB İncelemesi</h3>
              <p className="mt-3 text-sm text-gray-600">
                Sorumlu personel başvuruyu değerlendirip uygulama birimi onayına sunar.
              </p>
            </div>
            <div className="rounded-xl border p-6 text-center shadow-sm">
              <div className="mb-4 text-5xl">📊</div>
              <h3 className="text-xl font-bold">4. Koruma Dönemi Başlar</h3>
              <p className="mt-3 text-sm text-gray-600">
                Onay sonrası koruma dönemi başlar (2026-2&apos;de Temmuz-Aralık 2026, 6 ay), her ay istihdam korunmalıdır.
              </p>
            </div>
            <div className="rounded-xl border p-6 text-center shadow-sm">
              <div className="mb-4 text-5xl">📎</div>
              <h3 className="text-xl font-bold">5. Aylık Ödeme Talebi</h3>
              <p className="mt-3 text-sm text-gray-600">
                SGK prim gün kayıtları esas alınarak her ay için ödeme talep formu doldurulur.
              </p>
            </div>
            <div className="rounded-xl border p-6 text-center shadow-sm">
              <div className="mb-4 text-5xl">💸</div>
              <h3 className="text-xl font-bold">6. Desteğin Aktarılması</h3>
              <p className="mt-3 text-sm text-gray-600">
                Onaylanan destek SGK&apos;nın banka hesabına veya Go Dijital Cüzdan&apos;a aktarılır; yalnızca vergi dairesi ve SGK prim borcu ödemesinde kullanılabilir.
              </p>
            </div>
          </div>
          <div className="mt-12 rounded-2xl border border-yellow-300 bg-yellow-50 p-8">
            <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
              ⚠️ İstihdam Korumasının Ölçüm Şekli
            </h3>
            <p className="leading-8 text-gray-700">
              Destek tutarı, işletmenin referans döneme ait ortalama
              SGK prim gün sayısı esas alınarak hesaplanır (2026-2
              döneminde referans Ocak-Haziran 2026, koruma dönemi
              Temmuz-Aralık 2026). Ortalamanın altına düşülen aylar
              için finansman desteği talep edilemez; ayrıca aynı
              destek unsuru için eş zamanlı çifte ödeme yapılmaz.
            </p>
          </div>
        </section>

        {/* 7. DİKKAT EDİLECEKLER */}
        <section id="dikkat" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            8. Dikkat Edilmesi Gereken Noktalar
          </h2>
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
            <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-red-500">
              <li><strong>2026-2 döneminde (kapandı) performans desteği (3.500 TL) YOKTU</strong>: sadece finansman desteği başvurusu alınmıştı, yeni dönem açılana kadar bu konuda eski bilgiyle hareket etmeyin.</li>
              <li><strong>Program sona ermedi</strong>: 7590 sayılı Kanun&apos;la yasal süresi 31/12/2028&apos;e uzatıldı; yeni dönem duyurusu yapıldığında bu sayfa güncellenecektir.</li>
              <li>Destek, yalnızca <strong>imalat sanayinde (NACE Kısım C)</strong> faaliyet gösteren işletmeleri kapsar; hizmet ve ticaret sektörleri programın dışındadır.</li>
              <li>Referans dönem ortalama prim gün sayısının altına düşen aylar için finansman desteği talep edilemez; personel planlaması koruma dönemi (2026-2&apos;de Temmuz-Aralık 2026) boyunca dikkatle yönetilmelidir.</li>
              <li>Referans döneminde ortalama prim gün sayısı sıfır olan veya sigortalı çalıştırmadığı için beyanname vermeyen işyerleri programdan yararlanamaz.</li>
              <li>Kredi limiti formülle hesaplanır ve KOBİ&apos;lerde 50.000.000 TL, büyük işletmelerde 150.000.000 TL üst limitini aşamaz.</li>
              <li>Finansman desteğinde kredi anaparası işletme tarafından geri ödenir; KOSGEB yalnızca faiz/kâr payının 12 puana kadar olan kısmını karşılar.</li>
              <li>Kredi kullandırımı, KOSGEB ile protokol imzalamış banka ve finans kuruluşlarının kendi değerlendirme kriterlerine de tabidir.</li>
              <li>2026-1 ve 2026-2 dönemleri farklı kurallara tabidir; hangi döneme göre başvurduğunuzu/onay aldığınızı karıştırmayın.</li>
              <li>Güncel destek tutarları, üst limitler ve başvuru tarihleri zaman içinde güncellenebileceğinden, başvuru öncesinde KOSGEB&apos;in yürürlükteki Uygulama Yönetmeliği ve Yönergesi esas alınmalıdır.</li>
            </ul>
          </div>
        </section>

        {/* RESMÎ KAYNAKLAR */}
        <section className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            Resmî Kaynaklar
          </h2>
          <div className="rounded-2xl border border-gray-200 bg-white p-8">
            <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
              <li>
                <a href="https://www.resmigazete.gov.tr/eskiler/2026/07/20260731-2.htm" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
                  7590 sayılı Kanun, Madde 10 (31 Temmuz 2026 tarihli ve 33326 sayılı Resmî Gazete)
                </a> &ndash; 4447 sayılı Kanun geçici 35. maddesindeki uygulama süresinin 31/12/2028&apos;e uzatılması
              </li>
              <li>
                <a href="https://www.resmigazete.gov.tr/eskiler/2026/08/20260828-7.htm" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
                  İstihdamı Koruma Destek Programı Uygulama Yönetmeliğinde Değişiklik Yapılmasına Dair Yönetmelik (28 Ağustos 2026 tarihli ve 33354 sayılı Resmî Gazete)
                </a>
              </li>
              <li>
                <a href="https://www.kosgeb.gov.tr" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
                  KOSGEB &ndash; İstihdamı Koruma Destek Programı duyuruları
                </a>
              </li>
              <li>
                <a href="https://www.mevzuat.gov.tr/mevzuatmetin/1.5.4447.pdf" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
                  4447 sayılı İşsizlik Sigortası Kanunu (mevzuat.gov.tr)
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* 8. SSS */}
        <section id="sss" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            9. Sık Sorulan Sorular
          </h2>
          <div className="space-y-6">
            <div className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                İstihdamı Koruma Destek Programı hibe mi, kredi mi?
              </h3>
              <p className="leading-8 text-gray-700">
                Duruma göre değişir. <strong>Son açık dönem olan
                2026-2&apos;de</strong> sadece kredi + faiz desteği modeli
                vardı: işletme bankadan kredi kullanıyor, anaparayı
                kendisi ödüyor;
                KOSGEB faiz/kâr payının 12 puana kadarlık kısmını geri
                ödemesiz karşılar. Geçmiş 2026-1 döneminde ise tekstil,
                giyim, deri, mobilya ve düğme/fermuar sektörlerinde
                çalışan başına aylık 3.500 TL doğrudan geri ödemesiz
                (hibe niteliğinde) destek de vardı, ama bu, yeni
                başvurular için artık geçerli değil.
              </p>
            </div>
            <div className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                30 günden az prim günüm varsa destek nasıl hesaplanır?
              </h3>
              <p className="leading-8 text-gray-700">
                Performans desteği, fiilî prim gününe göre değil referans
                dönemi ortalama prim gün sayısına göre hesaplanır:
                istihdamın korunduğu her ay için (referans dönemi
                ortalama prim gün sayısı ÷ 30) × 3.500 TL. Önemli olan,
                ödeme talep edilen ayın (veya koruma döneminin başından
                itibarenki ortalamanın) prim gününün referans ortalamanın
                altına düşmemesidir. Örnek 1&apos;deki Anadolu Tekstil
                hesaplamasında bu mantık uygulanmıştır.
              </p>
            </div>
            <div className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                Hizmet veya ticaret sektöründeki bir şirket başvurabilir mi?
              </h3>
              <p className="leading-8 text-gray-700">
                Hayır. Program yalnızca imalat sanayinde faaliyet
                gösteren işletmeleri kapsamaktadır.
              </p>
            </div>
            <div className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                Program 2026&apos;da sona mı eriyor, yoksa yeni dönem gelecek mi?
              </h3>
              <p className="leading-8 text-gray-700">
                Program sona ermiyor. 31 Temmuz 2026 tarihli ve 33326
                sayılı Resmî Gazete&apos;de yayımlanan 7590 sayılı
                Kanun&apos;un 10. maddesiyle, programın yasal dayanağı
                olan 4447 sayılı Kanun geçici 35. maddesindeki uygulama
                süresi 31/12/2026&apos;dan <strong>31/12/2028&apos;e</strong>{" "}
                uzatıldı. 2026-2 dönemi başvuruları 30 Kasım 2026&apos;da
                kapanmış olsa da, bu yasal uzatma 2027 ve 2028&apos;de
                yeni başvuru dönemlerinin açılacağına işaret ediyor.
                Henüz başvurmamış işletmelerin, yeni dönem duyurusuna
                hazır olmak için Ocak-Haziran 2026 dönemine ait prime
                esas kazanç/prim gün verilerini ve KOBİ Bilgi Sistemi
                kayıtlarını güncel tutması önerilir.
              </p>
            </div>
            <div className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                Büyük işletmeler kredi limitini nasıl hesaplar?
              </h3>
              <p className="leading-8 text-gray-700">
                <strong>Son açık dönem olan 2026-2&apos;de:</strong> 2026
                Ocak-Haziran dönemine ait prime esas kazanç toplamının
                aylık ortalaması esas alınır (6 aylık koruma döneminde
                çarpan 1, teknik kriterlere uyanlarda 2 kat), 150.000.000
                TL üst limitini aşamaz (bkz. Örnek 4). <strong>Yatırım
                teşvik belgeli işletmeler için</strong> ise farklı bir
                formül var: teşvik belgesinde öngörülen ilave istihdam
                sayısı × başvuru yılının Ocak ayı brüt asgari ücreti × 6
                (bkz. Örnek 3). Bu yalnızca kredi limitini belirler;
                desteği fiilen hak etmek ayrı bir şarttır.
              </p>
            </div>
            <div className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                Bu programda mevcut çalışanlarım mı korunuyor, yoksa yeni personel mi almalıyım?
              </h3>
              <p className="leading-8 text-gray-700">
                KOBİ&apos;ler ve genel imalat işletmeleri için:
                <strong> mevcut çalışanlarınız</strong> korunuyor;
                somut bir kişi sayısı şartı yok, yalnızca referans
                dönem ortalama prim gün sayınızı koruma döneminde
                (en az 6 ay) koruyor olmanız yeterli. Yatırım teşvik
                belgeli büyük ölçekli işletmeler için ise durum farklı:
                bu işletmelerin teşvik belgesinde zaten taahhüt ettiği
                &quot;ilave istihdam&quot; sayısının en az yarısını,
                tamamlama vizesini takip eden 6 aylık dönemde
                (yarısı × 180 gün prim eşdeğeri) fiilen istihdam etmiş
                olması gerekiyor; bu grup için gerçekten yeni personel
                alıp sürdürme şartı var.
              </p>
            </div>
            <div className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                Destek tutarı her ay otomatik mi yatıyor?
              </h3>
              <p className="leading-8 text-gray-700">
                Hayır. İşletmenin her ay istihdamını koruduğunu SGK
                kayıtlarıyla göstermesi ve ödeme talep formunu
                sistem üzerinden doldurması gerekir; ödeme talepleri son
                ay dışında her ayın beşinci günü sonuna kadar yapılabilir.
                Onaylanan tutar SGK&apos;nın banka hesabına veya
                işletmenin Go Dijital Cüzdan hesabına aktarılır ve yalnızca
                vergi dairesi ile SGK prim borcu ödemesinde
                kullanılabilir.
              </p>
            </div>
            <div className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                Danışmanlık desteği almak zorunlu mu?
              </h3>
              <p className="leading-8 text-gray-700">
                Zorunlu değildir, ancak işletmenin hangi destek
                kanalına (performans mı finansman mı) uygun olduğunun
                doğru tespit edilmesi, kredi limiti formülünün doğru
                uygulanması, prim gün hesaplamalarının titizlikle
                takip edilmesi ve başvuru/ödeme talep süreçlerinin
                zamanında yürütülmesi alınacak destek tutarını
                doğrudan etkilemektedir.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 scroll-mt-24">
          <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
            <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
              🤝 İstihdamı Koruma Desteği Hesaplamanızı Birlikte Yapalım
            </h3>
            <p className="leading-8 text-gray-700">
              Şirketinizin çalışan sayısına ve varsa yatırım teşvik
              belgenize göre ne kadar destek ve kredi avantajından
              yararlanabileceğinizi doğru hesaplamak, çevrimiçi başvuru
              sürecini eksiksiz yönetmek için uzman desteği önemlidir.{" "}
              <Link href="/#contact" className="text-orange-600 underline">
                Şirketiniz için destek tutarını hesaplamamız amacıyla
                bizimle iletişime geçin.
              </Link>
            </p>
          </div>
        </section>

        {/* 9. SONUÇ */}
        <section id="sonuc" className="mt-24 scroll-mt-24">
          <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
            10. Sonuç
          </h2>
          <p className="mb-8 text-lg leading-9 text-gray-700">
            İstihdamı Koruma Destek Programı dönemsel olarak işliyor ve
            her dönemin kuralları farklı olabiliyor. <strong>Son açık
            dönem olan 2026-2&apos;de (1 Eylül-30 Kasım 2026 başvuru,
            şu an kapalı)</strong>{" "}
            sadece finansman desteği vardı; performans desteği (3.500
            TL) bu dönemde uygulanmamıştı, ama karşılığında finansman
            puanı 12&apos;ye çıkarılmış, kredi limiti büyük işletmelerde
            150 milyon TL&apos;ye kadar yükselmiş ve kapsam ilk kez
            büyük işletmeleri de içerecek şekilde genişlemişti. Daha
            önemlisi, <strong>7590 sayılı Kanun&apos;la programın yasal
            süresi 31/12/2028&apos;e uzatıldı</strong>; yani imalat
            sanayinde faaliyet gösteren KOBİ ve büyük işletmeler için
            program, 2026&apos;da bitmeyecek, önümüzdeki iki yıl içinde
            yeni dönemlerle devam edecek. Yeni dönem duyurusuna hazır
            olmak için referans dönem verilerinizi ve KOBİ Bilgi Sistemi
            kayıtlarınızı şimdiden güncel tutmanız başvuruyu hızlandırır.
          </p>
          <p className="mb-8 text-lg leading-9 text-gray-700">
            Şirketinizin bu programdan ve diğer güncel devlet destek/teşvik
            programlarından hangileriyle örtüştüğünü belirlemek, kredi
            limiti hesaplamasını doğru yapmak, SGK prim gün takibini
            yönetmek, başvuru ve ödeme talep sürecini uçtan uca yürütmek
            için Koray Akdağ / Sistem Global Danışmanlık olarak
            yanınızdayız. Ayrı bir danışmanlık firması aramanıza gerek
            kalmadan, hem destek başvuru sürecinizi hem de sonrasındaki
            raporlama ve uyum yükümlülüklerinizi tek noktadan
            yürütebiliriz.
          </p>
        </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
        <Link
          href="/blog/6111-sayili-kanun-genc-kadin-istihdam-tesviki-2026"
          className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
        >
          <div className="mb-2 text-sm font-semibold text-orange-600">SGK TEŞVİKLERİ • İSTİHDAM • 2026</div>
          <h3 className="text-lg font-bold text-[#071A2F]">6111 Sayılı Kanun İstihdam Teşviki: Genç, Kadın ve Mesleki Belge Sahibi Çalışanlar</h3>
        </Link>
        <Link
          href="/blog/kosgeb-kobi-dijital-donusum-destek-programi-2026"
          className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
        >
          <div className="mb-2 text-sm font-semibold text-orange-600">KOSGEB • DİJİTAL DÖNÜŞÜM • 2026</div>
          <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB KOBİ Dijital Dönüşüm Destek Programı 2026</h3>
        </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"İstihdamı Koruma Destek Programı hibe mi, kredi mi?","acceptedAnswer":{"@type":"Answer","text":"Duruma göre değişir. Son açık dönem olan 2026-2'de sadece kredi + faiz desteği modeli vardı: işletme bankadan kredi kullanıyor, anaparayı kendisi ödüyor; KOSGEB faiz/kâr payının 12 puana kadarlık kısmını geri ödemesiz karşılıyordu. Geçmiş 2026-1 döneminde ise tekstil, giyim, deri, mobilya ve düğme/fermuar sektörlerinde çalışan başına aylık 3.500 TL doğrudan geri ödemesiz (hibe niteliğinde) destek de vardı, ama bu, yeni başvurular için artık geçerli değil."}},{"@type":"Question","name":"30 günden az prim günüm varsa destek nasıl hesaplanır?","acceptedAnswer":{"@type":"Answer","text":"Performans desteği, fiilî prim gününe göre değil referans dönemi ortalama prim gün sayısına göre hesaplanır: istihdamın korunduğu her ay için (referans dönemi ortalama prim gün sayısı ÷ 30) × 3.500 TL. Önemli olan, ödeme talep edilen ayın (veya koruma döneminin başından itibarenki ortalamanın) prim gününün referans ortalamanın altına düşmemesidir. Örnek 1'deki Anadolu Tekstil hesaplamasında bu mantık uygulanmıştır."}},{"@type":"Question","name":"Hizmet veya ticaret sektöründeki bir şirket başvurabilir mi?","acceptedAnswer":{"@type":"Answer","text":"Hayır. Program yalnızca imalat sanayinde faaliyet gösteren işletmeleri kapsamaktadır."}},{"@type":"Question","name":"Program 2026'da sona mı eriyor, yoksa yeni dönem gelecek mi?","acceptedAnswer":{"@type":"Answer","text":"Program sona ermiyor. 31 Temmuz 2026 tarihli ve 33326 sayılı Resmî Gazete'de yayımlanan 7590 sayılı Kanun'un 10. maddesiyle, programın yasal dayanağı olan 4447 sayılı Kanun geçici 35. maddesindeki uygulama süresi 31/12/2026'dan 31/12/2028'e uzatıldı. 2026-2 dönemi başvuruları 30 Kasım 2026'da kapanmış olsa da, bu yasal uzatma 2027 ve 2028'de yeni başvuru dönemlerinin açılacağına işaret ediyor. Henüz başvurmamış işletmelerin, yeni dönem duyurusuna hazır olmak için Ocak-Haziran 2026 dönemine ait prime esas kazanç/prim gün verilerini ve KOBİ Bilgi Sistemi kayıtlarını güncel tutması önerilir."}},{"@type":"Question","name":"Büyük işletmeler kredi limitini nasıl hesaplar?","acceptedAnswer":{"@type":"Answer","text":"Son açık dönem olan 2026-2'de: 2026 Ocak-Haziran dönemine ait prime esas kazanç toplamının aylık ortalaması esas alınır (6 aylık koruma döneminde çarpan 1, teknik kriterlere uyanlarda 2 kat), 150.000.000 TL üst limitini aşamaz (bkz. Örnek 4). Yatırım teşvik belgeli işletmeler için ise farklı bir formül var: teşvik belgesinde öngörülen ilave istihdam sayısı × başvuru yılının Ocak ayı brüt asgari ücreti × 6 (bkz. Örnek 3). Bu yalnızca kredi limitini belirler; desteği fiilen hak etmek ayrı bir şarttır."}},{"@type":"Question","name":"Bu programda mevcut çalışanlarım mı korunuyor, yoksa yeni personel mi almalıyım?","acceptedAnswer":{"@type":"Answer","text":"KOBİ'ler ve genel imalat işletmeleri için: mevcut çalışanlarınız korunuyor; somut bir kişi sayısı şartı yok, yalnızca referans dönem ortalama prim gün sayınızı koruma döneminde (en az 6 ay) koruyor olmanız yeterli. Yatırım teşvik belgeli büyük ölçekli işletmeler için ise durum farklı: bu işletmelerin teşvik belgesinde zaten taahhüt ettiği \"ilave istihdam\" sayısının en az yarısını, tamamlama vizesini takip eden 6 aylık dönemde (yarısı × 180 gün prim eşdeğeri) fiilen istihdam etmiş olması gerekiyor; bu grup için gerçekten yeni personel alıp sürdürme şartı var."}},{"@type":"Question","name":"Destek tutarı her ay otomatik mi yatıyor?","acceptedAnswer":{"@type":"Answer","text":"Hayır. İşletmenin her ay istihdamını koruduğunu SGK kayıtlarıyla göstermesi ve ödeme talep formunu sistem üzerinden doldurması gerekir; ödeme talepleri son ay dışında her ayın beşinci günü sonuna kadar yapılabilir. Onaylanan tutar SGK'nın banka hesabına veya işletmenin Go Dijital Cüzdan hesabına aktarılır ve yalnızca vergi dairesi ile SGK prim borcu ödemesinde kullanılabilir."}},{"@type":"Question","name":"Danışmanlık desteği almak zorunlu mu?","acceptedAnswer":{"@type":"Answer","text":"Zorunlu değildir, ancak işletmenin hangi destek kanalına (performans mı finansman mı) uygun olduğunun doğru tespit edilmesi, kredi limiti formülünün doğru uygulanması, prim gün hesaplamalarının titizlikle takip edilmesi ve başvuru/ödeme talep süreçlerinin zamanında yürütülmesi alınacak destek tutarını doğrudan etkilemektedir."}}]}) }}
      />
    </BlogLayout>
  );
}
