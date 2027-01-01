import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "Bilgi Fişi Uygulaması Kalktı: 1 Ocak 2027'de e-Belge Düzeninde Ne Değişti? | Koray Akdağ",
  description:
    "24 Kasım 2026 tarihli ve 33440 sayılı Resmî Gazete'de yayımlanan 598 Sıra No'lu VUK Genel Tebliği, 1 Ocak 2027'den itibaren ÖKC bilgi fişi uygulamasını mevzuattan kaldırdı. Perakende, e-ticaret, taksi, sinema ve serbest meslek hekimlerini nasıl etkiliyor, e-Arşiv Fatura'ya dahil olmayan işletmeler için hangi yeni yollar açıldı; resmî kaynaklara dayanan güncel rehber.",
  keywords: [
    "bilgi fişi kaldırıldı",
    "598 sıra no'lu VUK tebliği",
    "bilgi fişi 2027",
    "ÖKC fatura bilgi fişi",
    "YN ÖKC e-Belge",
    "e-Arşiv Fatura dahil olmayan mükellefler",
    "Güvenli Mobil Ödeme Elektronik Belge Yönetim Sistemi",
    "sinema e-Bilet zorunluluğu",
  ],
  alternates: {
    canonical: "/blog/bilgi-fisi-uygulamasi-kalkti-e-belge-duzeni-2027",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Bilgi Fişi Uygulaması 1 Ocak 2027'de Kalktı: e-Belge Düzeninde Ne Değişti?"
      description="24 Kasım 2026 tarihli ve 33440 sayılı Resmî Gazete'de yayımlanan 598 Sıra No'lu Vergi Usul Kanunu Genel Tebliği, ÖKC'den düzenlenen bilgi fişinin fatura, bilet veya makbuz yerine geçtiği karma uygulamayı sona erdirdi. 1 Ocak 2027'den itibaren perakende satıcılar, e-ticaret işletmeleri, taksi işletmecileri, sinemalar ve serbest meslek hekimlerini ilgilendiren bu değişikliği resmî kaynaklara dayanarak anlatıyoruz."
      category="VERGİ DANIŞMANLIĞI • E-BELGE DÜZENİ (598 SIRA NO'LU TEBLİĞ) • 2027"
      date="Ocak 2027"
      readTime="12 Dakika"
      slug="bilgi-fisi-uygulamasi-kalkti-e-belge-duzeni-2027"
      coverImage="https://images.unsplash.com/photo-1647427017067-8f33ccbae493?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="e-Belge Altyapınızın 598 Sıra No'lu Tebliğe Uygunluğunu Birlikte Değerlendirelim"
      ctaText="Yazarkasanızın (ÖKC) veya e-Belge sisteminizin yeni düzene uygun olup olmadığını, muhasebe sürecinize etkisini ve genel mali uyumunuzu birlikte netleştirelim. Şirket kuruluşunun yanı sıra kuruluş sonrası muhasebe ve mali danışmanlık sürecini de ayrı bir mali müşavir aramanıza gerek kalmadan Koray Akdağ / Sistem Global Danışmanlık olarak biz yürütüyoruz."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Yıllardır perakende satışlarda, e-ticarette, taksilerde, sinemalarda
        ve bazı serbest meslek hizmetlerinde yazarkasadan (ÖKC) çıkan{" "}
        <strong>bilgi fişi</strong>, birçok durumda fatura, bilet veya
        makbuzun kâğıt nüshası yerine geçen pratik bir çözümdü. 24 Kasım 2026
        tarihli ve 33440 sayılı Resmî Gazete&apos;de yayımlanan{" "}
        <strong>Vergi Usul Kanunu Genel Tebliği (Sıra No: 509)&apos;nde
        Değişiklik Yapılmasına Dair Tebliğ (Sıra No: 598)</strong>, bu karma
        uygulamayı mevzuattan çıkardı. Değişiklik 1 Ocak 2027 itibarıyla
        yürürlükte ve geçiş hükmü bulunmuyor; yani bugünden itibaren
        uygulanıyor. Bu yazıda tebliğin tam olarak neyi değiştirdiğini,
        kimleri etkilediğini ve işletmelerin şimdi ne yapması gerektiğini
        resmî kaynaklara dayanarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ <strong>&quot;Bilgi Fişi&quot; tanımı</strong>, 509 Sıra
            No&apos;lu VUK Genel Tebliği&apos;nden tamamen kaldırıldı. Aynı
            işlem için hem e-Belge hem de ÖKC bilgi fişi düzenlenmesine
            dayanan karma uygulama 1 Ocak 2027 itibarıyla sona erdi.
          </li>
          <li>
            ✔ <strong>e-Arşiv Fatura uygulamasına dahil olmayan
            mükellefler</strong> için yeni bir imkân geldi: belirli
            şartlarla Güvenli Mobil Ödeme ve Elektronik Belge Yönetim
            Sistemi, Taksi Mali Cihazı veya e-Belge izinli YN ÖKC üzerinden
            e-Arşiv Fatura düzenleyebiliyorlar. Bu bir zorunluluk değil,
            ihtiyari bir yol.
          </li>
          <li>
            ✔ <strong>Sinema işletmeleri</strong> e-Bilet düzenleme
            zorunluluğuna devam ediyor; yalnızca bilet bilgi fişine yapılan
            atıflar mevzuattan çıkarıldı. Vergi oranında değişiklik yok.
          </li>
          <li>
            ✔ <strong>Şartları sağlayan serbest meslek hekimleri</strong>{" "}
            (diş hekimleri ve veteriner hekimler dahil), e-SMM düzenleyen bir
            YN ÖKC bulundurdukları takdirde ayrıca POS cihazı bulundurma
            zorunluluğundan muaf tutuldu.
          </li>
          <li>
            ✔ Mali mühür, elektronik imza aracı veya izinli YN ÖKC&apos;nin
            arızalanması ya da çalınması hâlinde, istisnai ve geçici olarak
            kâğıt belge düzenlenmesine izin veriliyor.
          </li>
          <li>
            ✔ Tebliğ <strong>1 Ocak 2027</strong>&apos;de yürürlüğe girdi ve
            geçiş hükmü yok; yani değişiklik bugünden itibaren geçerli.
          </li>
          <li>
            ✔ Değişiklik, e-Fatura veya e-Arşiv Fatura mükellefi olma
            zorunluluğunuzu kaldırmıyor; mevcut e-Belge yükümlülükleriniz
            aynen devam ediyor.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#bilgi-fisi-nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Bilgi Fişi Neydi, Karma Uygulama Nasıl İşliyordu?
          </Link>
          <Link href="#598-tebligi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. 598 Sıra No&apos;lu Tebliğ Tam Olarak Ne Değiştirdi?
          </Link>
          <Link href="#yeni-yollar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. e-Arşiv Dışındaki Mükellefler İçin Açılan Üç Yeni Yol
          </Link>
          <Link href="#kimleri-etkiliyor" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Kimleri Etkiliyor? Sektör Sektör Özet
          </Link>
          <Link href="#ariza-istisnasi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Arıza veya Çalınma Hâlinde Kâğıt Belge İstisnası
          </Link>
          <Link href="#ne-yapmali" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Şimdi Ne Yapmalısınız?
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

      {/* 1. BİLGİ FİŞİ NEYDİ */}
      <section id="bilgi-fisi-nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Bilgi Fişi Neydi, Karma Uygulama Nasıl İşliyordu?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          &quot;Bilgi Fişi&quot;, 509 Sıra No&apos;lu Vergi Usul Kanunu Genel
          Tebliği&apos;nde tanımlanan ve ödeme kaydedici cihazdan (ÖKC)
          düzenlenen, 3100 sayılı Kanun çerçevesindeki fişi ifade eden bir
          kavramdı. Zaman içinde bu fiş yalnızca bir satış belgesi olmanın
          ötesine geçti: e-Arşiv Fatura, e-Bilet, e-Serbest Meslek Makbuzu ve
          e-Müstahsil Makbuzu gibi elektronik belgelerin bazı hükümlerinde,
          aynı işlem için hem elektronik belge hem de ÖKC&apos;den bilgi fişi
          düzenlenmesine izin veren &quot;karma&quot; bir uygulama oluştu.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Örneğin e-ticarette perakende satışlarda bilgi fişinin belirli
          hâllerde sevk irsaliyesi yerine geçmesi, sinema işletmelerinin
          e-Bilet zorunluluğu kapsamında YN ÖKC&apos;den bilet bilgi fişi
          düzenleyebilmesi veya bazı serbest meslek erbabının e-SMM yanında
          bilgi fişine dayanan kayıt tutması, bu karma yapının günlük
          hayattaki yansımalarıydı. 598 Sıra No&apos;lu Tebliğ, işte bu
          ikili yapıyı sonlandırıyor.
        </p>
      </section>

      {/* 2. 598 TEBLİĞİ */}
      <section id="598-tebligi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. 598 Sıra No&apos;lu Tebliğ Tam Olarak Ne Değiştirdi?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Hazine ve Maliye Bakanlığı (Gelir İdaresi Başkanlığı), 24 Kasım
          2026 tarihli ve 33440 sayılı Resmî Gazete&apos;de yayımladığı
          tebliğle 509 Sıra No&apos;lu Tebliğ&apos;de on altı maddelik bir
          değişiklik yaptı. Tebliğin ana hatları şöyle:
        </p>
        <ul className="mb-8 ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <strong>Madde 1:</strong> 509 Sıra No&apos;lu Tebliğ&apos;deki
            &quot;Bilgi Fişi&quot; tanımı tamamen yürürlükten kaldırıldı.
          </li>
          <li>
            <strong>Madde 2:</strong> e-Arşiv Fatura uygulamasına dahil
            olmayan mükelleflere, 1 Ocak 2027&apos;den itibaren belirli
            kanallar üzerinden e-Arşiv Fatura düzenleyebilme imkânı
            tanındı (detayları bir sonraki bölümde).
          </li>
          <li>
            <strong>Madde 3:</strong> e-Ticaret bölümünden &quot;ÖKC fatura
            bilgi fişi&quot; ibareleri çıkarıldı; bilgi fişinin sevk
            irsaliyesi yerine geçmesine ilişkin hüküm kaldırıldı.
          </li>
          <li>
            <strong>Madde 4 ve 5:</strong> e-Bilet ve eğlence vergisi
            bölümünde bilet bilgi fişine yapılan atıflar kaldırıldı;
            sinema işletmelerinin e-Bilet kullanma zorunluluğuna ilişkin
            bölümün başlığı ve ilk fıkrası buna göre güncellendi.
          </li>
          <li>
            <strong>Madde 6, 12, 13:</strong> YN ÖKC üzerinden düzenlenen
            e-Belgelerin, cihazın mali sertifikasıyla imzalanabileceği ve bu
            imzanın işletme sahibi veya yetkilisinin imzası yerine
            geçeceği netleştirildi.
          </li>
          <li>
            <strong>Madde 8:</strong> Şartları sağlayan serbest meslek
            hekimlerine yönelik POS bulundurma muafiyeti düzenlendi.
          </li>
          <li>
            <strong>Madde 11:</strong> Mali mühür, elektronik imza aracı
            veya izinli YN ÖKC&apos;nin arızalanması ya da çalınması
            hâlinde istisnai kâğıt belge düzenlenmesine izin verildi.
          </li>
          <li>
            <strong>Madde 14:</strong> YN ÖKC üreticileri ve ithalatçıları,
            e-Belge düzenleme konusunda özel entegratörlerle aynı görev ve
            sorumluluklara tabi tutuldu.
          </li>
        </ul>
        <p className="mb-8 leading-8 text-gray-700">
          Tebliğin yürütülmesi Hazine ve Maliye Bakanı&apos;na ait ve
          metinde ayrı bir geçiş süresi tanınmamış; yani 1 Ocak 2027
          itibarıyla tüm hükümler aynı anda yürürlüğe girdi.
        </p>

        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Burada anlatılan değişiklik, e-Fatura veya e-Arşiv Fatura
            mükellefi olma zorunluluğunuzla ilgili değil. Konu, bu
            sistemlere zaten dahil olan veya olmayan mükelleflerin,
            yazarkasadan çıkan bilgi fişini artık belge yerine
            kullanamayacağı ve bunun yerine hangi elektronik kanalların
            açıldığıyla ilgili.
          </p>
        </div>
      </section>

      {/* 3. YENİ YOLLAR */}
      <section id="yeni-yollar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. e-Arşiv Dışındaki Mükellefler İçin Açılan Üç Yeni Yol
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Tebliğin 2. maddesi, e-Arşiv Fatura uygulamasına hiç dahil
          olmayan mükellefler için 1 Ocak 2027&apos;den itibaren üç ayrı
          kanal üzerinden e-Arşiv Fatura düzenleme imkânı getiriyor:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kanal</th>
                <th className="p-5">Dayanak Tebliğ</th>
                <th className="p-5">Tipik Kullanıcı</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">
                  Güvenli Mobil Ödeme ve Elektronik Belge Yönetim Sistemi
                </td>
                <td className="p-5">507 Sıra No&apos;lu Tebliğ</td>
                <td className="p-5">Saha satışı, mobil tahsilat yapan işletmeler</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Taksi Mali Cihazı</td>
                <td className="p-5">591 Sıra No&apos;lu Tebliğ</td>
                <td className="p-5">Ticari taksi işletmecileri</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">
                  e-Belge düzenlemesine izin verilen YN ÖKC
                </td>
                <td className="p-5">593 Sıra No&apos;lu Tebliğ</td>
                <td className="p-5">Perakende satış noktaları, serbest meslek erbabı</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 mb-8 leading-8 text-gray-700">
          Tebliğ bu kanalları açıkça <strong>&quot;ihtiyari&quot;</strong>{" "}
          olarak tanımlıyor. Yani hiçbir işletme, sırf bu imkân var diye
          yeni bir cihaz almak zorunda değil; mevcut e-Fatura veya e-Arşiv
          Fatura yükümlülüğünüz varsa bu değişmiyor. İmkân, daha önce kâğıt
          belge düzenleyen ve henüz tam anlamıyla e-Arşiv&apos;e geçmemiş
          mükellefler için ek bir seçenek sunuyor.
        </p>

        <div className="mt-4 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın: &quot;Bilgi Fişi Kalktı&quot; ile &quot;Her Şey
            Artık Zorunlu e-Belge&quot; Aynı Şey Değil
          </h3>
          <p className="leading-8 text-gray-700">
            598 Sıra No&apos;lu Tebliğ, bilgi fişinin bir belge yerine
            <em> geçmesini </em> mevzuattan çıkarıyor; ancak e-Arşiv Fatura
            veya e-Fatura mükellefi olma eşiklerinizi, ciro hadlerinizi ya
            da sektörünüze özel mevcut zorunlulukları değiştirmiyor. Bir
            işletme hem bu değişiklikten önce de sonra da aynı e-belge
            yükümlülüğüne tabi olabilir; farkı, artık bilgi fişini o
            yükümlülüğün &quot;yerine&quot; kullanamayacak olması. Bu iki
            konuyu birbirine karıştırmak, &quot;bana dokunmuyor&quot; gibi
            yanlış bir sonuca götürebilir.
          </p>
        </div>
      </section>

      {/* 4. KİMLERİ ETKİLİYOR */}
      <section id="kimleri-etkiliyor" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Kimleri Etkiliyor? Sektör Sektör Özet
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Değişikliğin etkisi tek bir sektörle sınırlı değil; farklı iş
          kollarını farklı noktalardan ilgilendiriyor:
        </p>
        <ul className="mb-8 ml-6 list-disc space-y-4 text-gray-700 marker:text-orange-500">
          <li>
            <strong>Perakende satış noktaları ve e-ticaret işletmeleri:</strong>{" "}
            Bilgi fişinin sevk irsaliyesi veya fatura yerine kullanılması
            artık mümkün değil; e-Arşiv Fatura veya yukarıdaki yeni
            kanallardan biri kullanılmalı.
          </li>
          <li>
            <strong>Taksi işletmecileri:</strong> Taksi mali cihazı
            kullananlar, hem yeni e-Arşiv Fatura düzenleme imkânından
            yararlanabiliyor hem de belirli perakende işlemlerde &quot;nihai
            tüketici&quot; açıklamasını kullanabilecek kapsama alındı.
          </li>
          <li>
            <strong>Sinema işletmeleri:</strong> e-Bilet düzenleme
            zorunluluğu aynen devam ediyor; yalnızca YN ÖKC&apos;den bilet
            bilgi fişi düzenlenmesine ilişkin ifade metinden çıkarıldı.
            Eğlence vergisi oranında bir değişiklik yok.
          </li>
          <li>
            <strong>Serbest meslek hekimleri (diş hekimi ve veteriner
            hekim dahil):</strong> e-SMM düzenleyebilen bir YN ÖKC
            bulunduranlar, ayrıca POS cihazı bulundurma zorunluluğundan
            muaf tutuldu; yalnızca kart tahsilatı yapan sıradan bir cihaz bu
            muafiyeti sağlamıyor.
          </li>
          <li>
            <strong>YN ÖKC üreticileri ve ithalatçıları:</strong> e-Belge
            düzenlenmesine izin verilen cihazlar bakımından özel
            entegratörlerle aynı görev ve sorumluluk rejimine tabi oldu.
          </li>
        </ul>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Bu tür teknik e-belge değişikliklerinde en sık gözden kaçan
            nokta, değişikliğin &quot;yeni bir zorunluluk&quot; mu yoksa
            &quot;eski bir kısayolun kapanması&quot; mı olduğunu ayırt
            edememek. Burada esas olan ikincisi: işletmenizin bugüne kadar
            zaten doğru şekilde e-Fatura veya e-Arşiv Fatura düzenlediği bir
            süreçte pratik bir değişiklik olmayabilir. Ancak yazarkasa
            fişini fiilen fatura veya irsaliye yerine kullanma alışkanlığı
            olan işletmelerde bu alışkanlığın sürdürülmesi artık mevzuata
            aykırı hâle geliyor. Doğru adım, muhasebe sürecinizde bilgi
            fişinin nerede ve nasıl kullanıldığını birlikte gözden
            geçirmektir.
          </p>
        </div>
      </section>

      {/* 5. ARIZA İSTİSNASI */}
      <section id="ariza-istisnasi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Arıza veya Çalınma Hâlinde Kâğıt Belge İstisnası
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Tebliğin 11. maddesi, mali mühür, elektronik imza aracı veya
          e-Belge düzenlemesine izin verilen YN ÖKC&apos;nin arızalanması ya
          da çalınması hâlinde, elektronik belgenin istisnai olarak kâğıt
          ortamda düzenlenmesine izin veriyor. Bu bir genel hak değil;
          arızanın veya çalınmanın ispatlanması ve yeni cihaz temin edilene
          ya da servis süreci tamamlanana kadarki süreyle sınırlı bir
          kolaylık. İşletmenin canı istediğinde kâğıt belgeye dönmesine
          izin veren bir düzenleme olarak okunmamalı.
        </p>
      </section>

      {/* 6. NE YAPMALI */}
      <section id="ne-yapmali" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Şimdi Ne Yapmalısınız?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sektörünüz ve mevcut e-belge altyapınız ne olursa olsun, izlemeniz
          gereken adımlar şöyle sıralanabilir:
        </p>
        <ol className="space-y-6">
          <li className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">1</span>
            <p className="leading-8 text-gray-700">
              <strong>Mevcut süreçte bilgi fişinin nerede
              kullanıldığını tespit edin.</strong> Özellikle perakende
              satışta, e-ticarette veya sevkiyat sırasında bilgi fişini
              fatura ya da irsaliye yerine kullanan bir alışkanlığınız
              varsa, bu süreç artık mevzuata uygun değil.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">2</span>
            <p className="leading-8 text-gray-700">
              <strong>e-Arşiv Fatura durumunuzu netleştirin.</strong>{" "}
              Mevcut durumda e-Fatura veya e-Arşiv Fatura mükellefiyseniz,
              bu değişiklik sizi doğrudan ilgilendirmeyebilir; ancak hâlâ
              kâğıt belge ve bilgi fişine dayanıyorsanız yeni kanallardan
              (GMP, Taksi Mali Cihazı, izinli YN ÖKC) birine geçmeyi
              değerlendirin.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">3</span>
            <p className="leading-8 text-gray-700">
              <strong>Yazarkasa (ÖKC) ve muhasebe yazılımınızın güncel
              olduğundan emin olun.</strong> Cihaz üreticiniz veya özel
              entegratörünüzle iletişime geçip firmware/yazılım
              güncellemelerinin 598 Sıra No&apos;lu Tebliğ&apos;e uygun
              olduğunu teyit edin.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">4</span>
            <p className="leading-8 text-gray-700">
              <strong>Sektöre özel maddeleri kontrol edin.</strong> Sinema
              işletmesiyseniz e-Bilet sürecinizi, hekimseniz POS/e-SMM
              durumunuzu, taksi işletmecisiyseniz mali cihazınızı bu
              tebliğe göre gözden geçirin.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">5</span>
            <p className="leading-8 text-gray-700">
              <strong>Değişikliği genel mali uyum sürecinizle birlikte
              değerlendirin.</strong> e-Belge düzeni tek başına teknik bir
              konu değil; KDV beyannameniz, defter tutma usulünüz ve genel
              muhasebe düzeninizle birlikte ele alınmalı.
            </p>
          </li>
        </ol>
      </section>

      {/* 7. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ❌ &quot;Bilgi fişi kalktı, hiçbir şey değişmedi&quot;
            varsayımıyla eski alışkanlığı sürdürmeyin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Yeni üç kanal (GMP, Taksi Mali Cihazı, izinli YN ÖKC)
            zorunluluk değil, ihtiyari bir imkân
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ⚠️ Sinema işletmelerinde e-Bilet zorunluluğu ve eğlence vergisi
            devam ediyor; yalnızca bilgi fişi referansı kalktı
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Hekimlerde POS muafiyeti için e-SMM düzenleyen YN ÖKC
            şartı aranıyor, sıradan POS yeterli değil
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ⚠️ Arıza/çalınma istisnası geçici ve ispat şartına bağlı; genel
            bir &quot;kâğıda dönme&quot; hakkı değil
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Güncel durumu her zaman GİB&apos;in e-Belge Portalı ve
            Resmî Gazete&apos;deki tebliğ metninden teyit edin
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
              href="https://www.resmigazete.gov.tr/eskiler/2026/11/20261124-2.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 24 Kasım 2026, Sayı 33440 - Vergi Usul Kanunu
              Genel Tebliği (Sıra No: 509)&apos;nde Değişiklik Yapılmasına
              Dair Tebliğ (Sıra No: 598)
            </a>
          </li>
          <li>
            <a
              href="https://www.alomaliye.com/2019/10/19/vergi-usul-kanunu-genel-tebligi-sira-no-509/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Vergi Usul Kanunu Genel Tebliği (Sıra No: 509) - ana düzenleme
            </a>
          </li>
          <li>
            <a
              href="https://ebelge.gib.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              GİB e-Belge Portalı (ebelge.gib.gov.tr)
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
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 e-Belge ve Muhasebe Sürecinizi Birlikte Gözden Geçirelim
          </h3>
          <p className="leading-8 text-gray-700">
            Yazarkasanızın, e-Belge sisteminizin ve genel muhasebe
            sürecinizin 598 Sıra No&apos;lu Tebliğ&apos;e uygunluğunu
            birlikte değerlendirelim.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Şirket kuruluşunun yanı sıra kuruluş sonrası muhasebe ve mali
            danışmanlık sürecini de ayrı bir mali müşavir firması
            aramanıza gerek kalmadan Koray Akdağ / Sistem Global
            Danışmanlık olarak tek noktadan yürütüyoruz.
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
              Bilgi fişi tamamen geçersiz mi oldu?
            </h3>
            <p className="leading-8 text-gray-700">
              509 Sıra No&apos;lu Tebliğ&apos;deki &quot;Bilgi Fişi&quot;
              tanımı ve buna dayanan, bir e-belgenin yerine geçme hükümleri
              598 Sıra No&apos;lu Tebliğ ile 1 Ocak 2027 itibarıyla
              kaldırıldı. Yani bilgi fişi artık fatura, irsaliye veya bilet
              yerine kullanılamıyor; ancak ÖKC&apos;nin günlük satış
              kaydı tutma işlevi bundan bağımsız olarak devam ediyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Şirketim zaten e-Fatura/e-Arşiv Fatura mükellefi, bu değişiklik
              beni ilgilendiriyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Doğrudan bir ek yükümlülük getirmiyor, ama muhasebe
              sürecinizde bilgi fişini fatura veya irsaliye yerine
              kullanan bir alışkanlığınız varsa bunu gözden geçirmeniz
              gerekiyor. Zaten tam uyumlu şekilde e-Arşiv Fatura
              düzenliyorsanız pratikte büyük bir değişiklik olmayabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Güvenli Mobil Ödeme ve Elektronik Belge Yönetim Sistemi,
              Taksi Mali Cihazı veya YN ÖKC üzerinden e-Arşiv Fatura
              düzenlemek zorunlu mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Tebliğin 2. maddesi bu üç kanalı e-Arşiv Fatura
              uygulamasına dahil olmayan mükellefler için ihtiyari bir
              imkân olarak tanımlıyor. Mevcut e-Fatura veya e-Arşiv Fatura
              yükümlülüğünüz varsa bu kanallar onun yerine geçmiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Sinemada e-Bilet zorunluluğu da mı kalktı?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Sinema işletmelerinin e-Bilet düzenleme zorunluluğu
              aynen devam ediyor. Değişen tek şey, bu zorunluluğa ilişkin
              bölümden YN ÖKC&apos;den düzenlenen bilet bilgi fişine yapılan
              atfın kaldırılmış olması. Eğlence vergisi yükümlülüğü ve
              oranı değişmedi.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Muayenehanemde sıradan bir POS cihazı varsa bu beni ilgilendiriyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Tebliğin 8. maddesindeki POS bulundurma muafiyetinden
              yararlanmak için sıradan bir POS yeterli değil; e-Serbest
              Meslek Makbuzu düzenleyebilen, 593 Sıra No&apos;lu Tebliğ
              kapsamında izin verilmiş bir YN ÖKC bulundurmanız gerekiyor.
              Bu şartı taşımıyorsanız mevcut POS bulundurma yükümlülüğünüz
              değişmedi.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Cihazım arızalanırsa veya çalınırsa ne yapmalıyım?
            </h3>
            <p className="leading-8 text-gray-700">
              Tebliğin 11. maddesi, mali mühür, elektronik imza aracı veya
              izinli YN ÖKC&apos;nin arızalanması ya da çalınması hâlinde
              istisnai olarak kâğıt belge düzenlenmesine izin veriyor.
              Bu imkân durumu ispatlamanıza ve yeni cihaz temin edilene
              kadarki süreyle sınırlı; süresiz veya koşulsuz bir hak
              değil.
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
          598 Sıra No&apos;lu Tebliğ, büyük bir yeni vergi yükümlülüğü
          getirmiyor; ama yıllardır süregelen bir &quot;kısayolu&quot;
          kapatıyor. Bilgi fişini fatura, irsaliye veya bilet yerine
          kullanan her işletmenin, 1 Ocak 2027 itibarıyla sürecini gözden
          geçirmesi gerekiyor. e-Arşiv Fatura&apos;ya zaten tam uyumlu
          şekilde geçmiş işletmeler için pratik etki sınırlı kalabilir;
          ancak perakende, e-ticaret, taksi, sinema ve serbest meslek
          hekimliği gibi ÖKC&apos;nin yoğun kullanıldığı sektörlerde bu
          değişikliğin dikkatle değerlendirilmesi gerekiyor.
        </p>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Yazarkasa ve e-Belge altyapınızın güncel mevzuata uygunluğundan
          genel muhasebe düzeninize kadar Koray Akdağ / Sistem Global
          Danışmanlık olarak yanınızdayız. Ayrı bir mali müşavir firması
          aramanıza gerek kalmadan, hem bu tespiti hem de sonraki süreci
          tek noktadan yürütebiliriz.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/e-arsiv-fatura-zorunlulugu-sirketler-sahis-isletmeleri-2027"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • E-ARŞİV FATURA • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">e-Arşiv Fatura Zorunluluğu Ne Zaman Başlıyor?</h3>
          </Link>
          <Link
            href="/blog/e-tebligat-zorunlulugu-2026-30-kasim-son-tarih"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • E-TEBLİGAT • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">e-Tebligat Zorunluluğu 2026</h3>
          </Link>
          <Link
            href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • YENİDEN DEĞERLEME ORANI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">2027 Yeniden Değerleme Oranı Şirketlere Etkisi</h3>
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Bilgi fişi tamamen geçersiz mi oldu?","acceptedAnswer":{"@type":"Answer","text":"509 Sıra No'lu Tebliğ'deki 'Bilgi Fişi' tanımı ve buna dayanan, bir e-belgenin yerine geçme hükümleri 598 Sıra No'lu Tebliğ ile 1 Ocak 2027 itibarıyla kaldırıldı. Yani bilgi fişi artık fatura, irsaliye veya bilet yerine kullanılamıyor; ancak ÖKC'nin günlük satış kaydı tutma işlevi bundan bağımsız olarak devam ediyor."}},{"@type":"Question","name":"Şirketim zaten e-Fatura/e-Arşiv Fatura mükellefi, bu değişiklik beni ilgilendiriyor mu?","acceptedAnswer":{"@type":"Answer","text":"Doğrudan bir ek yükümlülük getirmiyor, ama muhasebe sürecinizde bilgi fişini fatura veya irsaliye yerine kullanan bir alışkanlığınız varsa bunu gözden geçirmeniz gerekiyor. Zaten tam uyumlu şekilde e-Arşiv Fatura düzenliyorsanız pratikte büyük bir değişiklik olmayabilir."}},{"@type":"Question","name":"Güvenli Mobil Ödeme ve Elektronik Belge Yönetim Sistemi, Taksi Mali Cihazı veya YN ÖKC üzerinden e-Arşiv Fatura düzenlemek zorunlu mu?","acceptedAnswer":{"@type":"Answer","text":"Hayır. Tebliğin 2. maddesi bu üç kanalı e-Arşiv Fatura uygulamasına dahil olmayan mükellefler için ihtiyari bir imkân olarak tanımlıyor. Mevcut e-Fatura veya e-Arşiv Fatura yükümlülüğünüz varsa bu kanallar onun yerine geçmiyor."}},{"@type":"Question","name":"Sinemada e-Bilet zorunluluğu da mı kalktı?","acceptedAnswer":{"@type":"Answer","text":"Hayır. Sinema işletmelerinin e-Bilet düzenleme zorunluluğu aynen devam ediyor. Değişen tek şey, bu zorunluluğa ilişkin bölümden YN ÖKC'den düzenlenen bilet bilgi fişine yapılan atfın kaldırılmış olması. Eğlence vergisi yükümlülüğü ve oranı değişmedi."}},{"@type":"Question","name":"Muayenehanemde sıradan bir POS cihazı varsa bu beni ilgilendiriyor mu?","acceptedAnswer":{"@type":"Answer","text":"Tebliğin 8. maddesindeki POS bulundurma muafiyetinden yararlanmak için sıradan bir POS yeterli değil; e-Serbest Meslek Makbuzu düzenleyebilen, 593 Sıra No'lu Tebliğ kapsamında izin verilmiş bir YN ÖKC bulundurmanız gerekiyor. Bu şartı taşımıyorsanız mevcut POS bulundurma yükümlülüğünüz değişmedi."}},{"@type":"Question","name":"Cihazım arızalanırsa veya çalınırsa ne yapmalıyım?","acceptedAnswer":{"@type":"Answer","text":"Tebliğin 11. maddesi, mali mühür, elektronik imza aracı veya izinli YN ÖKC'nin arızalanması ya da çalınması hâlinde istisnai olarak kâğıt belge düzenlenmesine izin veriyor. Bu imkân durumu ispatlamanıza ve yeni cihaz temin edilene kadarki süreyle sınırlı; süresiz veya koşulsuz bir hak değil."}}]}) }}
      />
    </BlogLayout>
  );
}
