import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "Gümrükte Sonradan Kontrol Yönetmeliği Değişti: Yapay Zekâ ile Risk Seçimi ve Ceza İndirimi Riski | Koray Akdağ",
  description:
    "Ticaret Bakanlığı'nın 4 Aralık 2026 tarihli ve 33450 sayılı Resmî Gazete'de yayımladığı değişiklikle, sonradan kontrole alınacak firmalar artık yapay zekâ ve makine öğrenmesi gibi 'ileri veri analitiği' yöntemleriyle seçiliyor. Kontrol bildirimi ile nihai bilgilendirme arasındaki süre gümrük idaresince 'tespit' sayılıyor; bu da Gümrük Kanunu m.234/3 ve 235/6'daki yüzde 10 ceza indirimini bazı durumlarda devre dışı bırakabiliyor. İthalatçı ve ihracatçılar için resmî yönetmelik metnine dayanan güncel rehber.",
  keywords: [
    "sonradan kontrol yönetmeliği değişikliği",
    "gümrük yapay zeka risk analizi",
    "ileri veri analitiği gümrük",
    "gümrük kanunu 234 madde ceza indirimi",
    "gümrük kanunu 235 madde",
    "tespit sayılma gümrük",
    "gümrük ikincil kontrol",
    "gümrükte kendiliğinden bildirim",
    "33450 sayılı resmi gazete",
    "ithalat ihracat gümrük denetimi 2026",
  ],
  alternates: {
    canonical:
      "/blog/gumruk-sonradan-kontrol-yonetmeligi-yapay-zeka-tespit-sayilma-2026",
  },
};

export default function GumrukSonradanKontrolPage() {
  return (
    <BlogLayout
      title="Gümrükte Sonradan Kontrol Yönetmeliği Değişti: Kontrol Bildirimi Geldikten Sonra Hatanızı Bildirirseniz Ceza İndirimini Kaybeder misiniz?"
      description="Ticaret Bakanlığı'nın 4 Aralık 2026 tarihli ve 33450 sayılı Resmî Gazete'de yayımladığı değişiklikle, sonradan kontrole alınacak firmalar artık yapay zekâ ve makine öğrenmesi gibi 'ileri veri analitiği' yöntemleriyle seçiliyor. Kontrol bildirimi ile nihai bilgilendirme arasındaki süre gümrük idaresince 'tespit' sayılıyor; bu da Gümrük Kanunu m.234/3 ve 235/6'daki yüzde 10 ceza indirimini bazı durumlarda devre dışı bırakabiliyor."
      category="GÜMRÜK MEVZUATI • SONRADAN KONTROL YÖNETMELİĞİ • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      coverImage="https://images.unsplash.com/photo-1747115632855-ae7ae83acec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      slug="gumruk-sonradan-kontrol-yonetmeligi-yapay-zeka-tespit-sayilma-2026"
      ctaHeading="Sonradan Kontrol Riskinizi Birlikte Değerlendirelim"
      ctaText="Beyanname geçmişinizde sonradan kontrol veya ikincil kontrol açısından riskli görülebilecek noktaları, varsa yapılması gereken kendiliğinden bildirimi ve gümrük/dış ticaret uyum sürecinizi birlikte gözden geçirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Gümrük beyannamesinde fark edilmemiş küçük bir hata, bugüne kadar
        çoğu ithalatçı ve ihracatçı için &quot;kendiliğinden bildirip düşük
        cezayla kapatılabilecek&quot; bir konuydu. Ticaret Bakanlığı&apos;nın
        4 Aralık 2026 tarihli ve 33450 sayılı Resmî Gazete&apos;de
        yayımladığı değişiklikle bu denklem bir noktada değişti: sonradan
        kontrole alınacak firmalar artık yapay zekâ ve makine öğrenmesi
        gibi yöntemlerle seçiliyor ve kontrol bildiriminden sonraki süre,
        belirli durumlarda gümrük idaresince &quot;tespit&quot; sayılabiliyor.
        Bu yazıda yönetmelikte tam olarak ne değiştiğini, bunun kendiliğinden
        bildirim hakkınıza etkisini ve şirketlerin şimdi nelere dikkat
        etmesi gerektiğini resmî metne dayanarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Sonradan Kontrol ve Riskli İşlemlerin Kontrolü
            Yönetmeliği&apos;nde 4 Aralık 2026&apos;da 9 madde değişti; yeni
            hükümler yayımlandığı gün yürürlüğe girdi.
          </li>
          <li>
            ✔ Sonradan kontrole alınacak firma ve işlemler artık{" "}
            <strong>ileri veri analitiği</strong> (veri madenciliği, yapay
            zekâ, makine öğrenmesi) yöntemleriyle belirleniyor.
          </li>
          <li>
            ✔ Bu yöntemle seçilen riskli işlemlerde, kontrol bildiriminin
            yapıldığı tarih ile nihai bilgilendirmenin tebliğ edildiği tarih
            arasındaki süre, Gümrük Kanunu m.234/3 ve 235/6 bakımından{" "}
            <strong>&quot;tespit&quot; sayılıyor</strong>.
          </li>
          <li>
            ✔ Pratik sonucu: bu süre içinde yapılan kendiliğinden bildirim,
            artık tespitten önce yapılmış sayılmayabilir ve{" "}
            <strong>%10&apos;a indirimli ceza</strong> hakkını
            kaybettirebilir.
          </li>
          <li>
            ✔ Değişiklik yalnızca ileri veri analitiğiyle seçilen riskli
            işlemler için geçerli; bunun dışındaki bildirimlerde eski
            &quot;tespitten önce bildirim&quot; ölçütü aynen uygulanmaya
            devam ediyor.
          </li>
          <li>
            ✔ Değişikliğe karşı iptal davası açma süresi, yayımı izleyen
            günden itibaren 60 gün (en geç 2 Şubat 2027).
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Yönetmelikte Tam Olarak Ne Değişti?
          </Link>
          <Link href="#veri-analitigi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. &quot;İleri Veri Analitiği&quot; Ne Anlama Geliyor?
          </Link>
          <Link href="#tespit-sayilma" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. &quot;Tespit Sayılma&quot; Kuralı Nedir?
          </Link>
          <Link href="#ceza-riski" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Ceza Riski Ne Kadar Büyüyebilir?
          </Link>
          <Link href="#kimler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Kimler Etkileniyor?
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Karıştırmayın: İki Farklı Bildirim Anı
          </Link>
          <Link href="#adimlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Kontrol Bildirimi Gelirse İzlenecek Adımlar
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

      {/* 1. NE DEĞİŞTİ */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Yönetmelikte Tam Olarak Ne Değişti?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Ticaret Bakanlığı, 2008 yılından beri yürürlükte olan Sonradan
          Kontrol ve Riskli İşlemlerin Kontrolü Yönetmeliği&apos;nde dokuz
          maddeyi birden değiştirdi. Değişiklik, firmaların gümrük
          beyannamesi tesliminden sonra denetime alınma biçimini ve bu
          denetimin hangi aşamada &quot;tespit&quot; sayılacağını doğrudan
          etkiliyor.
        </p>
        <div className="my-10 rounded-2xl border border-blue-200 bg-blue-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-[#071A2F]">
            📌 Değişikliğin Künyesi
          </h3>
          <ul className="space-y-4 text-lg text-gray-700">
            <li>✔ Yayımlayan: Ticaret Bakanlığı</li>
            <li>✔ Yayım tarihi: 4 Aralık 2026, Resmî Gazete Sayı: 33450</li>
            <li>
              ✔ Tam adı: &quot;Sonradan Kontrol ve Riskli İşlemlerin
              Kontrolü Yönetmeliğinde Değişiklik Yapılmasına Dair
              Yönetmelik&quot;
            </li>
            <li>✔ Yürürlük: Yayımlandığı tarihte (madde 10)</li>
            <li>✔ Geçiş hükmü: Yok</li>
            <li>
              ✔ Dayanak: 4458 sayılı Gümrük Kanunu m.10/A ve m.73, ilgili
              Cumhurbaşkanlığı Kararnamesi hükümleri
            </li>
          </ul>
        </div>
        <p className="mb-6 leading-8 text-gray-700">
          Değişen maddeler sırasıyla şunlar: dayanak maddesi (m.3),
          tanımlar maddesi (m.4, &quot;ikincil kontrol&quot; ve &quot;ileri
          veri analitiği&quot; tanımlarının eklenmesi), yıllık kontrol
          planının kapsamı (m.5), Genel Müdürlüğün riskli kişi/işlem
          belirleme yöntemi (m.8), sonradan kontrol programının yürürlüğe
          giriş usulü (m.9), kurum içi atıf düzeltmeleri (m.13), nihai
          bilgilendirme ve tespit sayılma hükmü (m.15), görüş/itiraz
          süreleri (m.16) ve Bakanlığın ikincil kontrole ilişkin düzenleme
          yetkisi (m.19).
        </p>
      </section>

      {/* 2. İLERİ VERİ ANALİTİĞİ */}
      <section id="veri-analitigi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. &quot;İleri Veri Analitiği&quot; Ne Anlama Geliyor?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Yönetmeliğin yeni 4. maddesi, &quot;ileri veri analitiği&quot;ni
          veri madenciliği, yapay zekâ, makine öğrenmesi, büyük veri
          analizi ve karar destek sistemleri gibi bilgisayar tabanlı analiz
          tekniklerinin tümü olarak tanımlıyor. Yeni 8. madde ise Genel
          Müdürlüğe, yıllık kontrol planını hazırlarken riskli kişi ve
          işlemleri bu yöntemlerle belirleme görevini veriyor.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Pratikte bu, firmaların hangi beyannamelerinin veya hangi
          dönemlerinin sonradan kontrole alınacağını önceden kestirmesini
          zorlaştırıyor. Seçim artık belirli bir memurun gözlemine veya
          ihbara değil, geçmiş beyanname verileri üzerinde çalışan bir
          modele dayanıyor; bu da aynı sektördeki veya aynı tedarik
          zincirindeki firmaların benzer risk profilleriyle aynı anda
          kontrole alınma ihtimalini artırabiliyor.
        </p>
      </section>

      {/* 3. TESPİT SAYILMA */}
      <section id="tespit-sayilma" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. &quot;Tespit Sayılma&quot; Kuralı Nedir?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Değişikliğin şirketler açısından en kritik hükmü, yeni 15.
          maddenin ikinci fıkrasında yer alıyor. Buna göre, ileri veri
          analitiği yöntemiyle riskli bulunup sonradan kontrole alınan bir
          kişi veya işlemde, kontrol bildiriminin yazılı olarak yapıldığı
          tarih ile nihai bilgilendirme yazısının tebliğ edildiği tarih
          arasındaki süre, 4458 sayılı Gümrük Kanunu&apos;nun{" "}
          <strong>234. maddesinin üçüncü fıkrası</strong> ile{" "}
          <strong>235. maddesinin altıncı fıkrası</strong> bakımından
          gümrük idaresince &quot;tespit&quot; yapılmış sayılıyor.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Gümrük Kanunu&apos;nun bu iki fıkrası, bir aykırılığı gümrük
          idaresi tespit etmeden önce yükümlünün kendiliğinden bildirmesi
          hâlinde cezanın büyük oranda indirilmesini öngörüyor. Yeni hüküm,
          veri analitiğiyle seçilip kontrol bildirimi yapılan bir işlemde
          bu &quot;tespit edilmeden önce&quot; şartının çerçevesini
          daraltıyor: bildirim anından nihai bilgilendirmeye kadar geçen
          süre artık idare tarafından zaten tespit edilmiş bir dönem olarak
          kabul ediliyor. Bu kapsamın dışında kalan, yani veri analitiğiyle
          seçilmemiş işlemlerde ise eski kural (idare fiilen tespit etmeden
          önce yapılan bildirimin indirimli ceza doğurması) aynen geçerli.
        </p>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <p className="leading-8 text-gray-700">
            Bu düzenlemenin bir mahkeme kararıyla nasıl yorumlanacağı henüz
            netleşmedi; yönetmelik değişikliğine karşı Danıştay&apos;da
            iptal davası açma süresi devam ediyor. Şirketlerin, kontrol
            bildirimi aldıkları andan itibaren kendiliğinden bildirim
            hakkının sınırlı bir pencereye indiğini varsayarak hareket
            etmesi, ihtiyatlı bir yaklaşım.
          </p>
        </div>
      </section>

      {/* 4. CEZA RİSKİ */}
      <section id="ceza-riski" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Ceza Riski Ne Kadar Büyüyebilir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kendiliğinden bildirimin sağladığı indirimin büyüklüğünü görmek
          için Gümrük Kanunu&apos;ndaki iki ana ceza rejimine bakmak
          gerekiyor.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Durum</th>
                <th className="p-4">Normal Ceza</th>
                <th className="p-4">Tespitten Önce Bildirimde</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Tarife/kıymet farkı %5&apos;i aşarsa (GK m.234/1-a)
                </td>
                <td className="p-4">Vergi farkının 3 katı</td>
                <td className="p-4 font-bold text-orange-600">
                  Vergi farkının %10&apos;u
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Hesap hatasından kaynaklanan küçük fark (GK m.234/1-c)
                </td>
                <td className="p-4">Vergi farkının yarısı</td>
                <td className="p-4 font-bold text-orange-600">
                  Vergi farkının %10&apos;u
                </td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">
                  Belgeye/bilgiye tabi eşyada farklılık (GK m.235)
                </td>
                <td className="p-4">Gümrüklenmiş değerin 2 katına kadar</td>
                <td className="p-4 font-bold text-orange-600">
                  m.235/6 uyarınca indirimli
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          Not: Oranlar 4458 sayılı Gümrük Kanunu m.234 ve m.235&apos;e
          dayanır. Tespitten önce bildirimdeki %10&apos;luk oran, 7190
          sayılı Kanun&apos;la 7 Kasım 2019&apos;dan itibaren eski
          %15&apos;lik orandan düşürülmüştür. m.235/6&apos;daki indirim
          oranı madde metninde ayrıca düzenlenmiştir; somut hesaplama için
          kanun metnine bakılmalıdır.
        </p>
      </section>

      {/* 5. KİMLER */}
      <section id="kimler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Kimler Etkileniyor?
        </h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-orange-700">
              ⚠️ Doğrudan İlgilenmesi Gerekenler
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Düzenli ithalat veya ihracat yapan üretici ve ticaret şirketleri</li>
              <li>✔ Daha önce sonradan kontrol veya ikincil kontrole girmiş firmalar</li>
              <li>✔ Tarife sınıflandırması, kıymet beyanı veya menşe konusunda karmaşık işlem hacmi olan şirketler</li>
              <li>✔ Gümrük müşavirlik hizmeti veren ve firma adına beyanname düzenleyen firmalar</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-green-700">
              ✅ Riski Daha Düşük Olanlar
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Beyanname süreçlerini düzenli iç denetimden geçiren şirketler</li>
              <li>✔ Yetkilendirilmiş Yükümlü Statüsü (YYS) sahibi, risk yönetimi süreçleri belgelenmiş firmalar</li>
              <li>✔ Olası hataları kontrol bildirimi gelmeden önce kendiliğinden bildiren, proaktif uyum kültürüne sahip şirketler</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Karıştırmayın: İki Farklı Bildirim Anı
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ &quot;Kendiliğinden Bildirim&quot; ile &quot;Kontrol Sonrası Düzeltme&quot; Aynı Şey Değil
          </h3>
          <p className="leading-8 text-gray-700">
            Şirketler bu iki kavramı sık sık birbirine karıştırıyor.{" "}
            <strong>Kendiliğinden bildirim</strong>, gümrük idaresi konuyla
            ilgili herhangi bir kontrol başlatmadan önce, yükümlünün hatayı
            kendi iç kontrolünde fark edip idareye bizzat bildirmesidir;
            bu durumda Gümrük Kanunu m.234/3 ve 235/6&apos;daki indirimli
            ceza uygulanır. <strong>Kontrol sonrası düzeltme</strong> ise,
            gümrük idaresi zaten yazılı bir kontrol bildirimi göndermişken
            yapılan açıklama veya düzeltmedir; yeni yönetmelikle birlikte,
            ileri veri analitiğiyle seçilen işlemlerde bu süre artık
            &quot;tespit&quot; dönemi sayıldığından, bu aşamada yapılan
            bildirim indirimli ceza hakkı doğurmayabilir. Kısacası, bir
            hatayı fark ettiğinizde &quot;zaten gümrük bizi kontrole
            alacaktı, bildirmenin bir faydası yok&quot; diye düşünüp
            beklemek, artık eskisinden daha riskli; çünkü aradaki zaman
            farkı cezanın büyüklüğünü doğrudan belirliyor.
          </p>
        </div>
      </section>

      {/* 7. ADIMLAR */}
      <section id="adimlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Kontrol Bildirimi Gelirse İzlenecek Adımlar
        </h2>
        <ol className="space-y-6">
          <li className="flex gap-5 rounded-2xl border bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">1</span>
            <p className="leading-8 text-gray-700">
              Bildirimin tebliğ tarihini ve hangi beyanname/dönemi
              kapsadığını net olarak belirleyin; yeni 16. madde uyarınca
              görüş isteme yazısına 10 gün içinde yanıt verilmesi gerekiyor.
            </p>
          </li>
          <li className="flex gap-5 rounded-2xl border bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">2</span>
            <p className="leading-8 text-gray-700">
              İlgili dönemdeki tüm beyannameleri, fatura ve menşe
              belgeleriyle birlikte yeniden gözden geçirin; bildirimin
              kapsadığı konu dışında başka bir hata olup olmadığını da
              kontrol edin.
            </p>
          </li>
          <li className="flex gap-5 rounded-2xl border bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">3</span>
            <p className="leading-8 text-gray-700">
              Ek süre gerekiyorsa, yazılı talep ederek 10 güne kadar ek
              süre hakkınızı kullanın; cevabı son ana bırakmayın.
            </p>
          </li>
          <li className="flex gap-5 rounded-2xl border bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">4</span>
            <p className="leading-8 text-gray-700">
              Nihai bilgilendirme yazısı geldikten sonra, varsa ek tahakkuk
              ve ceza kararına karşı GK m.242 uyarınca 15 gün içinde itiraz
              veya uzlaşma başvurusu yapıp yapmayacağınızı değerlendirin.
            </p>
          </li>
          <li className="flex gap-5 rounded-2xl border bg-white p-6 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">5</span>
            <p className="leading-8 text-gray-700">
              Kontrol süreci bitmeden önce, benzer hataların tekrar etmemesi
              için beyanname hazırlama ve onay sürecinizde iç kontrol
              noktası ekleyin.
            </p>
          </li>
        </ol>
      </section>

      {/* 8. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kendiliğinden bildirim hakkını kullanmak istiyorsanız, bunu kontrol bildirimi gelmeden önce yapın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Beyanname geçmişinizi düzenli iç denetimden geçirin; riski veri analitiği değil, siz önceden görmeye çalışın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kontrol bildirimi aldıysanız, görüş süresini kaçırmayın; 10+10 günlük süreyi takvime işleyin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Değişikliğin "tespit sayılma" hükmünü yalnızca veri analitiğiyle seçilen işlemlerde geçerli olduğunu unutmayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ YYS başvurusunu veya iç risk yönetimi sürecinizi güçlendirmeyi, bu değişiklik sonrası yeniden gündeme alın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Yönetmeliğe karşı açılabilecek iptal davası sürecini ve olası yargı kararlarını takip edin
          </div>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Bu değişiklikte en sık gözden kaçan nokta, &quot;tespit
            sayılma&quot; kuralının yalnızca ileri veri analitiğiyle seçilen
            işlemlerle sınırlı olduğu ve bunun dışındaki her türlü
            kendiliğinden bildirimin hâlâ eski, daha avantajlı rejime tabi
            olduğudur. Bir diğer gözden kaçan nokta, kontrol bildirimi ile
            nihai bilgilendirme arasındaki sürenin firmanın kontrolünde
            olmaması; bu nedenle beklemek yerine, olası hataları önceden
            tespit edip bildirmek artık hem zamanlama hem de ceza tutarı
            açısından daha belirleyici bir strateji hâline geliyor.
          </p>
        </div>
      </section>

      {/* 9. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261204-5.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Sonradan Kontrol ve Riskli İşlemlerin Kontrolü Yönetmeliğinde
              Değişiklik Yapılmasına Dair Yönetmelik, 4 Aralık 2026 tarihli
              ve 33450 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr/haberler/ticaret-bakanligi-2008-tarihli-sonradan-kontrol-ve-riskli-islemlerin-kontrolu-yonetmeliginde-yaptigi-degisiklikler-ile-gecmis-gumruk-ve-dis-ticaret-islemlerinin-kontrolunde-bircok-yeniligi-hayata-geciriyor"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı Duyurusu: Sonradan Kontrol Yönetmeliği Değişiklikleri
            </a>
          </li>
          <li>
            <a
              href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4458&MevzuatTur=1&MevzuatTertip=5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              4458 Sayılı Gümrük Kanunu (mevzuat.gov.tr)
            </a>
          </li>
          <li>
            <Link
              href="/blog/gumruk-mevzuati-yetkilendirilmis-yukumlu-statusu-yys-nedir"
              className="text-orange-600 underline"
            >
              Gümrük Mevzuatı ve Yetkilendirilmiş Yükümlü Statüsü (YYS) Nedir?
            </Link>
          </li>
          <li>
            <Link
              href="/blog/gumruk-idari-para-cezalari-2027-usulsuzluk-mesai-ucreti"
              className="text-orange-600 underline"
            >
              Gümrük İdari Para Cezaları 2027: Güncel Tarife
            </Link>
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
              Sonradan kontrol ne zaman devreye giriyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Sonradan kontrol, eşyanın gümrük idaresince teslim edilmesinden
              sonra, beyan edilen bilgilerin doğruluğunu ve mevzuata
              uygunluğunu denetlemek amacıyla yapılan incelemedir.
              Yönetmelik değişikliğiyle birlikte, kontrole alınacak firma ve
              işlemler artık ileri veri analitiği yöntemleriyle belirleniyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              "Tespit sayılma" kuralı tüm firmalar için mi geçerli?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Yeni 15. madde, yalnızca ileri veri analitiği
              yöntemiyle riskli bulunup sonradan kontrole alınan kişi ve
              işlemler için geçerli. Bu kapsamın dışında kalan
              bildirimlerde, idare fiilen tespit etmeden önce yapılan
              kendiliğinden bildirim eskisi gibi indirimli ceza doğurmaya
              devam ediyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Kontrol bildirimi geldikten sonra hatamı bildirirsem ceza indirimi alır mıyım?
            </h3>
            <p className="leading-8 text-gray-700">
              İşleminiz ileri veri analitiğiyle seçildiyse, kontrol
              bildiriminin yapıldığı tarih ile nihai bilgilendirmenin
              tebliğine kadar geçen süre gümrük idaresince tespit yapılmış
              sayılıyor. Bu durumda bu süre içinde yapılan bildirim, Gümrük
              Kanunu m.234/3 ve 235/6'daki indirimli ceza avantajını
              sağlamayabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Gümrük Kanunu m.234'teki ceza oranları nedir?
            </h3>
            <p className="leading-8 text-gray-700">
              Beyan edilen ile gerçekte ödenmesi gereken vergi arasındaki
              fark yüzde 5'i aşarsa, bu farkın üç katı tutarında para
              cezası uygulanır (m.234/1-a). Hesap hatasından kaynaklanan
              küçük farklarda ceza yarısına iner (m.234/1-c). İdare tespit
              etmeden önce kendiliğinden bildirimde ise bu oranlar yüzde
              10'a indirilir (m.234/3).
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              İkincil kontrol, sonradan kontrolden farklı mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. İkincil kontrol, eşyanın tesliminden sonra bölge
              müdürlüklerinin kontrol şubelerince gümrük beyannamesi ve
              ekli belgeler üzerinde yapılan bir inceleme. Sonradan kontrol
              ise Rehberlik ve Teftiş Başkanlığı bünyesindeki ticaret
              müfettişlerince yürütülen, daha kapsamlı bir denetim süreci.
              Yönetmelik değişikliği her iki kontrol türünü de ayrı ayrı
              tanımlayıp düzenliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Yönetmelik değişikliğine karşı dava açılabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Düzenleyici işlemlere karşı iptal davası, Resmî Gazete'de
              yayımlanmasını izleyen günden itibaren 60 gün içinde
              Danıştay'da açılabilir. Bu değişiklik için bu süre 2 Şubat
              2027'de sona eriyor.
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
          Sonradan Kontrol ve Riskli İşlemlerin Kontrolü Yönetmeliği&apos;ndeki
          bu değişiklik, gümrük denetiminin nasıl yürütüleceğinden çok,
          şirketlerin kendiliğinden bildirim hakkını ne zaman
          kullanabileceğiyle ilgili. İleri veri analitiğiyle seçilen
          işlemlerde kontrol bildirimi geldikten sonra geçen süre artık
          &quot;tespit&quot; sayıldığı için, bir hatayı fark eder etmez
          bildirmek, beklemekten her zaman daha avantajlı.
        </p>
        <p className="text-lg leading-9 text-gray-700">
          İthalat veya ihracat yapan şirketlerin yapması gereken net:
          beyanname geçmişini düzenli olarak kendi içinde denetlemek, olası
          hataları gümrük idaresinden önce görüp bildirmek ve bir kontrol
          bildirimi geldiğinde süreleri kaçırmadan yanıt vermek. Gümrük ve
          dış ticaret süreçlerinizi bu yeni kurala göre gözden geçirmek
          isterseniz, birlikte değerlendirebiliriz.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/gumruk-mevzuati-yetkilendirilmis-yukumlu-statusu-yys-nedir"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">GÜMRÜK MEVZUATI • İHRACAT DESTEKLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Yetkilendirilmiş Yükümlü Statüsü (YYS) Nedir?</h3>
          </Link>
          <Link
            href="/blog/gumruk-idari-para-cezalari-2027-usulsuzluk-mesai-ucreti"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">GÜMRÜK MEVZUATI • İDARİ PARA CEZALARI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Gümrükte Usulsüzlük Cezası 2027&apos;de Ne Kadar Oldu?</h3>
          </Link>
          <Link
            href="/blog/ihracatci-birligine-uye-olmak-zorunlu-mu-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT DESTEKLERİ • İHRACATÇI BİRLİĞİ ÜYELİĞİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">İhracatçı Birliğine Üye Olmak Zorunlu mu?</h3>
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
                name: "Sonradan kontrol ne zaman devreye giriyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sonradan kontrol, eşyanın gümrük idaresince teslim edilmesinden sonra, beyan edilen bilgilerin doğruluğunu ve mevzuata uygunluğunu denetlemek amacıyla yapılan incelemedir. Yönetmelik değişikliğiyle birlikte, kontrole alınacak firma ve işlemler artık ileri veri analitiği yöntemleriyle belirleniyor.",
                },
              },
              {
                "@type": "Question",
                name: "Tespit sayılma kuralı tüm firmalar için mi geçerli?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Yeni 15. madde, yalnızca ileri veri analitiği yöntemiyle riskli bulunup sonradan kontrole alınan kişi ve işlemler için geçerli. Bu kapsamın dışında kalan bildirimlerde, idare fiilen tespit etmeden önce yapılan kendiliğinden bildirim eskisi gibi indirimli ceza doğurmaya devam ediyor.",
                },
              },
              {
                "@type": "Question",
                name: "Kontrol bildirimi geldikten sonra hatamı bildirirsem ceza indirimi alır mıyım?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "İşleminiz ileri veri analitiğiyle seçildiyse, kontrol bildiriminin yapıldığı tarih ile nihai bilgilendirmenin tebliğine kadar geçen süre gümrük idaresince tespit yapılmış sayılıyor. Bu durumda bu süre içinde yapılan bildirim, Gümrük Kanunu m.234/3 ve 235/6'daki indirimli ceza avantajını sağlamayabilir.",
                },
              },
              {
                "@type": "Question",
                name: "Gümrük Kanunu m.234'teki ceza oranları nedir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Beyan edilen ile gerçekte ödenmesi gereken vergi arasındaki fark yüzde 5'i aşarsa, bu farkın üç katı tutarında para cezası uygulanır (m.234/1-a). Hesap hatasından kaynaklanan küçük farklarda ceza yarısına iner (m.234/1-c). İdare tespit etmeden önce kendiliğinden bildirimde ise bu oranlar yüzde 10'a indirilir (m.234/3).",
                },
              },
              {
                "@type": "Question",
                name: "İkincil kontrol, sonradan kontrolden farklı mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet. İkincil kontrol, eşyanın tesliminden sonra bölge müdürlüklerinin kontrol şubelerince gümrük beyannamesi ve ekli belgeler üzerinde yapılan bir inceleme. Sonradan kontrol ise Rehberlik ve Teftiş Başkanlığı bünyesindeki ticaret müfettişlerince yürütülen, daha kapsamlı bir denetim süreci.",
                },
              },
              {
                "@type": "Question",
                name: "Yönetmelik değişikliğine karşı dava açılabilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Düzenleyici işlemlere karşı iptal davası, Resmî Gazete'de yayımlanmasını izleyen günden itibaren 60 gün içinde Danıştay'da açılabilir. Bu değişiklik için bu süre 2 Şubat 2027'de sona eriyor.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
