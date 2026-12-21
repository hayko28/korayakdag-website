import { Metadata } from "next";
import Link from "next/link";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Hazine Arazisinde Yatırım Ön İzni 4 Yıla Çıktı | Koray Akdağ",
  description:
    "15 Aralık 2026 tarihli ve 33461 sayılı Resmî Gazete'de yayımlanan 427 sıra no'lu Milli Emlak Genel Tebliği ile yatırım amaçlı Hazine taşınmazı satışında ön izin süresi toplamda 2 yıldan 4 yıla çıktı. Asgari yatırım şartları, geçiş hükmü ve geri alma riskiyle resmî kaynaklara dayanan güncel rehber.",
  keywords: [
    "hazine arazisi yatırım",
    "yatırım amaçlı hazine taşınmazı satışı",
    "milli emlak genel tebliği 427",
    "hazine taşınmazı ön izin süresi",
    "hazine arazisi ihalesiz satış şartları",
    "4706 sayılı kanun ek 3 madde",
    "yatırım teşvik belgesi hazine arazisi",
  ],
  alternates: {
    canonical: "/blog/hazine-arazisi-yatirim-on-izin-suresi-4-yila-cikti-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Yatırım Amaçlı Hazine Taşınmazında Ön İzin Süresi Dört Yıla Çıktı: 2026 Milli Emlak Tebliği Ne Değiştirdi?"
      description="15 Aralık 2026 tarihli ve 33461 sayılı Resmî Gazete'de yayımlanan 427 sıra no'lu Milli Emlak Genel Tebliği değişikliğiyle, yatırım amaçlı Hazine taşınmazı satışında tanınan ön izin süresi toplamda en çok iki yıldan dört yıla çıkarıldı. 4706 sayılı Kanun'a dayanan asgari yatırım ve istihdam şartları, geçiş hükmü, başvuru süreci ve geri alma riskiyle resmî kaynaklara dayanan güncel rehber."
      category="YATIRIM TEŞVİKLERİ • HAZİNE TAŞINMAZI SATIŞI • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="hazine-arazisi-yatirim-on-izin-suresi-4-yila-cikti-2026"
      coverImage="https://images.unsplash.com/photo-1786744026397-32dade526eaa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Hazine Arazisi Üzerinden Yatırım Planınızı Birlikte Değerlendirelim"
      ctaText="Fabrika veya tesis yatırımınız için Hazine taşınmazı satın almayı, mevcut ön izninizi uzatmayı veya yatırım teşvik belgenizle bu süreci uyumlu hale getirmeyi düşünüyorsanız, şartları ve riskleri birlikte netleştirelim."
    >
      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-8">
        <h2 className="mb-4 text-2xl font-bold text-[#071A2F]">
          🟢 Kısaca: Hazine Arazisinde Ön İzin Süresinde Ne Değişti?
        </h2>
        <ul className="space-y-3 text-lg text-gray-700">
          <li>✔ <strong>15 Aralık 2026</strong> tarihli, <strong>33461 sayılı</strong> Resmî Gazete&apos;de yayımlanan <strong>427 sıra no&apos;lu Milli Emlak Genel Tebliği</strong> ile, yatırım amaçlı Hazine taşınmazı satışında imar/tapu işlemleri tamamlanana kadar tanınan <strong>ön izin süresi</strong> değişti.</li>
          <li>✔ Eski kuralda ön izin 1 yıldı ve yalnızca 1 yıl daha uzatılabiliyordu; <strong>toplam en çok 2 yıl</strong>.</li>
          <li>✔ Yeni kuralda ön izin yine 1 yıl ama her seferinde 1 yıl olmak üzere <strong>toplam 3 yıl daha</strong> uzatılabiliyor; <strong>toplam en çok 4 yıl</strong>.</li>
          <li>✔ Uzatma otomatik değil: yatırımcının kendi kusuru dışında <strong>kamudan kaynaklanan veya idarece kabul edilebilir</strong> bir sebep olması gerekiyor.</li>
          <li>✔ Değişiklikten önce verilmiş ve başlangıcından itibaren <strong>4 yılı dolmamış</strong> ön izinler de talep halinde bu yeni süreden yararlanabiliyor.</li>
          <li>✔ Satışa konu olabilmek için hâlâ <strong>en az 50 milyon ABD doları karşılığı TL</strong> yatırım ve <strong>en az 100 kişi istihdam</strong> şartı aranıyor; bu eşikler değişmedi.</li>
          <li>✔ Yatırım süresinde tamamlanmazsa veya amacı dışında kullanılırsa taşınmaz, satış bedelinin <strong>%10&apos;u kesilerek</strong> Hazineye geri alınabiliyor.</li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">📑 İçindekiler</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Yatırım Amaçlı Hazine Taşınmazı Satışı Nedir?
          </Link>
          <Link href="#degisiklik" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. 15 Aralık 2026 Değişikliği: Madde Madde Ne Değişti?
          </Link>
          <Link href="#on-izin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Ön İzin Süresi: Eski ve Yeni Düzen
          </Link>
          <Link href="#gecis-hukmu" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Mevcut Ön İzinler İçin Geçiş Hükmü
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Karıştırmayın: Ön İzin Süresi mi, Teşvik Belgesi Süresi mi?
          </Link>
          <Link href="#sartlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Kimler Bu Satıştan Yararlanabilir? Asgari Şartlar
          </Link>
          <Link href="#basvuru" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Başvuru ve Satış Süreci Adım Adım
          </Link>
          <Link href="#risk" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Geri Alma Riski ve Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            10. Sık Sorulan Sorular
          </Link>
          <Link href="#sonuc" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            11. Sonuç
          </Link>
        </div>
      </div>

      {/* 1. NEDİR */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Yatırım Amaçlı Hazine Taşınmazı Satışı Nedir?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          4706 sayılı Hazineye Ait Taşınmaz Malların Değerlendirilmesi
          Hakkında Kanun&apos;un ek 3. maddesi, belirli büyüklükteki
          yatırımları gerçekleştirecek yatırımcılara Hazineye ait
          taşınmazların <strong>ihalesiz</strong>, doğrudan satış
          yoluyla devredilmesine imkân tanıyor. Bu satışın usul ve
          esasları, Çevre, Şehircilik ve İklim Değişikliği Bakanlığı
          tarafından çıkarılan <strong>Milli Emlak Genel Tebliği
          (Sıra No: 334)</strong> ile düzenleniyor. Tebliğ ilk olarak
          2 Nisan 2011 tarihinde yürürlüğe girmiş, o tarihten beri
          birkaç kez güncellenmişti.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Bu yolun mantığı basit: imar planında sanayi/yatırım amacına
          ayrılmış veya böyle bir plana kavuşturulabilecek bir Hazine
          taşınmazı varsa ve bir yatırımcı burada ciddi büyüklükte bir
          yatırım yapmayı taahhüt ediyorsa, taşınmaz piyasa değerinin
          belirgin şekilde altında kalan <strong>harca esas değer</strong>{" "}
          üzerinden, ilansız/ihalesiz olarak bu yatırımcıya satılabiliyor.
          Karşılığında yatırımcı, yatırımı belirlenen sürede tamamlama,
          belirlenen sayıda istihdam sağlama ve taşınmazı en az 10 yıl
          boyunca yatırım amacı dışında kullanmama gibi ağır yükümlülükler
          altına giriyor.
        </p>
        <p className="leading-8 text-gray-700">
          15 Aralık 2026&apos;da yürürlüğe giren değişiklik, bu sistemin
          temelini değiştirmiyor; ancak sürecin en çok tıkandığı noktaya,
          imar/tapu işlemlerinin tamamlanmasını beklerken tanınan{" "}
          <strong>ön izin süresine</strong> dokunuyor ve aynı zamanda
          tebliği güncel yatırım teşvik sistemine (9903 sayılı Karar) ve
          güncel kurum isimlerine uyarlıyor.
        </p>
      </section>

      {/* 2. DEĞİŞİKLİK ÖZETİ */}
      <section id="degisiklik" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. 15 Aralık 2026 Değişikliği: Madde Madde Ne Değişti?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından
          hazırlanan <strong>427 sıra no&apos;lu Milli Emlak Genel
          Tebliği</strong>, 15 Aralık 2026 tarihli ve 33461 sayılı Resmî
          Gazete&apos;de yayımlandı ve yayımı tarihinde yürürlüğe girdi.
          Tebliğ, 334 sıra no&apos;lu ana tebliğin dokuz maddesinde
          değişiklik yapıyor:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Alan</th>
                <th className="p-5">Değişiklik</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kurum isimleri</td>
                <td className="p-5">Hazine Müsteşarlığı ifadesi Sanayi ve Teknoloji Bakanlığı olarak güncellendi.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Teşvik mevzuatı referansı</td>
                <td className="p-5">2012/3305 sayılı eski Karar yerine 29 Mayıs 2025 tarihli ve 9903 sayılı Cumhurbaşkanı Kararı esas alındı.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Başvuru mercii</td>
                <td className="p-5">Defterdarlık/malmüdürlüğü yerine Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü, Milli Emlak Müdürlüğü/Şefliği veya Bakanlık Milli Emlak Genel Müdürlüğü.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ön izin süresi (madde 4)</td>
                <td className="p-5">Uzatma gerekçesi ve toplam süre genişletildi; ayrıntı aşağıdaki bölümde.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Geçici madde (XII)</td>
                <td className="p-5">Yürürlükten önceki ön izinler için geçiş hükmü eklendi.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ekler (1, 2, 4, 5)</td>
                <td className="p-5">Bölge listesi, başvuru dilekçesi, taahhütname ve ön izin sözleşmesi örnekleri güncellendi.</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Bölge sayısı (Ek-1)</td>
                <td className="p-5">2011&apos;deki dört bölgeli yapıdan, güncel yatırım teşvik sistemiyle uyumlu altı bölgeli yapıya geçildi.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 leading-8 text-gray-700">
          Bölge listesindeki değişiklik önemli bir ayrıntı: bir
          taşınmazın hangi bölgede sayıldığı, yatırımın hangi teşvik
          unsurlarından (vergi, SGK, faiz desteği gibi) yararlanacağını
          doğrudan etkiliyor. Başvuru öncesinde taşınmazın bulunduğu ilin
          güncel Ek-1 listesinde hangi bölgede yer aldığını kontrol etmek
          gerekiyor.
        </p>
      </section>

      {/* 3. ÖN İZİN SÜRESİ */}
      <section id="on-izin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Ön İzin Süresi: Eski ve Yeni Düzen
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Taşınmaz, satışa konu olduğunda belediye sınırları içinde ve
          imar planında yatırım amacına zaten ayrılmışsa doğrudan satış
          yapılabiliyor. Ama imar planı henüz uygun değilse veya tapu
          işlemleri tamamlanmamışsa, yatırımcıya bu işlemleri tamamlaması
          için bedelsiz bir <strong>ön izin</strong> veriliyor ve taraflar
          arasında bir Ön İzin Sözleşmesi imzalanıyor. Değişiklik, tam
          olarak bu sürenin uzatılmasına odaklanıyor:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Unsur</th>
                <th className="p-5">Eski Düzen</th>
                <th className="p-5">Yeni Düzen (15 Aralık 2026&apos;dan itibaren)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">İlk ön izin süresi</td>
                <td className="p-5">1 yıl</td>
                <td className="p-5">1 yıl (değişmedi)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Uzatma gerekçesi</td>
                <td className="p-5">Mücbir sebep veya kamudan kaynaklanan gecikme</td>
                <td className="p-5">Yatırımcının kusuru dışında kamudan kaynaklanan ve/veya idarece kabul edilebilir sebep</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Her uzatma süresi</td>
                <td className="p-5">En çok 1 yıl</td>
                <td className="p-5">Her seferinde 1 yıla kadar</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Uzatma sayısı</td>
                <td className="p-5">Yalnızca 1 kez</td>
                <td className="p-5">En çok 3 kez</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Toplam ön izin süresi</td>
                <td className="p-5">En çok 2 yıl</td>
                <td className="p-5 font-semibold text-emerald-700">En çok 4 yıl</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 leading-8 text-gray-700">
          Uzatma hiçbir durumda kendiliğinden gerçekleşmiyor. Yatırımcının
          ilgili il müdürlüğüne yazılı talepte bulunması ve gecikmenin
          kendi kusurundan kaynaklanmadığını göstermesi gerekiyor. İdare,
          gecikmenin kamudan mı yoksa yatırımcıdan mı kaynaklandığını
          değerlendirip talebi kabul veya reddediyor.
        </p>
      </section>

      {/* 4. GEÇİŞ HÜKMÜ */}
      <section id="gecis-hukmu" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Mevcut Ön İzinler İçin Geçiş Hükmü
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Tebliğe eklenen yeni <strong>XII. Geçici Madde</strong>, 15
          Aralık 2026&apos;dan önce verilmiş ve henüz süresi dolmamış ön
          izinleri de kapsıyor. Buna göre, ön izin başlangıç tarihinden
          itibaren <strong>dört yıl dolmamış</strong> olan ön izinler,
          yatırımcının talebi ve gecikmenin kusursuz bir sebebe
          dayandığının ortaya konması hâlinde yeni süreden
          yararlanabiliyor. Dört yıllık üst sınır, uzatma talebinin
          yapıldığı tarihten değil, <strong>ön izin sözleşmesinin
          başlangıç tarihinden</strong> hesaplanıyor.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
            <h3 className="mb-3 text-lg font-bold text-[#071A2F]">✔ Geçiş hükmünden yararlanabilir</h3>
            <p className="text-gray-700">
              Ön izin başlangıcı 10 Mart 2024 olan bir yatırımcı, bu
              tarihten itibaren dört yıl (10 Mart 2028) henüz
              dolmadığı için, şartları sağlarsa süresini bu tarihe
              kadar uzatabilir.
            </p>
          </div>
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
            <h3 className="mb-3 text-lg font-bold text-[#071A2F]">✘ Geçiş hükmü kapsamamaz</h3>
            <p className="text-gray-700">
              Ön izin başlangıcı 1 Kasım 2022 olan bir yatırımcı için
              dört yıllık süre 1 Kasım 2026&apos;da zaten dolmuş
              olduğundan, bu yatırımcı yeni düzenlemeden geriye dönük
              olarak yararlanamaz.
            </p>
          </div>
        </div>
      </section>

      {/* 5. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Karıştırmayın: Ön İzin Süresi mi, Teşvik Belgesi Süresi mi?
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Bu İki Süre Birbirinin Yerine Geçmiyor
          </h3>
          <p className="mb-6 leading-8 text-gray-700">
            Haberlerde bu değişiklik bazen &quot;yatırım süresi dört
            yıla çıktı&quot; şeklinde basitleştiriliyor. Oysa uzatılan
            süre, taşınmazın satışı <strong>öncesindeki</strong> imar ve
            tapu işlemleri için tanınan bekleme süresi. Yatırımın bizzat
            inşaat/kuruluş aşamasının ne kadar süreceği, Sanayi ve
            Teknoloji Bakanlığı&apos;nın düzenlediği{" "}
            <Link href="/blog/yatirim-tesvik-belgesi-nedir-faydalari-sartlari-2026" className="text-orange-600 underline">
              Yatırım Teşvik Belgesi
            </Link>{" "}
            üzerindeki ayrı bir süreyle belirleniyor ve bu iki süre
            birbirinden bağımsız işliyor:
          </p>
          <div className="overflow-x-auto rounded-xl border border-red-200 bg-white">
            <table className="w-full text-left">
              <thead className="bg-red-100">
                <tr>
                  <th className="p-4">Kriter</th>
                  <th className="p-4">Ön İzin Süresi</th>
                  <th className="p-4">Teşvik Belgesi Süresi</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-semibold">Ne için verilir</td>
                  <td className="p-4">Taşınmazın imar planı/tapu işlemlerinin tamamlanmasını beklemek için</td>
                  <td className="p-4">Fiilen yatırımı yapıp tesisi faaliyete geçirmek için</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold">Taşınmaz henüz satılmış mı</td>
                  <td className="p-4">Hayır, taşınmaz henüz yatırımcıya satılmamıştır</td>
                  <td className="p-4">Genellikle taşınmaz satın alındıktan sonraki süreyi kapsar</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold">Düzenleyen kurum</td>
                  <td className="p-4">Çevre, Şehircilik ve İklim Değişikliği Bakanlığı</td>
                  <td className="p-4">Sanayi ve Teknoloji Bakanlığı</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">Uzatma dayanağı</td>
                  <td className="p-4">427 sıra no&apos;lu Milli Emlak Genel Tebliği, madde 4</td>
                  <td className="p-4">9903 sayılı Karar ve ilgili uygulama usul ve esasları</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 leading-8 text-gray-700">
            Dolayısıyla ön izin süreniz uzatılmış olsa bile, taşınmazı
            satın aldıktan sonra yatırım teşvik belgenizdeki yatırımı
            tamamlama süresi ayrıca takip edilmesi gereken, bağımsız bir
            yükümlülüktür.
          </p>
        </div>
      </section>

      {/* 6. ŞARTLAR */}
      <section id="sartlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Kimler Bu Satıştan Yararlanabilir? Asgari Şartlar
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          427 sıra no&apos;lu tebliğ, 334 sıra no&apos;lu ana tebliğin
          satış şartlarını değiştirmiyor; bu şartlar hâlâ geçerli ve
          hâlâ oldukça yüksek bir eşik:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Şart</th>
                <th className="p-5">Açıklama</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Asgari yatırım tutarı</td>
                <td className="p-5">En az 50 milyon ABD doları karşılığı Türk lirası ve aynı zamanda taşınmazın rayiç değerinin en az üç katı büyüklüğünde bir yatırım.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">İstihdam şartı</td>
                <td className="p-5">İşletme faaliyete geçtikten sonra en az 100 kişilik istihdamın beş yıl boyunca sürdürülmesi.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Teşvik belgesi</td>
                <td className="p-5">Sanayi ve Teknoloji Bakanlığından alınmış bir Yatırım Teşvik Belgesi veya yatırım yeri tahsis edileceğine ilişkin yazı.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">OSB/endüstri bölgesi kontrolü</td>
                <td className="p-5">İlgili ilçede tahsis edilebilecek uygun boş OSB veya endüstri bölgesi parseli bulunmaması, ya da yatırımın bu bölgelerde yapılabilecek nitelikte olmaması.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Öz kaynak</td>
                <td className="p-5">Taahhüt edilen yatırım tutarının en az %30&apos;u kadar net öz kaynağın fizibilite raporu ve finansman tablosuyla belgelenmesi.</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Kapsam dışı faaliyetler</td>
                <td className="p-5">Tarım ve hayvancılık yatırımları, finans ve sigortacılık faaliyetleri, taahhüt işleri, yap-işlet-devret/yap-işlet modelleri ve rödovans sözleşmesine dayalı yatırımlar bu satış yolunun dışında.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 leading-8 text-gray-700">
          Aynı taşınmaz için birden fazla yatırımcı başvurursa, öz
          kaynak oranı, istihdam sayısı ve yatırım tutarı üzerinden bir
          puanlama yapılıyor; puanların eşit çıkması hâlinde daha fazla
          istihdam sağlayan başvuru tercih ediliyor.
        </p>
      </section>

      {/* 7. BAŞVURU SÜRECİ */}
      <section id="basvuru" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Başvuru ve Satış Süreci Adım Adım
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">1️⃣</div>
            <h3 className="text-base font-bold">Teşvik belgesini alın</h3>
            <p className="mt-2 text-sm text-gray-600">Sanayi ve Teknoloji Bakanlığından yatırım teşvik belgesi veya yatırım yeri tahsisine esas yazıyı edinin.</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">2️⃣</div>
            <h3 className="text-base font-bold">İl müdürlüğüne başvurun</h3>
            <p className="mt-2 text-sm text-gray-600">Taşınmazın bulunduğu Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü/Milli Emlak birimine dilekçe, fizibilite raporu ve öz kaynak belgeleriyle başvurun.</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">3️⃣</div>
            <h3 className="text-base font-bold">Değerlendirme ve ön izin</h3>
            <p className="mt-2 text-sm text-gray-600">İmar planı uygun değilse, Ön İzin Sözleşmesi imzalanarak 1 yıllık bedelsiz ön izin verilir; gerekirse yukarıdaki yeni kurallarla uzatılır.</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">4️⃣</div>
            <h3 className="text-base font-bold">İmar ve tapu işlemleri</h3>
            <p className="mt-2 text-sm text-gray-600">Taşınmaz için gerekli imar planı değişikliği ve tapu işlemleri ön izin süresi içinde yatırımcı tarafından tamamlanır.</p>
          </div>
          <div className="rounded-xl border-2 border-orange-500 p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">5️⃣</div>
            <h3 className="text-base font-bold">Doğrudan satış</h3>
            <p className="mt-2 text-sm text-gray-600">İşlemler tamamlanınca taşınmaz, harca esas değer üzerinden, ihalesiz olarak yatırımcıya satılır; Yatırım Taahhütnamesi noter onayıyla imzalanır.</p>
          </div>
          <div className="rounded-xl border-2 border-emerald-500 p-6 text-center shadow-sm">
            <div className="mb-4 text-4xl">6️⃣</div>
            <h3 className="text-base font-bold">Şerh ve yükümlülük takibi</h3>
            <p className="mt-2 text-sm text-gray-600">Tapuya 10 yıllık amaç dışı kullanım yasağı şerh edilir; yatırım ve istihdam taahhütleri süresi boyunca takip edilir.</p>
          </div>
        </div>
      </section>

      {/* 8. RİSK */}
      <section id="risk" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Geri Alma Riski ve Dikkat Edilmesi Gerekenler
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Taşınmazın piyasa değerinin altında bir bedelle satılması,
          karşılığında ağır bir geri alma riskini de beraberinde
          getiriyor. Aşağıdaki durumlardan biri gerçekleşirse, taşınmaz
          üzerindeki yapı ve tesislerle birlikte Hazineye geri alınabilir:
        </p>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-red-500">
            <li>Yatırım teşvik belgesinin iptal edilmesi.</li>
            <li>Yatırıma belirlenen sürede başlanmaması veya yatırımın tamamlanmaması.</li>
            <li>Taahhüt edilen istihdam sayısına ve süresine uyulmaması.</li>
            <li>Taşınmazın, satıştan sonraki <strong>10 yıl içinde</strong> yatırım amacı dışında kullanılması.</li>
          </ul>
          <p className="mt-6 leading-8 text-gray-700">
            Bu durumlardan biri tespit edilirse önce idari yolla Hazine
            adına devir talep ediliyor. Yatırımcı, yazılı tebligattan
            itibaren bir ay içinde devre razı olmazsa, ihtiyati tedbir
            talepli tapu iptali ve tescil davası açılabiliyor. Geri
            alma gerçekleştiğinde, Hazine satış bedelinin{" "}
            <strong>%10&apos;unu gelir olarak kaydediyor</strong>, kalanını
            faizsiz olarak iade ediyor; yatırımcı, taşınmaz üzerine
            yaptığı inşaat ve tesisler için ayrıca tazminat talep
            edemiyor.
          </p>
        </div>
        <div className="mt-8 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">💡 Uzman Notu</h3>
          <p className="leading-8 text-gray-700">
            Uygulamada en sık gözden kaçan nokta, ön izin süresinin
            uzatılmış olmasının yatırımın kendisini garanti altına
            almadığıdır. Ön izin, yalnızca taşınmazın satışa hazır hale
            gelmesini bekleme süresidir; satış gerçekleştikten sonraki
            yatırım ve istihdam taahhütlerinin takibi tamamen ayrı bir
            süreçtir ve 10 yıllık amaç dışı kullanım yasağı satış
            tarihinden itibaren işlemeye başlar. Bu nedenle taşınmazı
            satın almadan önce, yatırım teşvik belgesindeki süre ile ön
            izin/satış takviminin aynı zemine oturup oturmadığının
            ayrıca kontrol edilmesi, sonradan karşılaşılacak süre
            uyuşmazlıklarını büyük ölçüde önlüyor.
          </p>
        </div>
      </section>

      {/* 9. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Resmî Kaynaklar
        </h2>
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
            <li>
              <a href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261215.htm" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                15 Aralık 2026 Tarihli ve 33461 Sayılı Resmî Gazete - resmigazete.gov.tr
              </a>
            </li>
            <li>
              <a href="https://www.csb.gov.tr/milli-emlak-genel-mudurlugu" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                Çevre, Şehircilik ve İklim Değişikliği Bakanlığı - Milli Emlak Genel Müdürlüğü
              </a>
            </li>
            <li>
              <a href="https://www.mevzuat.gov.tr/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                mevzuat.gov.tr - 4706 Sayılı Hazineye Ait Taşınmaz Malların Değerlendirilmesi Hakkında Kanun
              </a>
            </li>
            <li>
              <a href="https://www.alomaliye.com/2026/12/15/milli-emlak-genel-tebliginde-degisiklik-sira-no-427/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                Alomaliye.com - Milli Emlak Genel Tebliği (Sıra No: 334)&apos;nde Değişiklik (Sıra No: 427)
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* 10. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Hazine arazisini doğrudan (ihalesiz) satın almak için en az ne kadar yatırım yapmam gerekiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              En az 50 milyon ABD doları karşılığı Türk lirası tutarında
              ve aynı zamanda taşınmazın rayiç değerinin en az üç katı
              büyüklüğünde bir yatırım yapmanız, bunun yanında işletme
              faaliyete geçtikten sonra en az 100 kişilik istihdamı beş
              yıl boyunca sürdürmeniz gerekiyor. Bu şartlar 427 sıra
              no&apos;lu değişiklikle değişmedi.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Ön izin süresi otomatik olarak mı 4 yıla uzuyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. İlk ön izin süresi yine 1 yıl olarak başlıyor;
              uzatma yalnızca yatırımcının talebi üzerine ve gecikmenin
              kendi kusuru dışında, kamudan kaynaklanan veya idarece
              kabul edilebilir bir sebebe dayandığının gösterilmesi
              hâlinde, her seferinde en çok 1 yıl ve toplamda en çok 3
              kez olmak üzere veriliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Ön iznim 2026 öncesinden geliyor, yeni kuraldan yararlanabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Ön izin sözleşmenizin başlangıç tarihinden itibaren henüz 4
              yıl dolmadıysa, talep etmeniz ve şartları sağlamanız
              hâlinde yararlanabilirsiniz. Başlangıç tarihinden itibaren
              4 yıl zaten dolmuşsa, tebliğin geçiş hükmü bu ön izni
              kapsamıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Ön izin süresi ile Yatırım Teşvik Belgesi&apos;ndeki yatırım tamamlama süresi aynı şey mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır, ikisi tamamen farklı süreçlerdir. Ön izin süresi,
              taşınmaz size satılmadan önceki imar ve tapu işlemlerini
              bekleme süresidir ve Milli Emlak mevzuatına tabidir.
              Yatırım Teşvik Belgesi&apos;ndeki süre ise taşınmazı satın
              aldıktan sonra fiilen yatırımı tamamlayıp tesisi faaliyete
              geçirmeniz için Sanayi ve Teknoloji Bakanlığı tarafından
              tanınan ayrı bir süredir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Hazine arazisini amacı dışında kullanırsam veya yatırımı tamamlayamazsam ne olur?
            </h3>
            <p className="leading-8 text-gray-700">
              Teşvik belgesinin iptali, yatırıma süresinde
              başlanmaması veya tamamlanmaması, istihdam taahhüdüne
              uyulmaması ya da taşınmazın satıştan sonraki 10 yıl
              içinde amacı dışında kullanılması durumunda taşınmaz,
              üzerindeki yapı ve tesislerle birlikte Hazineye geri
              alınabiliyor. Satış bedelinin %10&apos;u Hazineye gelir
              yazılıyor, kalanı size faizsiz olarak iade ediliyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Bu düzenleme hangi yatırımları kapsamıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Tarım ve hayvancılık yatırımları, finans ve sigortacılık
              faaliyetleri, taahhüt işleri ile yap-işlet-devret/yap-işlet
              modeli ve rödovans sözleşmesine dayalı yatırımlar bu
              doğrudan satış yolunun kapsamı dışında tutuluyor.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-24 scroll-mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Hazine Arazisi Üzerinden Yatırım Planınızı Birlikte Değerlendirelim
          </h3>
          <p className="leading-8 text-gray-700">
            Fabrika veya tesis yatırımınız için Hazine taşınmazı satın
            almayı planlıyor, mevcut ön izninizin yeni süreden
            yararlanıp yararlanamayacağını merak ediyor veya bu süreci{" "}
            <Link href="/blog/yatirim-tesvik-belgesi-nedir-faydalari-sartlari-2026" className="text-orange-600 underline">
              Yatırım Teşvik Belgesi
            </Link>{" "}
            sürecinizle uyumlu hale getirmek istiyorsanız, şartları ve
            riskleri birlikte netleştirelim.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçin.
            </Link>
          </p>
        </div>
      </section>

      {/* 11. SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          11. Sonuç
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          15 Aralık 2026 değişikliği, yatırım amaçlı Hazine taşınmazı
          satışında en çok şikâyet edilen noktalardan birini, imar ve
          tapu işlemlerinin uzadığı durumlarda yatırımcının elinin
          kolunun bağlı kalmasını hafifletiyor. Ön izin süresinin
          toplamda 2 yıldan 4 yıla çıkması, büyük ölçekli imalat
          yatırımları için gerçek bir nefes alanı yaratıyor. Ama asgari
          50 milyon dolarlık yatırım ve 100 kişilik istihdam eşiği,
          10 yıllık amaç dışı kullanım yasağı ve geri alma riski aynen
          duruyor; bu da sürecin baştan, teşvik belgesi ve finansman
          planıyla birlikte dikkatli kurgulanmasını gerektiriyor.
        </p>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Koray Akdağ / Sistem Global Danışmanlık olarak, büyük ölçekli
          yatırım projelerinde Hazine taşınmazı temini, yatırım teşvik
          belgesi süreci ve bu iki sürecin takvimini uyumlu hale
          getirme konusunda yatırımcılara danışmanlık sağlıyoruz.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/yatirim-tesvik-belgesi-nedir-faydalari-sartlari-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YATIRIM TEŞVİKLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Yatırım Teşvik Belgesi Nedir? Faydaları ve Şartları</h3>
          </Link>
          <Link
            href="/blog/proje-bazli-tesvik-sistemi-2026-degisiklikleri"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YATIRIM TEŞVİKLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Proje Bazlı Teşvik Sisteminde 2026 Değişikliği</h3>
          </Link>
          <Link
            href="/blog/osb-hisse-devri-parsel-tahsis-iptali-2026-yonetmelik-degisikligi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">ORGANİZE SANAYİ BÖLGESİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">OSB&apos;de Hisse Devri ve Tahsis İptali Riski</h3>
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
                name: "Hazine arazisini doğrudan (ihalesiz) satın almak için en az ne kadar yatırım yapmam gerekiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "En az 50 milyon ABD doları karşılığı Türk lirası tutarında ve aynı zamanda taşınmazın rayiç değerinin en az üç katı büyüklüğünde bir yatırım yapmanız, bunun yanında işletme faaliyete geçtikten sonra en az 100 kişilik istihdamı beş yıl boyunca sürdürmeniz gerekiyor. Bu şartlar 427 sıra no'lu değişiklikle değişmedi.",
                },
              },
              {
                "@type": "Question",
                name: "Ön izin süresi otomatik olarak mı 4 yıla uzuyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. İlk ön izin süresi yine 1 yıl olarak başlıyor; uzatma yalnızca yatırımcının talebi üzerine ve gecikmenin kendi kusuru dışında, kamudan kaynaklanan veya idarece kabul edilebilir bir sebebe dayandığının gösterilmesi hâlinde, her seferinde en çok 1 yıl ve toplamda en çok 3 kez olmak üzere veriliyor.",
                },
              },
              {
                "@type": "Question",
                name: "Ön iznim 2026 öncesinden geliyor, yeni kuraldan yararlanabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ön izin sözleşmenizin başlangıç tarihinden itibaren henüz 4 yıl dolmadıysa, talep etmeniz ve şartları sağlamanız hâlinde yararlanabilirsiniz. Başlangıç tarihinden itibaren 4 yıl zaten dolmuşsa, tebliğin geçiş hükmü bu ön izni kapsamıyor.",
                },
              },
              {
                "@type": "Question",
                name: "Ön izin süresi ile Yatırım Teşvik Belgesi'ndeki yatırım tamamlama süresi aynı şey mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır, ikisi tamamen farklı süreçlerdir. Ön izin süresi, taşınmaz size satılmadan önceki imar ve tapu işlemlerini bekleme süresidir ve Milli Emlak mevzuatına tabidir. Yatırım Teşvik Belgesi'ndeki süre ise taşınmazı satın aldıktan sonra fiilen yatırımı tamamlayıp tesisi faaliyete geçirmeniz için Sanayi ve Teknoloji Bakanlığı tarafından tanınan ayrı bir süredir.",
                },
              },
              {
                "@type": "Question",
                name: "Hazine arazisini amacı dışında kullanırsam veya yatırımı tamamlayamazsam ne olur?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Teşvik belgesinin iptali, yatırıma süresinde başlanmaması veya tamamlanmaması, istihdam taahhüdüne uyulmaması ya da taşınmazın satıştan sonraki 10 yıl içinde amacı dışında kullanılması durumunda taşınmaz, üzerindeki yapı ve tesislerle birlikte Hazineye geri alınabiliyor. Satış bedelinin %10'u Hazineye gelir yazılıyor, kalanı faizsiz olarak iade ediliyor.",
                },
              },
              {
                "@type": "Question",
                name: "Bu düzenleme hangi yatırımları kapsamıyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Tarım ve hayvancılık yatırımları, finans ve sigortacılık faaliyetleri, taahhüt işleri ile yap-işlet-devret/yap-işlet modeli ve rödovans sözleşmesine dayalı yatırımlar bu doğrudan satış yolunun kapsamı dışında tutuluyor.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
