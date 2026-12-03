import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "TÜBİTAK 1719 EUREKA Afetlerde Dirençlilik Çağrısı: Uluslararası Ar-Ge Rehberi (2026) | Koray Akdağ",
  description:
    "TÜBİTAK'ın yürüttüğü 1719-EUREKA Afetlerde Dayanıklılık, Müdahale ve İyileştirme çağrısında ulusal proje başvurusu için son tarih 16 Aralık 2026. Deprem, afet ve kriz teknolojisi geliştiren şirketler için kapsam, bütçe, destek oranları, başvuru süreci ve şartlarla güncel rehber.",
  keywords: [
    "TÜBİTAK 1719 EUREKA",
    "EUREKA afetlerde dirençlilik çağrısı",
    "deprem teknolojisi Ar-Ge desteği",
    "EUREKA Network Türkiye başvuru",
    "TÜBİTAK uluslararası Ar-Ge desteği",
    "afet teknolojisi devlet desteği",
    "PRODİS başvuru TÜBİTAK 1719",
  ],
  alternates: {
    canonical: "/blog/tubitak-1719-eureka-afetlerde-direnclilik-cagrisi-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="TÜBİTAK 1719 EUREKA Afetlerde Dirençlilik Çağrısı Nedir? Deprem ve Afet Teknolojisi Şirketleri İçin Uluslararası Ar-Ge Rehberi"
      description="TÜBİTAK'ın EUREKA Network kapsamında yürüttüğü 1719-Afetlerde Dayanıklılık, Müdahale ve İyileştirme çağrısında ulusal proje başvurusu için son tarih 16 Aralık 2026. Deprem erken uyarı sistemlerinden arama-kurtarma robotlarına kadar afet teknolojisi geliştiren şirketler için çağrının kapsamını, bütçe ve destek oranlarını, başvuru sırasını ve şartlarını resmî TÜBİTAK çağrı metnine dayanarak derledik."
      category="TÜBİTAK • EUREKA AFETLERDE DİRENÇLİLİK • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="tubitak-1719-eureka-afetlerde-direnclilik-cagrisi-2026"
      programDurumu="acik"
      sonBasvuruTarihi="16 Aralık 2026 (ulusal proje başvurusu)"
      coverImage="https://images.unsplash.com/photo-1762944082372-760c4fe5076e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Ar-Ge Projenizin Hangi TÜBİTAK Çağrısına Uygun Olduğunu Birlikte Belirleyelim"
      ctaText="EUREKA 1719 gibi uluslararası ortaklık gerektiren çağrılar her şirkete uygun olmayabilir. Projenizin niteliğine göre 1501, 1507, 1707 veya uluslararası EUREKA/Eurostars çağrılarından hangisinin size daha uygun olduğunu, bütçe planlamasından başvuru sürecine kadar birlikte değerlendirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Türkiye&apos;nin 2023 depremlerinden sonra deprem erken uyarı
        sistemleri, yapısal izleme teknolojileri ve arama-kurtarma
        çözümlerine olan ilgi hem kamu hem özel sektörde belirgin şekilde
        arttı. TÜBİTAK&apos;ın EUREKA Network çapında yürüttüğü 1719-Afetlerde
        Dayanıklılık, Müdahale ve İyileştirme çağrısı, bu alanda çalışan
        şirketlerin yurt dışındaki teknoloji ortaklarıyla birlikte
        yürüttükleri Ar-Ge projelerine destek sağlıyor. Çağrının 2026 dönemi
        için ulusal proje başvurusu son tarihi 16 Aralık 2026&apos;da
        doluyor. Bu yazıda çağrının kapsamını, kimlerin ve hangi şartlarla
        başvurabileceğini, bütçe ve destek oranlarını, başvuru sırasını ve
        gelecek dönem için nasıl hazırlanılacağını resmî TÜBİTAK çağrı
        metnine dayanarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Çağrı kodu <strong>1719-EUREKA Afetlerde Dayanıklılık,
            Müdahale ve İyileştirme</strong>; deprem, sel, orman yangını gibi
            doğal afetler ile endüstriyel kaza, altyapı arızası gibi insan
            kaynaklı afetlere yönelik Ar-Ge projelerini kapsıyor.
          </li>
          <li>
            ✔ <strong>Uluslararası iş birliği zorunlu.</strong> Projede en az
            iki EUREKA üyesi ülkeden kuruluş yer almalı ve Türkiye&apos;de
            yerleşik en az bir sermaye şirketi projeye ortak (Yürütücü
            Kuruluş) olmalı.
          </li>
          <li>
            ✔ <strong>Önemli:</strong> 2026 dönemi için uluslararası başvuru
            26 Ekim 2026&apos;da kapandı. Ulusal başvuru hakkı, bu
            uluslararası başvuruyu önceden yapmış ve olumlu ön değerlendirme
            almış kuruluşlar için geçerli; yeni bir uluslararası ortaklık
            arayan şirketler bir sonraki yıllık çağrı dönemini takip
            etmeli.
          </li>
          <li>
            ✔ Kuruluş bazlı ön kayıt için son tarih <strong>15 Aralık
            2026</strong>, ulusal proje başvurusu için son tarih{" "}
            <strong>16 Aralık 2026, saat 23.59</strong> (PRODİS üzerinden).
          </li>
          <li>
            ✔ Ulusal çağrı bütçesi 2.500.000 Avro; Türk proje ortaklarının
            proje bütçesi <strong>500.000 Avroyu</strong> geçemiyor.
          </li>
          <li>
            ✔ Destek oranı <strong>büyük ölçekli kuruluşlarda %60, KOBİ
            ölçeğindeki kuruluşlarda %75</strong>; kamu araştırma kurumları
            ve vakıf üniversitelerinde %100.
          </li>
          <li>
            ✔ Proje süresi en fazla <strong>36 ay</strong>; geliştirilecek
            çözümün TRL 5 ve üzeri seviyeden başlayıp proje sonunda pazara
            yakın, ticarileşme potansiyeli taşıması bekleniyor.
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
            1. Çağrı Nedir, Kim Yürütüyor?
          </Link>
          <Link href="#kapsam" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Kapsam ve Hedef Teknoloji Alanları
          </Link>
          <Link href="#sartlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Kimler Başvurabilir? Şartlar
          </Link>
          <Link href="#butce" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Bütçe, Destek Oranı ve Süre
          </Link>
          <Link href="#basvuru-sureci" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Başvuru Süreci Adım Adım
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Karıştırmayın: Uluslararası Başvuru Olmadan Ulusal Başvuru Olmaz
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

      {/* 1. NEDİR */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Çağrı Nedir, Kim Yürütüyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          EUREKA Network, Avrupa merkezli, pazara yakın ve uluslararası
          ortaklıklı Ar-Ge projelerini destekleyen hükümetler arası bir
          programdır. Türkiye&apos;de EUREKA Network projelerinin ulusal
          yürütücüsü TÜBİTAK&apos;ın Teknoloji ve Yenilik Destek Programları
          Başkanlığı&apos;dır (TEYDEB). &quot;Afetlere Dayanıklılık, Müdahale
          ve İyileştirme&quot; konulu uluslararası çağrı, EUREKA Network
          şemsiyesi altında açıldı; TÜBİTAK bu çağrıya Türkiye&apos;den
          katılan kuruluşların ulusal değerlendirme, destekleme, izleme ve
          sonuçlandırma süreçlerini 1719 kodlu ulusal çağrı ile yürütüyor.
        </p>
        <p className="leading-8 text-gray-700">
          Programın amacı, çağrıya katılan en az iki EUREKA üyesi ülkeden
          (bunlardan en az birinin AB üyesi veya Ufuk Avrupa&apos;ya asosiye
          ülke olması koşuluyla) kuruluşun yer aldığı uluslararası Ar-Ge
          projeleri aracılığıyla piyasaya sürülebilecek ürün, süreç veya
          hizmetler geliştirmek. Hedef, Türkiye&apos;deki özel sektör
          kuruluşlarının uluslararası teknoloji birikimine erişimini ve
          teknoloji transferini sağlamak; edinilen bilgiyi kuruluş
          bünyesinde özgün teknolojilere dönüştürmek ve bu şirketlerin
          uluslararası pazarlarda yer almasına katkı sağlamak.
        </p>
      </section>

      {/* 2. KAPSAM */}
      <section id="kapsam" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Kapsam ve Hedef Teknoloji Alanları
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Çağrı, hem doğal afetleri (deprem, sel, kuraklık, fırtına, orman
          yangını, aşırı sıcaklıklar, çığ, volkanik faaliyetler) hem de
          insan kaynaklı afetleri (çatışmalar, endüstriyel kazalar, şehir
          yangınları, altyapı arızaları) kapsıyor. Desteklenecek projelerin
          aşağıdaki uygulama alanlarından en az biriyle ilişkili olması veya
          afet dayanıklılığına yönelik yenilik içermesi gerekiyor:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <strong>Dayanıklı yapı ve altyapı teknolojileri:</strong> sismik
            sistemler, yapısal izleme, ileri malzemeler, dayanıklı
            tasarımlar.
          </li>
          <li>
            <strong>Dijital öngörü teknolojileri:</strong> erken uyarı
            sistemleri, yapay zekâ, GIS, uzaktan algılama, afet modelleme.
          </li>
          <li>
            <strong>Arama-kurtarma teknolojileri:</strong> insansız kurtarma
            teknolojileri, robotik sistemler, algılama ve tespit
            teknolojileri.
          </li>
          <li>
            <strong>Dayanıklı iletişim ve enerji sistemleri:</strong>
            kesintisiz iletişim, taşınabilir iletişim çözümleri, alternatif
            enerji sistemleri.
          </li>
          <li>
            <strong>Sağlık ve acil durum teknolojileri:</strong> mobil
            sağlık çözümleri, su/yiyecek güvenliği, hijyen ve sanitasyon
            sistemleri.
          </li>
          <li>
            <strong>Afet sonrası atık yönetimi ve döngüsel ekonomi
            çözümleri:</strong> yıkıntı yönetimi, geri dönüşüm ve yeniden
            kullanım teknolojileri.
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Desteklenecek projelerin yeni bir ürün, süreç veya hizmet
          geliştirmeye ya da mevcut bir çözümü iyileştirmeye yönelik olması
          gerekiyor. Geliştirilecek teknolojinin Teknoloji Hazırlık Seviyesi
          (TRL) <strong>5 ve üzerinden</strong> başlaması ve proje
          tamamlandıktan sonra 24 ay içinde uygulanabilir veya ticarileşme
          potansiyeli taşıması bekleniyor.
        </p>
      </section>

      {/* 3. ŞARTLAR */}
      <section id="sartlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Kimler Başvurabilir? Şartlar
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          EUREKA araçları temelde özel sektörü teşvik etmek üzere
          kurgulandığı için, başvuru yapısı sermaye şirketlerini merkeze
          alıyor:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Projeye <strong>Türkiye&apos;de yerleşik en az bir sermaye
            şirketi</strong> ortak olarak dahil olmalı. Sermaye şirketi bu
            projede Yürütücü Kuruluş (Muhatap Kuruluş) rolünü üstleniyor.
          </li>
          <li>
            Yükseköğretim kurumları, kamu araştırma merkez ve enstitüleri,
            eğitim ve araştırma hastaneleri ile 6550 sayılı Kanun
            kapsamındaki araştırma altyapıları <strong>tek başına
            başvuramıyor</strong>; bu kuruluşların başvuruları ancak en az
            bir sermaye şirketiyle ortaklık hâlinde kabul ediliyor.
          </li>
          <li>
            Sermaye şirketi statüsündeki her kuruluşta, proje konusuyla
            ilgili en az lisans derecesine sahip asgari bir proje
            personeli bulunması zorunlu. Üniversite veya eğitim/araştırma
            hastaneleri için bu şart doktora/tıpta uzmanlık derecesine sahip
            en az bir personelle karşılanıyor.
          </li>
          <li>
            Aynı uluslararası projede Türkiye&apos;den birden fazla ortak
            varsa, ortakların birlikte <strong>tek bir ulusal proje
            başvurusu</strong> yapması gerekiyor; ayrı ayrı başvurular kabul
            edilmiyor.
          </li>
        </ul>
      </section>

      {/* 4. BÜTÇE */}
      <section id="butce" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Bütçe, Destek Oranı ve Süre
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Kriter</th>
                <th className="p-4">Detay</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Ulusal çağrı bütçesi</td>
                <td className="p-4">2.500.000 Avro</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Türk ortakların proje bütçesi üst sınırı</td>
                <td className="p-4">500.000 Avro</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Sermaye şirketi dışı kuruluşların bütçe payı</td>
                <td className="p-4">Toplam proje bütçesinin en fazla %30&apos;u</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Destek oranı (büyük ölçekli kuruluş)</td>
                <td className="p-4">%60</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Destek oranı (KOBİ ölçeğinde kuruluş)</td>
                <td className="p-4">%75</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Destek oranı (kamu idaresi, vakıf üniversitesi vb.)</td>
                <td className="p-4">%100</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold">Proje süresi üst sınırı</td>
                <td className="p-4">En fazla 36 ay</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Desteklenen gider kalemleri arasında sermaye şirketleri için
          personel, seyahat, danışmanlık, hizmet alımı, alet-teçhizat-yazılım
          alımı ile malzeme ve sarf giderleri bulunuyor. Konsorsiyum
          içindeki kuruluşların birbirinden aldığı danışmanlık ve hizmet
          alımı giderleri desteklenmiyor; ticarileşme aşamasına ait giderler
          de kapsam dışında. Ödeme, kuruluşların harcama yapmasının
          ardından gerçekleştiriliyor; sermaye şirketleri talep etmesi
          durumunda teminat karşılığında proje bütçesinin en fazla
          %30&apos;u oranında ön ödeme alabiliyor.
        </p>
      </section>

      {/* 5. BAŞVURU SÜRECİ */}
      <section id="basvuru-sureci" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Başvuru Süreci Adım Adım
        </h2>
        <div className="space-y-4">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1.</span>{" "}
            <strong>Uluslararası ortaklık kurulur.</strong> En az iki EUREKA
            üyesi ülkeden kuruluşla bir konsorsiyum oluşturulur ve ortak
            proje önerisi hazırlanır.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">2.</span>{" "}
            <strong>Uluslararası başvuru yapılır.</strong> Eureka
            sekretaryasının SmartSimple sistemi üzerinden, çağrı takvimine
            uygun olarak uluslararası proje başvurusu gönderilir (2026
            dönemi için bu başvuru 26 Ekim 2026&apos;da kapandı).
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">3.</span>{" "}
            <strong>Kuruluş bazlı ön kayıt yapılır.</strong>{" "}
            Türkiye&apos;deki kuruluşlar, çağrı kapanış tarihinden en az bir
            iş günü önce TÜBİTAK&apos;a ön kayıt evraklarını ulaştırır. Daha
            önce ön kayıt onayı almış kuruluşlar bu adımı tekrarlamaz.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">4.</span>{" "}
            <strong>Ulusal proje başvurusu PRODİS üzerinden
            gönderilir.</strong> Uluslararası başvurusu olumlu
            değerlendirilen kuruluşlar, Proje Önerisi ve Uluslararası
            Başvuru Formu&apos;nu e-imzalı olarak PRODİS&apos;e yükler.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">5.</span>{" "}
            <strong>Hakem ve kurul değerlendirmesi yapılır.</strong> Projeler
            endüstriyel Ar-Ge içeriği, proje planı/altyapı uygunluğu ve
            ekonomik/ulusal kazanıma dönüşebilirlik boyutlarında
            değerlendirilir; kurul eşik değeri 100 üzerinden 55&apos;tir.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">6.</span>{" "}
            <strong>Destekleme ve izleme süreci başlar.</strong> Kabul edilen
            projeler, altışar aylık dönemler hâlinde (1 Ocak-30 Haziran, 1
            Temmuz-31 Aralık) teknik rapor ve gider formlarıyla izlenir.
          </div>
        </div>
      </section>

      {/* 6. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Karıştırmayın: Uluslararası Başvuru Olmadan Ulusal Başvuru Olmaz
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            Bu çağrıyla ilgili en sık düşülen yanılgı, 16 Aralık 2026&apos;yı
            herkesin başvurabileceği bir &quot;son başvuru tarihi&quot; gibi
            görmek. Gerçekte süreç iki aşamalı ve sıralı:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-500">
            <li>
              <strong>Önce uluslararası başvuru, sonra ulusal
              başvuru.</strong> 2026 dönemi için uluslararası EUREKA
              başvurusu 26 Ekim 2026&apos;da kapandı. 16 Aralık 2026&apos;daki
              son tarih, yalnızca bu uluslararası başvuruyu daha önce yapmış
              ve olumlu ön değerlendirme almış kuruluşların TÜBİTAK&apos;a
              yapacağı ulusal başvuru için geçerli.
            </li>
            <li>
              <strong>Henüz uluslararası ortağı olmayan bir şirket bu
              dönem için başvuramaz.</strong> Yeni bir uluslararası
              konsorsiyum kurmak isteyen şirketlerin, EUREKA Network&apos;ün
              bir sonraki yıllık &quot;Afetlerde Dayanıklılık, Müdahale ve
              İyileştirme&quot; çağrısını (tipik olarak yaz aylarında
              açılıyor) takip etmesi gerekiyor.
            </li>
            <li>
              <strong>1719 kodu, yerli tek başına yürütülen 1501/1507 Ar-Ge
              destekleriyle aynı program değil.</strong> 1501 ve 1507,
              Türkiye&apos;de yerleşik tek bir şirketin veya birkaç yerli
              şirketin ortak yürüttüğü projeleri destekler; 1719 ise
              uluslararası ortaklığı zorunlu kılan ayrı bir EUREKA Network
              programıdır.
            </li>
          </ul>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Afet teknolojisi alanında çalışan şirketlerde en sık gözden
            kaçan nokta, uluslararası ortak arama sürecinin proje
            başvurusundan çok daha uzun sürdüğüdür. EUREKA ortaklık ağları
            genellikle aylar önceden, sektörel etkinlikler, ikili iş
            görüşmesi (brokerage) organizasyonları veya mevcut Ar-Ge
            iş birlikleri üzerinden kuruluyor; çağrı açıldıktan sonra sıfırdan
            yurt dışı ortak bulmaya çalışmak, uluslararası başvuru süresi
            içinde gerçekçi olmuyor. Bu nedenle ilgilenen şirketlerin,
            gelecek dönem çağrısı açılmadan önce TÜBİTAK&apos;ın ve EUREKA
            sekretaryasının ortaklık arama (partner search) duyurularını
            takibe almasında fayda var. Ayrıca sermaye şirketi dışındaki
            kuruluşların (üniversite, araştırma hastanesi) bütçe payının
            toplam proje bütçesinin %30&apos;unu aşamaması, konsorsiyum
            kurgusunda baştan hesaba katılması gereken bir sınırdır.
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
            ✅ Ulusal başvuru hakkınız, yalnızca olumlu değerlendirilen bir
            uluslararası başvurunuz varsa geçerli
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kuruluş bazlı ön kayıt evrakının çağrı kapanışından en az bir
            iş günü önce TÜBİTAK&apos;a ulaşması gerekiyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Proje önerisi e-imzayla gönderiliyor; e-imza geçerlilik
            süresini başvuru tarihine kadar kontrol edin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Birden fazla Türk ortak varsa tek bir ortak ulusal başvuru
            yapılmalı, ayrı başvurular kabul edilmiyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Proje bütçenizin TRL 5 üzeri bir olgunluktan başladığını ve
            24 ay içinde ticarileşme potansiyeli taşıdığını gösterin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Konsorsiyum içi danışmanlık/hizmet alımı giderlerinin
            desteklenmediğini bütçe planlamasına yansıtın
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
              href="https://tubitak.gov.tr/tr/duyuru/eureka-network-afetlerde-direnclilik-2026-cagrisi-acildi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              TÜBİTAK: Eureka Network Afetlerde Dirençlilik 2026 Çağrısı
              Açıldı (duyuru)
            </a>
          </li>
          <li>
            <a
              href="https://tubitak.gov.tr/sites/default/files/2026-06/Eureka_Network_Afetlerde_Direnclilik_Ulusal_Cagri_Metni-2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              TÜBİTAK: 1719-EUREKA Afetlerde Dayanıklılık, Müdahale ve
              İyileştirme Ulusal Çağrı Metni (resmî PDF)
            </a>
          </li>
          <li>
            <a
              href="https://tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/icerik-1719-eureka-network-projeleri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              TÜBİTAK: 1719 - EUREKA Network Projeleri Destek Programı
            </a>
          </li>
          <li>
            <a
              href="https://eurekanetwork.org/opencalls/network-projects-disaster-resilience-response-and-recovery-2026/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              EUREKA Network: Disaster Resilience, Response and Recovery
              2026 (uluslararası çağrı sayfası)
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Ar-Ge Projenizin Hangi TÜBİTAK Çağrısına Uygun Olduğunu
            Birlikte Belirleyelim
          </h3>
          <p className="leading-8 text-gray-700">
            EUREKA 1719 gibi uluslararası ortaklık gerektiren çağrılar her
            şirkete uygun olmayabilir; bazı projeler için 1501, 1507 veya
            1707 gibi tamamen yerli yürütülen programlar daha hızlı ve
            uygulanabilir bir yol olabilir. Projenizin niteliğini, uluslararası
            ortaklık ihtiyacını ve bütçenizi birlikte değerlendirip size en
            uygun çağrıyı ve başvuru takvimini netleştirelim.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Ayrıca{" "}
            <Link href="/tubitak-danismanlik" className="text-orange-600 underline">
              TÜBİTAK Danışmanlığı hizmetimizi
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
              TÜBİTAK 1719 EUREKA Afetlerde Dirençlilik çağrısına yurt dışı
              ortağım olmadan başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Programın temel şartı, çağrıya katılan en az iki EUREKA
              üyesi ülkeden (en az biri AB üyesi veya Ufuk Avrupa&apos;ya
              asosiye ülke olmak koşuluyla) kuruluşun yer aldığı uluslararası
              bir konsorsiyum kurulmasıdır. Türkiye&apos;de yerleşik tek bir
              şirketin tek başına yaptığı başvurular kabul edilmez.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              16 Aralık 2026 son tarihine kadar yeni başvuru yapabilir
              miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Ancak uluslararası EUREKA başvurunuzu 26 Ekim 2026&apos;dan
              önce yapıp olumlu ön değerlendirme almışsanız. 16 Aralık 2026,
              bu şartı sağlayan kuruluşların TÜBİTAK&apos;a yapacağı ulusal
              başvuru için son tarihtir; yeni bir uluslararası ortaklık
              kurmak isteyenler bir sonraki yıllık çağrı dönemini
              beklemelidir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Destek oranı ve proje bütçesi üst sınırı nedir?
            </h3>
            <p className="leading-8 text-gray-700">
              Destek oranı büyük ölçekli kuruluşlarda %60, KOBİ ölçeğindeki
              kuruluşlarda %75, kamu idareleri ve vakıf üniversitelerinde
              %100&apos;dür. Ulusal çağrı bütçesi 2.500.000 Avro olup, Türk
              proje ortaklarının proje bütçesi 500.000 Avroyu geçemez.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Üniversite veya araştırma merkezi tek başına başvurabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Yükseköğretim kurumları, kamu araştırma merkez ve
              enstitüleri, eğitim ve araştırma hastaneleri ile 6550 sayılı
              Kanun kapsamındaki araştırma altyapıları çağrıya tek başına
              başvuramaz; başvurularının kabul edilmesi için Türkiye&apos;de
              yerleşik en az bir sermaye şirketiyle ortaklık kurmaları
              gerekir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Bu destek hibe midir, geri ödemesi var mıdır?
            </h3>
            <p className="leading-8 text-gray-700">
              TEYDEB&apos;in diğer sanayi Ar-Ge destek programları gibi bu da
              geri ödeme yükümlülüğü bulunmayan bir destektir. Ödeme,
              kuruluşların harcama yapmasının ardından gerçekleştirilir;
              talep edilmesi durumunda teminat karşılığında proje
              bütçesinin en fazla %30&apos;u oranında ön ödeme alınabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Projenin desteklenmesi için hangi teknoloji olgunluk
              seviyesinde olunmalı?
            </h3>
            <p className="leading-8 text-gray-700">
              Geliştirilecek teknolojinin Teknoloji Hazırlık Seviyesi (TRL)
              5 ve üzerinden başlaması, proje planının üretim altyapısı
              kurmaya değil somut bir Ar-Ge probleminin çözümüne odaklanması
              ve proje tamamlandıktan sonra 24 ay içinde uygulanabilir veya
              ticarileşme potansiyeli taşıması bekleniyor.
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
          TÜBİTAK 1719 EUREKA Afetlerde Dayanıklılık, Müdahale ve İyileştirme
          çağrısı, deprem ve afet teknolojisi geliştiren şirketler için
          önemli bir uluslararası Ar-Ge finansman kanalı sunuyor; ancak bu
          kanaldan yararlanmanın ön koşulu, çağrı açılmadan önce kurulmuş
          güçlü bir uluslararası ortaklıktır. 2026 dönemi için 16 Aralık
          2026 son tarihi, yalnızca uluslararası başvurusu olumlu
          değerlendirilmiş kuruluşlar için geçerli. Afet teknolojisi
          alanında uluslararasılaşmayı hedefleyen şirketlerin, bir sonraki
          yıllık çağrı dönemine yetişebilmek için ortaklık arama sürecine
          şimdiden başlaması, başvuru aşamasında zaman kaybetmemesini
          sağlar.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar ve Hizmetler
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/tubitak-danismanlik"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • TÜBİTAK DANIŞMANLIĞI</div>
            <h3 className="text-lg font-bold text-[#071A2F]">TÜBİTAK Danışmanlığı</h3>
          </Link>
          <Link
            href="/destek-uygunluk-analizi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • DESTEK UYGUNLUK ANALİZİ</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Destek Uygunluk Analizi</h3>
          </Link>
          <Link
            href="/blog/tubitak-1501-1507-ar-ge-destekleri-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TÜBİTAK • 1501-1507 • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">TÜBİTAK 1501 ve 1507 Ar-Ge Destekleri</h3>
          </Link>
          <Link
            href="/blog/tubitak-1707-siparis-arge-destek-programi-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TÜBİTAK • 1707 SİPARİŞ AR-GE • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">TÜBİTAK 1707 Sipariş Ar-Ge Destek Programı</h3>
          </Link>
          <Link
            href="/blog/tubitak-1832-sanayide-yesil-donusum-cagrisi-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TÜBİTAK • YEŞİL DÖNÜŞÜM • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">TÜBİTAK 1832 Sanayide Yeşil Dönüşüm Çağrısı</h3>
          </Link>
          <Link
            href="/blog/arge-merkezi-nedir-nasil-kurulur-sartlari-vergi-avantajlari-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">AR-GE MERKEZİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Ar-Ge Merkezi Nedir? Nasıl Kurulur?</h3>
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
                name: "TÜBİTAK 1719 EUREKA Afetlerde Dirençlilik çağrısına yurt dışı ortağım olmadan başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Programın temel şartı, çağrıya katılan en az iki EUREKA üyesi ülkeden (en az biri AB üyesi veya Ufuk Avrupa'ya asosiye ülke olmak koşuluyla) kuruluşun yer aldığı uluslararası bir konsorsiyum kurulmasıdır. Türkiye'de yerleşik tek bir şirketin tek başına yaptığı başvurular kabul edilmez.",
                },
              },
              {
                "@type": "Question",
                name: "16 Aralık 2026 son tarihine kadar yeni başvuru yapabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ancak uluslararası EUREKA başvurunuzu 26 Ekim 2026'dan önce yapıp olumlu ön değerlendirme almışsanız. 16 Aralık 2026, bu şartı sağlayan kuruluşların TÜBİTAK'a yapacağı ulusal başvuru için son tarihtir; yeni bir uluslararası ortaklık kurmak isteyenler bir sonraki yıllık çağrı dönemini beklemelidir.",
                },
              },
              {
                "@type": "Question",
                name: "Destek oranı ve proje bütçesi üst sınırı nedir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Destek oranı büyük ölçekli kuruluşlarda %60, KOBİ ölçeğindeki kuruluşlarda %75, kamu idareleri ve vakıf üniversitelerinde %100'dür. Ulusal çağrı bütçesi 2.500.000 Avro olup, Türk proje ortaklarının proje bütçesi 500.000 Avroyu geçemez.",
                },
              },
              {
                "@type": "Question",
                name: "Üniversite veya araştırma merkezi tek başına başvurabilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Yükseköğretim kurumları, kamu araştırma merkez ve enstitüleri, eğitim ve araştırma hastaneleri ile 6550 sayılı Kanun kapsamındaki araştırma altyapıları çağrıya tek başına başvuramaz; başvurularının kabul edilmesi için Türkiye'de yerleşik en az bir sermaye şirketiyle ortaklık kurmaları gerekir.",
                },
              },
              {
                "@type": "Question",
                name: "Bu destek hibe midir, geri ödemesi var mıdır?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "TEYDEB'in diğer sanayi Ar-Ge destek programları gibi bu da geri ödeme yükümlülüğü bulunmayan bir destektir. Ödeme, kuruluşların harcama yapmasının ardından gerçekleştirilir; talep edilmesi durumunda teminat karşılığında proje bütçesinin en fazla %30'u oranında ön ödeme alınabilir.",
                },
              },
              {
                "@type": "Question",
                name: "Projenin desteklenmesi için hangi teknoloji olgunluk seviyesinde olunmalı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Geliştirilecek teknolojinin Teknoloji Hazırlık Seviyesi (TRL) 5 ve üzerinden başlaması, proje planının üretim altyapısı kurmaya değil somut bir Ar-Ge probleminin çözümüne odaklanması ve proje tamamlandıktan sonra 24 ay içinde uygulanabilir veya ticarileşme potansiyeli taşıması bekleniyor.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
