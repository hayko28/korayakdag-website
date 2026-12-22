import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "İnsansı Robot Geliştirme Çağrısı: Şartlar ve Destek | Koray Akdağ",
  description:
    "Sanayi ve Teknoloji Bakanlığı'nın 23 Kasım 2026'da açtığı Sanayi Uygulamaları İçin İnsansı Robot Geliştirme Çağrısı'nda kimler başvurabilir, destek oranı nedir, asgari teknik kriterler neler ve 31 Aralık 2026 son başvuru tarihine kadar neler yapılmalı; resmî kaynaklara dayanan güncel rehber.",
  keywords: [
    "İnsansı Robot Geliştirme Çağrısı",
    "Rekabet Öncesi İşbirliği Projeleri",
    "rip.sanayi.gov.tr başvuru",
    "insansı robot devlet desteği",
    "Sanayi ve Teknoloji Bakanlığı hibe 2026",
    "5746 sayılı Kanun Ar-Ge indirimi",
    "humanoid robot Türkiye teşvik",
  ],
  alternates: {
    canonical: "/blog/insansi-robot-gelistirme-cagrisi-destek-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="İnsansı Robot Geliştiren Şirketlere Yüzde 50 Hibe: Rekabet Öncesi İşbirliği Çağrısına Kimler, Nasıl Başvurabilir?"
      description="Sanayi ve Teknoloji Bakanlığı'nın 23 Kasım 2026'da açtığı Sanayi Uygulamaları İçin İnsansı Robot Geliştirme Çağrısı'nda kimler başvurabilir, destek oranı nedir, asgari teknik kriterler neler ve 31 Aralık 2026 son başvuru tarihine kadar neler yapılmalı; resmî kaynaklara dayanan güncel rehber."
      category="SANAYİ VE TEKNOLOJİ BAKANLIĞI • İNSANSI ROBOT ÇAĞRISI • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="insansi-robot-gelistirme-cagrisi-destek-2026"
      programDurumu="acik"
      sonBasvuruTarihi="31 Aralık 2026"
      coverImage="https://images.unsplash.com/photo-1786033154018-d99bcbf2959c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Projenizin Bu Çağrıya Uygunluğunu Birlikte Değerlendirelim"
      ctaText="Ortaklık yapınızdan teknik kriterlere uygunluğa, başvuru dosyanızın hazırlanmasına kadar süreci birlikte yürütelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, 23 Kasım 2026&apos;da
        fabrika üretim hatlarında çalışacak yerli insansı robotların
        geliştirilmesi için yeni bir çağrı açıldığını duyurdu: Sanayi
        Uygulamaları İçin İnsansı Robot Geliştirme Çağrısı. Çağrı, montaj
        hatlarında, lojistikte ve hassas işleme gerektiren üretim adımlarında
        çalışabilecek, iki ayak üzerinde yürüyen ve yapay zekâ ile donatılmış
        robotların yazılım, sensör, aktüatör ve tutucu (gripper) gibi kritik
        bileşenlerinin Türkiye&apos;de geliştirilmesini hedefliyor. Bu
        yazıda çağrının dayandığı mekanizmayı, kimlerin başvurabileceğini,
        destek oranını, asgari teknik kriterleri ve 31 Aralık 2026 son
        başvuru tarihine kadar izlenmesi gereken adımları resmî duyuru ve
        güvenilir haber kaynaklarına dayanarak ele alıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Çağrı, Sanayi ve Teknoloji Bakanlığı&apos;nın{" "}
            <strong>Rekabet Öncesi İşbirliği Projeleri</strong> mekanizması
            kapsamında 23 Kasım 2026&apos;da açıldı.
          </li>
          <li>
            ✔ Uygun bulunan gider kalemlerinin <strong>%50&apos;si hibe</strong>{" "}
            olarak karşılanıyor; proje başına bütçe üst sınırı duyuruda
            belirtilmedi.
          </li>
          <li>
            ✔ Başvuru için <strong>en az iki ortak</strong> gerekiyor ve
            ortaklardan <strong>en az biri işletme</strong> olmak zorunda;
            diğer ortaklar işletme, üniversite veya araştırma kuruluşu
            olabiliyor.
          </li>
          <li>
            ✔ Projenin başlangıç teknoloji olgunluk seviyesi (TRL) 3-5
            arasında olmalı ve proje sonunda <strong>en az TRL 8&apos;e</strong>{" "}
            ulaşılmalı.
          </li>
          <li>
            ✔ Robotun boy, yürüme hızı, serbestlik derecesi, taşıma
            kapasitesi ve çalışma süresi gibi konularda somut asgari teknik
            kriterler aranıyor.
          </li>
          <li>
            ✔ Proje süresi en fazla <strong>48 ay</strong>; başvurular{" "}
            <strong>rip.sanayi.gov.tr</strong> üzerinden, elektronik olarak
            yapılıyor.
          </li>
          <li>
            ✔ Son başvuru tarihi <strong>31 Aralık 2026</strong>; kesin
            rakamlar ve belge şablonları için çağrı metninin resmî portaldan
            teyit edilmesi gerekiyor.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#cagri-ne-getiriyor" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Çağrı Ne Getiriyor?
          </Link>
          <Link href="#mekanizma-nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Rekabet Öncesi İşbirliği Projesi Nedir?
          </Link>
          <Link href="#kimler-basvurabilir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Kimler Başvurabilir?
          </Link>
          <Link href="#destek-orani" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Destek Oranı ve Bütçe
          </Link>
          <Link href="#teknik-kriterler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Asgari Teknik Kriterler
          </Link>
          <Link href="#degerlendirme" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Değerlendirme Kriterleri
          </Link>
          <Link href="#basvuru-sureci" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Başvuru Süreci Adım Adım
          </Link>
          <Link href="#takvim" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Takvim ve Güncel Durum
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            10. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            11. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. ÇAĞRI NE GETİRİYOR */}
      <section id="cagri-ne-getiriyor" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Çağrı Ne Getiriyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Bakan Kacır&apos;ın duyurusuna göre çağrının hedefi, fabrika
          ortamında montaj, lojistik ve hassas işleme gibi görevleri
          yürütebilecek, iki ayak üzerinde yürüyen, yapay zekâ ile
          donatılmış yerli insansı robotların geliştirilmesi. Öncelik,
          robotun kendisi kadar robotun içindeki kritik bileşenlere de
          veriliyor: yazılım, sensör, aktüatör, tutucu (gripper) ve
          navigasyon sistemleri gibi alt sistemlerin Türkiye&apos;de
          tasarlanması ve üretilmesi hedefleniyor.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Bu, Bakanlığın son dönemde art arda açtığı yeşil dönüşüm, yapay
          zekâ ve Teknoloji Hamlesi çağrılarının devamı niteliğinde; ancak bu
          kez konu doğrudan robotik ve ileri imalat teknolojilerine
          odaklanıyor. Çağrı, tek bir şirketin değil, en az bir işletmenin
          yer aldığı bir konsorsiyumun başvurmasını öngörüyor; bu da
          programın bireysel bir Ar-Ge desteğinden çok, birden fazla
          kuruluşun bir araya gelerek risk ve maliyeti paylaştığı bir
          işbirliği modeli olarak kurgulandığını gösteriyor.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Çağrının tam metni, ekli teknik şartname ve başvuru şablonları,
            haber kaynaklarında yer almıyor; bunlar yalnızca{" "}
            <strong>rip.sanayi.gov.tr</strong> üzerinde yayımlanan resmî
            çağrı duyurusunda bulunuyor. Başvuru planlaması yapmadan önce
            bu belgeyi mutlaka doğrudan portaldan indirip inceleyin.
          </p>
        </div>
      </section>

      {/* 2. MEKANİZMA NEDİR */}
      <section id="mekanizma-nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Rekabet Öncesi İşbirliği Projesi Nedir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Çağrının hukuki dayanağı,{" "}
          <Link href="/blog/arge-merkezi-nedir-nasil-kurulur-sartlari-vergi-avantajlari-2026" className="text-orange-600 underline">
            5746 sayılı Araştırma, Geliştirme ve Tasarım Faaliyetlerinin
            Desteklenmesi Hakkında Kanun
          </Link>{" "}
          kapsamındaki &quot;rekabet öncesi işbirliği projesi&quot;
          mekanizması. Bu kavram yeni değil: Ar-Ge ve Tasarım
          Faaliyetlerinin Desteklenmesine İlişkin Uygulama ve Denetim
          Yönetmeliği, rekabet öncesi işbirliği projelerini, birden fazla
          kuruluşun ölçek ekonomisinden yararlanarak yeni süreç, sistem ve
          uygulamalar geliştirip verimliliği artırmayı hedeflediği projeler
          olarak tanımlıyor. Yani mantık şu: tek bir şirketin tek başına
          üstlenmesi çok maliyetli veya riskli olan, henüz pazara çıkmamış
          ileri teknoloji alanlarında, birden fazla kuruluş bir araya gelip
          maliyeti ve bilgiyi paylaşıyor; Bakanlık da bu işbirliğini hibeyle
          destekliyor.
        </p>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın: Bu Çağrı TÜBİTAK 1501/1507 veya Teknoloji
            Hamlesi Değil
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            İnsansı Robot Geliştirme Çağrısı,{" "}
            <Link href="/blog/tubitak-1501-1507-ar-ge-destekleri-2026" className="text-red-700 underline">
              TÜBİTAK&apos;ın sürekli açık 1501/1507 Ar-Ge çağrılarından
            </Link>{" "}
            farklı bir mekanizma üzerinden, doğrudan Sanayi ve Teknoloji
            Bakanlığı tarafından yürütülüyor. TÜBİTAK 1501/1507 tek bir
            şirketin başvurabildiği, her sektöre açık genel bir Ar-Ge destek
            programıyken, bu çağrı yalnızca insansı robot ve kritik
            bileşenlerine odaklanıyor ve en az iki ortaklı bir işbirliği
            yapısı şart koşuyor.
          </p>
          <p className="leading-8 text-gray-700">
            Aynı şekilde bu çağrıyı,{" "}
            <Link href="/blog/teknoloji-hamlesi-programi-elektronik-makine-yapay-zeka-cagrisi-2027" className="text-red-700 underline">
              Teknoloji Hamlesi Programı
            </Link>{" "}
            ile de karıştırmayın. Teknoloji Hamlesi, belirli bir öncelikli
            ürün listesindeki ürünlerin üretime geçirilmesini hedefleyen,
            TÜBİTAK ve KOSGEB&apos;i de içine alan geniş bir yatırım
            mimarisi. İnsansı Robot Geliştirme Çağrısı ise tek bir teknoloji
            alanına (insansı robot) odaklanan, rekabet öncesi aşamadaki
            Ar-Ge işbirliğini destekleyen, doğrudan Bakanlık tarafından
            yürütülen ayrı bir çağrı.
          </p>
        </div>
      </section>

      {/* 3. KİMLER BAŞVURABİLİR */}
      <section id="kimler-basvurabilir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Kimler Başvurabilir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Haberlere yansıyan çağrı şartlarına göre başvuru yapısı şöyle
          kurgulanmış:
        </p>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-green-700">
              ✅ Ortaklık Şartları
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Proje en az iki ortaklı olmalı</li>
              <li>✔ Ortaklardan en az biri işletme (şirket) olmak zorunda</li>
              <li>✔ Diğer ortaklar işletme, üniversite veya araştırma kuruluşu olabilir</li>
              <li>✔ Hiçbir ortağın proje bütçesindeki payı %85&apos;i aşamaz</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-blue-700">
              📋 Proje İçeriği Şartları
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Ar-Ge çalışması TRL 3-5 arasından başlamalı</li>
              <li>✔ Proje sonunda en az TRL 8&apos;e ulaşılmalı</li>
              <li>✔ Robot sanayi uygulamalarında kullanılacak şekilde tasarlanmalı</li>
              <li>✔ Proje sürecinde en az 3 kritik teknoloji veya bileşen geliştirilmeli</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Başvuruda en sık gözden kaçan nokta, bu çağrının tek başına bir
            şirketin kendi Ar-Ge departmanıyla yürütebileceği bir proje
            olmadığıdır. En az iki ortak ve TRL 3-5&apos;ten en az TRL
            8&apos;e çıkış şartının birlikte değerlendirilmesi gerekir:
            yani başvuru sahibi şirketin, henüz laboratuvar/prototip
            seviyesinde olan bir teknolojiyi, proje süresi içinde seri
            üretime yakın bir olgunluğa taşıyacak kapasiteye ve ortaklık
            ağına sahip olduğunu somut olarak göstermesi gerekiyor. Bu da
            iş planı ve işbirliği anlaşmasının, yalnızca teknik değil,
            ortaklar arası görev/pay dağılımını da net biçimde ortaya
            koyması anlamına geliyor.
          </p>
        </div>
      </section>

      {/* 4. DESTEK ORANI VE BÜTÇE */}
      <section id="destek-orani" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Destek Oranı ve Bütçe
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Çağrı duyurusuna dayanan haberlere göre destek mekanizması şöyle
          işliyor: proje kapsamında uygun bulunan her gider kaleminin
          <strong> %50&apos;si hibe</strong> olarak karşılanıyor. Bakan
          Kacır&apos;ın açıklamasında ise &quot;proje bütçelerinin
          %50&apos;si&quot; ifadesi geçti. Bu iki ifade pratikte çoğunlukla
          aynı sonuca varsa da, &quot;uygun gider kalemi&quot; ile &quot;toplam
          proje bütçesi&quot; arasındaki farkın (örneğin uygun olmayan
          giderlerin bütçe dışı tutulup tutulmadığının) çağrı metninden
          teyit edilmesi, bütçenizi doğru planlamanız için önemli.
        </p>
        <ul className="mb-8 ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>Proje başına bütçe üst sınırı, haberlerde ve çağrı özetinde paylaşılmadı.</li>
          <li>Proje süresi en fazla 48 ay olarak belirlenmiş.</li>
          <li>Desteklenen faaliyetler arasında tasarım, prototipleme, test, doğrulama ve sahada uygulama aşamaları yer alıyor.</li>
        </ul>
        <div className="mt-10 rounded-2xl border-l-4 border-yellow-400 bg-yellow-50 p-6">
          <p className="leading-8 text-gray-700">
            ⚠️ <strong>Dikkat:</strong> Bu çağrıya özgü desteklenen/desteklenmeyen
            gider kalemleri listesi, ödeme takvimi ve varsa ön ödeme/avans
            imkânı haber metinlerinde yer almıyor. Bu bilgiler yalnızca
            çağrı metninde ve rip.sanayi.gov.tr üzerindeki Program
            Portalı&apos;nda bulunuyor; bütçe planlamanızı bu rakamlar
            olmadan tamamlamayın.
          </p>
        </div>
      </section>

      {/* 5. ASGARİ TEKNİK KRİTERLER */}
      <section id="teknik-kriterler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Asgari Teknik Kriterler
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Çağrının en belirgin özelliği, genel bir &quot;yenilikçi
          robot&quot; tanımıyla yetinmeyip, somut alt sınır değerler
          belirlemesi. Haberlere yansıyan kriterler şöyle özetlenebilir:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kriter</th>
                <th className="p-5">Asgari Değer</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Fiziksel yapı</td>
                <td className="p-5">İki ayak üzerinde yürüyen, insan biçimli, yapay zekâ entegreli; boy en az 1,60 m</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Hareket kabiliyeti</td>
                <td className="p-5">Düz zeminde en az 1,4 m/s yürüme, en az 2,2 m/s koşma; en az 20 cm basamak tırmanma; en az 25 derece eğimde çalışma</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Serbestlik derecesi</td>
                <td className="p-5">Eller hariç en az 40 serbestlik derecesi (DOF)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Taşıma kapasitesi</td>
                <td className="p-5">Kol başına en az 15 kg; iki kolla belden en az 35 kg kaldırma</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">El ve kavrama</td>
                <td className="p-5">En az 4 parmaklı, karşı konumlanabilen başparmaklı el</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Algı sistemi</td>
                <td className="p-5">En az 2 global shutter RGB kamera, stereo derinlik algılama, 360° çevre kamerası, en az 10 m menzilli Lidar/Radar; algılama-planlama gecikmesi en fazla 100 ms</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Çalışma süresi ve şarj</td>
                <td className="p-5">Karma görevde en az 4 saat çalışma; en fazla 3 dakikada değiştirilebilen (hot-swap) batarya; %20-%80 şarj en fazla 30 dakika</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Dayanıklılık</td>
                <td className="p-5">En az IP54 koruma sınıfı; 0-40°C arasında çalışabilme</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Proje sonunda en az 5 prototip/ön seri robot üretilmesi
          öngörülüyor; bu robotların yukarıdaki kriterleri karşılayıp
          karşılamadığı akredite laboratuvarlar ve Bakanlık izleyicileri
          tarafından doğrulanacak. Bu tablo haber kaynaklarından derlenmiştir;
          nihai ve bağlayıcı teknik şartname için çağrı metninin ekindeki
          resmî dokümana bakılmalıdır.
        </p>
      </section>

      {/* 6. DEĞERLENDİRME KRİTERLERİ */}
      <section id="degerlendirme" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Değerlendirme Kriterleri
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Başvurular, haberlere yansıyan sekiz ana ölçüte göre
          değerlendiriliyor. Bunlar arasında projenin yenilikçilik düzeyi,
          Ar-Ge kalitesi, çağrının amaçlarına katkısı, projenin yaratacağı
          ekonomik değer, ekibin deneyim ve yetkinliği, bütçenin gerçekçiliği,
          sürdürülebilirlik ve sosyal etki yer alıyor. Değerlendirmenin
          ağırlıklandırma şekli ve puanlama tablosu çağrı metninde
          yayımlanıyor; başvuru dosyanızı hazırlarken bu kriterlerin her
          birine karşılık gelen somut kanıt ve veri sunmanız, değerlendirme
          puanınızı doğrudan etkiliyor.
        </p>
      </section>

      {/* 7. BAŞVURU SÜRECİ */}
      <section id="basvuru-sureci" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Başvuru Süreci Adım Adım
        </h2>
        <div className="grid gap-5 md:grid-cols-4">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Ortaklık Yapısının Kurulması</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">İşbirliği Anlaşmasının İmzalanması</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">Proje İş Planının Hazırlanması</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">rip.sanayi.gov.tr Üzerinden Başvuru</h3>
          </div>
        </div>
        <p className="mt-10 leading-8 text-gray-700">
          Başvuru belgeleri arasında, portaldaki şablona uygun hazırlanmış
          Proje İş Planı, ortakların imzaladığı İşbirliği Anlaşması ve proje
          yürütücüsünün temsil yetkisini gösteren yazı bulunuyor. Başvurular
          elektronik olarak <strong>rip.sanayi.gov.tr</strong> adresi
          üzerinden yapılıyor. Bu belgelerin hazırlanması, özellikle
          ortaklar arası görev ve bütçe dağılımının netleştirilmesi,
          başvuru sürecinin en çok zaman alan adımı; son başvuru tarihine
          yakın bir dönemde başlamak yerine, bu belgelerin erkenden
          hazırlanmaya başlanması önemli.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Ortaklık yapınızın çağrı şartlarına uygunluğundan iş planınızın
            değerlendirme kriterlerine göre güçlendirilmesine kadar süreci
            birlikte yürütebiliriz.{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              Şirketinizin bu çağrıya uygunluğunu ücretsiz ön analizle
              birlikte değerlendirelim.
            </Link>
          </p>
        </div>
      </section>

      {/* 8. TAKVİM */}
      <section id="takvim" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Takvim ve Güncel Durum
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Aşama</th>
                <th className="p-5">Tarih</th>
                <th className="p-5">Durum (22 Aralık 2026 itibarıyla)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Çağrının duyurulması</td>
                <td className="p-5">23 Kasım 2026</td>
                <td className="p-5 text-gray-500">Tamamlandı</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Son başvuru tarihi</td>
                <td className="p-5">31 Aralık 2026</td>
                <td className="p-5 text-emerald-600 font-semibold">Başvuruya açık</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Bu yazının yayımlandığı tarih itibarıyla son başvuruya az sayıda
          gün kalmış durumda. Projesi hâlihazırda belirli bir olgunlukta
          olan ve ortaklık yapısını önceden kurmuş şirketlerin bu süre
          içinde başvuru dosyasını tamamlaması mümkün olsa da, sıfırdan bir
          konsorsiyum kurma ihtiyacı olan şirketlerin, bu dönemde
          yetişemese dahi Bakanlığın benzer rekabet öncesi işbirliği
          çağrılarını düzenli yayımladığını ve gelecek çağrı dönemleri için
          şimdiden hazırlık yapmasının anlamlı olduğunu belirtmek gerekir.
          Güncel durumu ve olası ek süre uzatımlarını rip.sanayi.gov.tr
          üzerinden takip edin.
        </p>
      </section>

      {/* 9. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ortaklık yapınızın en az iki ortaklı ve en az bir işletme içerdiğinden emin olun
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Projenizin başlangıç ve hedef TRL seviyelerini (3-5&apos;ten en az 8&apos;e) net biçimde belgeleyin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Asgari teknik kriterleri çağrı metninden teyit edip teknik tasarımınızı buna göre konumlandırın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ &quot;Uygun gider kaleminin %50&apos;si&quot; ile &quot;proje bütçesinin %50&apos;si&quot; ayrımını çağrı metninden netleştirin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Proje başına bütçe üst sınırı olup olmadığını başvurudan önce öğrenin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Son başvuru tarihini ve olası ek süreleri rip.sanayi.gov.tr&apos;den düzenli takip edin
          </div>
        </div>
      </section>

      {/* 10. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://rip.sanayi.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Sanayi ve Teknoloji Bakanlığı - Rekabet Öncesi İşbirliği Projeleri Portalı (rip.sanayi.gov.tr)
            </a>
          </li>
          <li>
            <a
              href="https://www.sanayi.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Sanayi ve Teknoloji Bakanlığı - Resmî Duyurular
            </a>
          </li>
          <li>
            <a
              href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5746&MevzuatTur=1&MevzuatTertip=5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              5746 Sayılı Araştırma, Geliştirme ve Tasarım Faaliyetlerinin Desteklenmesi Hakkında Kanun
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Projenizin Bu Çağrıya Uygunluğunu Birlikte Değerlendirelim
          </h3>
          <p className="leading-8 text-gray-700">
            Ortaklık yapınızın şartlara uygunluğundan TRL seviyenizin
            doğru konumlandırılmasına, iş planınızın değerlendirme
            kriterlerine göre güçlendirilmesinden başvuru dosyanızın
            tamamlanmasına kadar süreci birlikte yürütebiliriz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Ayrıca{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              destek uygunluk analizi sayfamızı inceleyebilirsiniz
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 11. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          11. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              İnsansı Robot Geliştirme Çağrısı&apos;na tek bir şirket olarak başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Çağrı, en az iki ortaklı bir proje yapısı şart
              koşuyor ve ortaklardan en az birinin işletme olması
              gerekiyor. Diğer ortaklar işletme, üniversite veya araştırma
              kuruluşu olabilir; tek başına bir şirketin başvurusu kabul
              edilmiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Destek oranı gerçekten yüzde 50 mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Haberlere göre uygun bulunan gider kalemlerinin yüzde
              50&apos;si hibe olarak karşılanıyor. Ancak &quot;uygun gider
              kalemi&quot; ile &quot;proje bütçesinin tamamı&quot; arasındaki
              farkı ve varsa istisnaları, başvuru öncesinde çağrı metninden
              teyit etmeniz gerekiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Bu çağrı TÜBİTAK 1501/1507 ile aynı şey mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. TÜBİTAK 1501/1507, her sektörden tek bir şirketin
              başvurabildiği, sürekli açık genel bir Ar-Ge destek programı.
              İnsansı Robot Geliştirme Çağrısı ise Sanayi ve Teknoloji
              Bakanlığı tarafından, yalnızca insansı robot teknolojisine
              odaklanan ve en az iki ortaklı bir işbirliği yapısı gerektiren
              ayrı bir çağrı.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Robotun kesinlikle insan boyunda ve görünümünde olması mı gerekiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Haberlere yansıyan asgari teknik kriterlere göre robotun iki
              ayak üzerinde yürüyen, insan biçimli bir yapıda olması ve
              boyunun en az 1,60 metre olması bekleniyor. Tam teknik
              şartnamedeki tolerans ve istisnalar için çağrı metninin
              esas alınması gerekiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Proje başına bir bütçe üst sınırı var mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Haberlerde ve çağrı özetlerinde bir proje başına bütçe üst
              sınırı paylaşılmadı. Bu bilgi, yalnızca çağrı metninde ve
              rip.sanayi.gov.tr üzerindeki Program Portalı&apos;nda yer
              alıyor; bütçe planlamanızı bu rakam olmadan tamamlamayın.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Son başvuru tarihini kaçırırsam yeni bir çağrı dönemi olacak mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Bakanlık, rekabet öncesi işbirliği projeleri ve benzer
              Ar-Ge/yeşil dönüşüm çağrılarını düzenli aralıklarla
              yayımlıyor. Bu çağrı dönemini kaçırsanız dahi, ortaklık
              yapınızı ve iş planınızı şimdiden hazırlamanız, ileride
              açılabilecek benzer bir çağrıya daha hızlı başvurmanızı
              sağlar.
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
          İnsansı Robot Geliştirme Çağrısı, Türkiye&apos;de ileri robotik ve
          yapay zekâ alanında çalışan şirketler, üniversiteler ve araştırma
          kuruluşları için somut ve hibe oranı yüksek bir fırsat penceresi
          açıyor. Ama bu fırsatı değerlendirmenin ön koşulu net: tek
          başınıza değil, en az bir işletmenin yer aldığı bir ortaklık
          yapısıyla, somut bir TRL yükseltme planıyla ve çağrının
          belirlediği teknik kriterlere uygun bir proje tasarımıyla
          başvurmak gerekiyor.
        </p>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Ortaklık yapınızın şartlara uygunluğunun değerlendirilmesinden
          iş planınızın güçlendirilmesine, başvuru dosyanızın
          hazırlanmasından destek kararı sonrası süreç takibine kadar
          Koray Akdağ / Sistem Global Danışmanlık olarak yanınızdayız. Ayrı
          bir danışmanlık firması aramanıza gerek kalmadan başvuru
          sürecinizi tek noktadan yürütebiliriz.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/arge-merkezi-nedir-nasil-kurulur-sartlari-vergi-avantajlari-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">AR-GE MERKEZİ • 5746 SAYILI KANUN • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Ar-Ge Merkezi Nedir? Nasıl Kurulur?</h3>
          </Link>
          <Link
            href="/blog/tubitak-1501-1507-ar-ge-destekleri-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TÜBİTAK • TEYDEB • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">TÜBİTAK 1501 ve 1507 Ar-Ge Destekleri 2026</h3>
          </Link>
          <Link
            href="/blog/teknoloji-hamlesi-programi-elektronik-makine-yapay-zeka-cagrisi-2027"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SANAYİ VE TEKNOLOJİ BAKANLIĞI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Teknoloji Hamlesi Programı&apos;nda Yeni Çağrı</h3>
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
                name: "İnsansı Robot Geliştirme Çağrısı'na tek bir şirket olarak başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Çağrı, en az iki ortaklı bir proje yapısı şart koşuyor ve ortaklardan en az birinin işletme olması gerekiyor. Diğer ortaklar işletme, üniversite veya araştırma kuruluşu olabilir; tek başına bir şirketin başvurusu kabul edilmiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Destek oranı gerçekten yüzde 50 mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Haberlere göre uygun bulunan gider kalemlerinin yüzde 50'si hibe olarak karşılanıyor. Ancak uygun gider kalemi ile proje bütçesinin tamamı arasındaki farkı ve varsa istisnaları, başvuru öncesinde çağrı metninden teyit etmeniz gerekiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Bu çağrı TÜBİTAK 1501/1507 ile aynı şey mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. TÜBİTAK 1501/1507, her sektörden tek bir şirketin başvurabildiği, sürekli açık genel bir Ar-Ge destek programı. İnsansı Robot Geliştirme Çağrısı ise Sanayi ve Teknoloji Bakanlığı tarafından, yalnızca insansı robot teknolojisine odaklanan ve en az iki ortaklı bir işbirliği yapısı gerektiren ayrı bir çağrı.",
                },
              },
              {
                "@type": "Question",
                name: "Robotun kesinlikle insan boyunda ve görünümünde olması mı gerekiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Haberlere yansıyan asgari teknik kriterlere göre robotun iki ayak üzerinde yürüyen, insan biçimli bir yapıda olması ve boyunun en az 1,60 metre olması bekleniyor. Tam teknik şartnamedeki tolerans ve istisnalar için çağrı metninin esas alınması gerekiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Proje başına bir bütçe üst sınırı var mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Haberlerde ve çağrı özetlerinde bir proje başına bütçe üst sınırı paylaşılmadı. Bu bilgi yalnızca çağrı metninde ve rip.sanayi.gov.tr üzerindeki Program Portalı'nda yer alıyor; bütçe planlamasını bu rakam olmadan tamamlamamak gerekir.",
                },
              },
              {
                "@type": "Question",
                name: "Son başvuru tarihini kaçırırsam yeni bir çağrı dönemi olacak mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Bakanlık, rekabet öncesi işbirliği projeleri ve benzer Ar-Ge/yeşil dönüşüm çağrılarını düzenli aralıklarla yayımlıyor. Bu çağrı dönemi kaçırılsa dahi, ortaklık yapısının ve iş planının şimdiden hazırlanması, ileride açılabilecek benzer bir çağrıya daha hızlı başvurmayı sağlar.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
