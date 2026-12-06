import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Almanya'da Şahıs Şirketi mi GmbH mı? Vergi ve Sorumluluk (2026) | Koray Akdağ",
  description:
    "Almanya'da şahıs şirketi (Einzelunternehmen), GbR, UG ve GmbH karşılaştırması: 2026 vergi oranları, Gewerbesteuer, KDV muafiyeti, sorumluluk ve hangi yapının size uygun olduğu.",
  keywords: [
    "almanya şahıs şirketi kurmak",
    "almanya şirket vergi oranları",
    "almanya gmbh kurumlar vergisi",
    "Einzelunternehmen",
    "Freiberufler",
    "Gewerbesteuer",
    "Solidaritätszuschlag",
    "Kleinunternehmerregelung",
    "UG haftungsbeschränkt",
    "almanya şahıs şirketi mi gmbh mı",
  ],
  alternates: {
    canonical: "/blog/almanyada-sahis-sirketi-mi-gmbh-mi-vergi-oranlari",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Almanya'da Şahıs Şirketi mi GmbH mı? Vergi Oranları, Sorumluluk ve Hangisi Size Uygun (2026)"
      description="Einzelunternehmen, GbR, UG ve GmbH'yı vergi, sorumluluk, muhasebe yükü ve ölçek açısından karşılaştıran 2026 karar rehberi. Rakamlar resmî kaynaklarla doğrulanmıştır."
      category="YURT DIŞI ŞİRKET • ALMANYA • 2026"
      date="2026"
      readTime="12 Dakika"
      slug="almanyada-sahis-sirketi-mi-gmbh-mi-vergi-oranlari"
      ctaHeading="Almanya'da Hangi Yapı Size Uygun? Birlikte Değerlendirelim"
      ctaText="Faaliyetiniz, ikamet durumunuz, beklenen ciro ve kâr dağıtım planınıza göre Einzelunternehmen, UG veya GmbH seçimini birlikte değerlendirelim. Kuruluşu ve sonrasındaki muhasebeyi biz yürütüyoruz."
    >
      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          📌 Kısa Cevap
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Almanya&apos;da şahıs şirketi (Einzelunternehmen) kurmak hızlı ve
          ucuzdur, ancak sorumluluk sınırsızdır ve ikamet/çalışma izni
          gerektirir. GmbH ise sınırlı sorumluluk ve Türkiye&apos;den kurulabilme
          avantajı sunar, fakat sermaye ve muhasebe yükü daha fazladır.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>✔ Şahıs işletmesi: gelir vergisi (2026&apos;da %14 ile %45 arası kademeli) ve KDV; kurumlar vergisi yok.</li>
          <li>✔ GmbH/UG: kurumlar vergisi %15 + Soli %5,5 + Gewerbesteuer (belediyeye göre). Toplam kurum yükü kabaca %23-33.</li>
          <li>✔ Kâr dağıtılınca GmbH&apos;da ikinci bir vergi katmanı (Abgeltungsteuer %25 + Soli) devreye girer.</li>
          <li>✔ Küçük işletme muafiyeti 2025&apos;ten beri: önceki yıl 25.000 EUR, cari yıl 100.000 EUR (net).</li>
          <li>✔ Türkiye&apos;de yaşayıp Almanya&apos;yı uzaktan yönetecekseniz pratikte GmbH veya UG öne çıkar.</li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#karsilastirma" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">1. Hukuki Formların Karşılaştırması</Link>
          <Link href="#sahis" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">2. Şahıs Şirketi: Einzelunternehmen ve Freiberufler</Link>
          <Link href="#vergiler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">3. 2026 Vergi Oranları</Link>
          <Link href="#hesap" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">4. Vergi Yükü Nasıl Karşılaştırılır?</Link>
          <Link href="#sorumluluk" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">5. Sorumluluk</Link>
          <Link href="#kdv" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">6. KDV ve Küçük İşletme Muafiyeti</Link>
          <Link href="#muhasebe" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">7. Muhasebe Yükümlülükleri</Link>
          <Link href="#hangisi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">8. Hangi Durumda Hangisi?</Link>
          <Link href="#turkiye" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">9. Türkiye Tarafı ve Sürecin Yönetimi</Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">10. Resmî Kaynaklar</Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">11. Sık Sorulan Sorular</Link>
        </div>
      </div>

      {/* GİRİŞ */}
      <section className="mt-16">
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Almanya&apos;da iş kurmayı düşünen biri için ilk soru çoğu zaman
          &quot;GmbH mı, şahıs şirketi mi?&quot; olur. Cevap tek bir
          vergi oranına bakarak verilemez. Aynı kâr, seçilen hukuki forma göre
          farklı vergilenir, aynı borç farklı kişinin cebinden ödenir ve aynı
          faaliyet için farklı kayıt ve defter yükümlülükleri doğar. Bu yazı bir
          karar yazısıdır: kuruluş adımlarını değil, formlar arasındaki farkı
          açıklar. Kuruluş sürecinin kendisi için{" "}
          <Link href="/blog/almanyada-sirket-nasil-kurulur" className="text-orange-600 underline">
            Almanya&apos;da şirket nasıl kurulur
          </Link>
          , maliyet tarafı için{" "}
          <Link href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi" className="text-orange-600 underline">
            GmbH kuruluş maliyeti ve UG alternatifi
          </Link>{" "}
          yazılarına bakabilirsiniz. Tüm oranlar 6 Aralık 2026 itibarıyla resmî
          kaynaklardan kontrol edilmiştir.
        </p>
      </section>

      {/* 1. KARŞILAŞTIRMA */}
      <section id="karsilastirma" className="mt-20 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Hukuki Formların Karşılaştırması
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Almanya&apos;da küçük ve orta ölçekli girişimlerin çoğu dört yapıdan
          birini seçer. Tablo, temel farkları tek bakışta gösterir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Özellik</th>
                <th className="p-5">Einzelunternehmen</th>
                <th className="p-5">GbR</th>
                <th className="p-5">UG (haftungsbeschränkt)</th>
                <th className="p-5">GmbH</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Tüzel kişilik</td>
                <td className="p-5">Yok (kişi = işletme)</td>
                <td className="p-5">Yok (ortaklık)</td>
                <td className="p-5">Var</td>
                <td className="p-5">Var</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Asgari sermaye</td>
                <td className="p-5">Yok</td>
                <td className="p-5">Yok</td>
                <td className="p-5">1 EUR</td>
                <td className="p-5">25.000 EUR</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Sorumluluk</td>
                <td className="p-5">Kişisel ve sınırsız</td>
                <td className="p-5">Ortaklar kişisel ve sınırsız</td>
                <td className="p-5">Şirket varlığıyla sınırlı</td>
                <td className="p-5">Şirket varlığıyla sınırlı</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Gelir/kâr vergisi</td>
                <td className="p-5">Gelir vergisi</td>
                <td className="p-5">Ortakların gelir vergisi</td>
                <td className="p-5">Kurumlar vergisi + Soli + Gewerbesteuer</td>
                <td className="p-5">Kurumlar vergisi + Soli + Gewerbesteuer</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Gewerbesteuer muafiyeti</td>
                <td className="p-5">24.500 EUR (serbest meslekte vergi yok)</td>
                <td className="p-5">24.500 EUR</td>
                <td className="p-5">Yok</td>
                <td className="p-5">Yok</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kuruluş</td>
                <td className="p-5">Gewerbeanmeldung veya Finanzamt kaydı</td>
                <td className="p-5">Sözleşme + vergi kaydı</td>
                <td className="p-5">Noter + Handelsregister</td>
                <td className="p-5">Noter + Handelsregister</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Kimin için</td>
                <td className="p-5">Tek kişilik, düşük riskli iş</td>
                <td className="p-5">İki veya daha fazla kişilik küçük ortaklık</td>
                <td className="p-5">Düşük sermayeli sınırlı sorumlu başlangıç</td>
                <td className="p-5">Ciddi ölçek, kurumsal itibar, ortaklık</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Karıştırmayın: Gewerbe mi, Freiberufler mi?
          </h3>
          <p className="leading-8 text-gray-700">
            Almanya&apos;da şahıs işletmesi iki ayrı vergi rejimine girebilir.
            <strong> Gewerbetreibender</strong> (ticari işletme) Gewerbeamt&apos;a
            kayıt yaptırır, IHK üyesi olur ve Gewerbesteuer ödeme ihtimali
            vardır. <strong>Freiberufler</strong> (mühendis, mimar, avukat,
            danışman gibi EStG md. 18&apos;de sayılan serbest meslekler) ise
            Gewerbeanmeldung yapmaz, Gewerbesteuer ödemez ve Finanzamt&apos;a
            doğrudan bildirimle başlar. Faaliyetinizin hangisine girdiğini
            baştan doğru belirlemezseniz, sonradan vergi dairesi tarafından
            yeniden sınıflandırılabilirsiniz. Bu sınıflandırma kişiye özel
            değerlendirme gerektirir.
          </p>
        </div>
      </section>

      {/* 2. ŞAHIS */}
      <section id="sahis" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Şahıs Şirketi: Einzelunternehmen ve Freiberufler
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          &quot;Almanya&apos;da şahıs şirketi kurmak&quot; arayanların kastettiği yapı,
          hukuken ayrı bir şirket değil, gerçek kişinin kendi adıyla yürüttüğü
          işletmedir. Kuruluş için sermaye gerekmez, noter zorunlu değildir.
          Ticari faaliyette belediyedeki Gewerbeamt&apos;a bildirim yapılır, bu
          bildirim Finanzamt ve IHK&apos;ya iletilir. Serbest meslekte ise
          Finanzamt&apos;a vergi kaydı için bildirim yapılır.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-4 text-2xl font-bold text-green-700">✅ Avantajları</h3>
            <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-green-600">
              <li>Sermaye ve noter şartı yok, kuruluş hızlı ve düşük maliyetli</li>
              <li>Kurumlar vergisi katmanı yok; kâr doğrudan gelir vergisine tabi</li>
              <li>Gewerbesteuer için 24.500 EUR muafiyet, serbest meslekte Gewerbesteuer hiç yok</li>
              <li>Düşük ciroda basit gelir-gider hesabı (EÜR) yeterli olabilir</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
            <h3 className="mb-4 text-2xl font-bold text-red-700">❌ Dezavantajları</h3>
            <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-600">
              <li>Kişisel ve sınırsız sorumluluk: ev, birikim ve diğer varlıklar riskte</li>
              <li>Kâr arttıkça marjinal gelir vergisi %42-45&apos;e kadar çıkar</li>
              <li>Kurumsal itibar ve büyük müşteri/banka güveni GmbH&apos;a göre daha zayıf olabilir</li>
              <li>Ortak almak veya yatırımcı girmesi zordur</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            <strong>Önemli ayrım:</strong> Einzelunternehmen&apos;i kendi adınıza
            fiilen Almanya&apos;da yürütecekseniz, ikamet ve çalışma/serbest
            faaliyet izni durumunuz ayrıca değerlendirilmelidir. Türkiye&apos;de
            yaşayıp Almanya&apos;ya uzaktan hizmet satmak isteyenler için bu
            nedenle sermaye şirketi (UG/GmbH) çoğunlukla daha pratik bir yoldur.
            Şirket kuruluşunda Almanya&apos;da ikamet şartı bulunmaz.
          </p>
        </div>
      </section>

      {/* 3. VERGİLER */}
      <section id="vergiler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. 2026 Vergi Oranları
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Almanya&apos;da vergi yükü, seçilen forma göre farklı katmanlardan
          oluşur. Aşağıdaki tablo 2026 vergilendirme dönemi için geçerli
          temel oranları özetler.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Vergi</th>
                <th className="p-5">Kimi ilgilendirir</th>
                <th className="p-5">2026 oranı / eşiği</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Einkommensteuer (Gelir Vergisi)</td>
                <td className="p-5">Einzelunternehmen, Freiberufler, GbR ortakları</td>
                <td className="p-5">12.348 EUR vergisiz tutar; %14&apos;ten başlar; 69.879 EUR üzeri kısımda %42; 277.826 EUR üzeri kısımda %45 (tek kişilik tarife)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Körperschaftsteuer (Kurumlar Vergisi)</td>
                <td className="p-5">GmbH, UG</td>
                <td className="p-5">%15 (2027&apos;ye kadar). 2028&apos;den itibaren yılda 1 puan azalarak 2032&apos;den itibaren %10</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Solidaritätszuschlag (Soli)</td>
                <td className="p-5">GmbH, UG (kurumlar vergisi üzerinden)</td>
                <td className="p-5">Vergi tutarının %5,5&apos;i (kâra etkisi yaklaşık %0,825)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Gewerbesteuer (Ticaret Vergisi)</td>
                <td className="p-5">Tüm ticari işletmeler (serbest meslek hariç)</td>
                <td className="p-5">%3,5 temel oran x belediye çarpanı (Hebesatz). Büyük şehirlerde genellikle yaklaşık %14-17, düşük çarpanlı belediyelerde %7&apos;ye kadar iner</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Umsatzsteuer (KDV)</td>
                <td className="p-5">Tüm formlar</td>
                <td className="p-5">Standart %19, indirimli %7</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Abgeltungsteuer (Temettü vergisi)</td>
                <td className="p-5">GmbH/UG ortağı, kâr dağıtımında</td>
                <td className="p-5">%25 + bunun üzerinden %5,5 Soli. İsteğe bağlı olarak Teileinkünfteverfahren (dağıtımın %60&apos;ı kişisel oranla vergilendirilir)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Gewerbesteuer çarpanları belediyeler tarafından belirlenir ve değişebilir.
          Şahıs işletmelerinde ödenen Gewerbesteuer&apos;in önemli bir kısmı,
          EStG md. 35 uyarınca ödenecek gelir vergisinden mahsup edilir
          (Gewerbesteuer ölçü tutarının 4 katına kadar, ödenen vergi ile sınırlı).
          Bu nedenle çarpanı yaklaşık %400&apos;e kadar olan belediyelerde şahıs
          işletmesi Gewerbesteuer yükünü büyük ölçüde dengeleyebilir.
        </p>
      </section>

      {/* 4. HESAP */}
      <section id="hesap" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Vergi Yükü Nasıl Karşılaştırılır?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          GmbH&apos;nın kurumlar vergisi oranı %15 olduğu için ilk bakışta
          şahıs işletmesinden ucuz görünür. Ancak karşılaştırma iki katmanlı
          yapılmalıdır: şirket kârı vergilendirilir, ortak kâr çekerse ikinci
          kez vergilendirilir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Adım (örnek, basitleştirilmiş)</th>
                <th className="p-5">GmbH</th>
                <th className="p-5">Einzelunternehmen</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Şirket/işletme düzeyinde</td>
                <td className="p-5">%15,825 (KSt + Soli) + Gewerbesteuer. Çarpan %410 varsayılırsa Gewerbesteuer ≈ %14,35, toplam ≈ %30,2</td>
                <td className="p-5">Kurumlar vergisi yok</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kâr sahibine geçince</td>
                <td className="p-5">Tamamı dağıtılırsa kalan kısım üzerinden %26,375 (Abgeltungsteuer + Soli)</td>
                <td className="p-5">Kâr zaten kişinin gelirinde; yüksek gelirde marjinal %42-45</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Toplam yaklaşık yük (kâr tamamen çekilirse)</td>
                <td className="p-5">≈ %48-49 (kilise vergisi hariç)</td>
                <td className="p-5">≈ %42-45 marjinal (Gewerbesteuer mahsubu sonrası; Soli ve kilise vergisi hariç)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-lg leading-9 text-gray-700">
          Bu tablo gösterir ki GmbH&apos;nın vergi avantajı, kârın şirkette
          bırakılıp yeniden yatırıma çevrildiği durumda ortaya çıkar. Tüm kâr
          sürekli ortağın cebine çekilecekse GmbH, vergi açısından şahıs
          işletmesinden ucuz olmayabilir. Düşük kârlarda ise Einzelunternehmen
          genellikle belirgin biçimde daha hafiftir, çünkü ilk 12.348 EUR
          vergisizdir ve Gewerbesteuer için 24.500 EUR muafiyet vardır. Rakamlar
          örnek varsayımlara dayanır, kişiye özel sonuç değildir.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">💡 Uzman Notu</h3>
          <p className="leading-8 text-gray-700">
            Form seçiminde en sık gözden kaçan nokta, vergi oranının tek başına
            değil, &quot;kâr şirkette mi kalacak, ortağa mı geçecek&quot;
            sorusuyla birlikte okunması gerektiğidir. İlk iki yıl kârı
            yeniden yatırıma çevirmeyi planlayan bir yapıyla, aylık düzenli
            gelir çekmek isteyen bir yapı aynı formu seçmemelidir. Gelir çekmek
            istenen durumlarda yönetici maaşı (Geschäftsführergehalt) ve kâr
            dağıtımı dengesi ayrıca planlanmalıdır.
          </p>
        </div>
      </section>

      {/* 5. SORUMLULUK */}
      <section id="sorumluluk" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Sorumluluk: Kişisel Varlığınız Nerede Korunur?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Einzelunternehmen ve GbR&apos;de işletmenin borcu doğrudan sizin
          borcunuzdur, kişisel varlığınızla ödenir. UG ve GmbH&apos;de ise
          şirketin borçlarından kural olarak şirket varlığı sorumludur,
          ortağın kişisel malvarlığı korunur.
        </p>
        <ul className="ml-6 list-disc space-y-4 text-lg text-gray-700">
          <li>
            <strong>Sınırlı sorumluluk mutlak değildir.</strong> Bankalar küçük
            sermayeli şirketlere kredi verirken genellikle ortaktan kişisel
            teminat (Bürgschaft) isteyebilir; bu durumda o borç için kişisel
            sorumluluk doğar.
          </li>
          <li>
            <strong>Yönetici (Geschäftsführer) sorumluluğu:</strong> Ödeme
            güçsüzlüğü hâlinde zamanında iflas başvurusu yapmama, vergi ve
            sosyal güvenlik primlerinin ödenmemesi gibi durumlarda yönetici
            kişisel olarak sorumlu tutulabilir.
          </li>
          <li>
            <strong>Sermaye şartı:</strong> UG&apos;de kârın %25&apos;i yasal
            yedek akçeye ayrılır, GmbH&apos;de 25.000 EUR sermayenin en az
            12.500 EUR&apos;su kuruluşta ödenir. Bu detaylar{" "}
            <Link href="/blog/almanya-gmbh-sermaye-sarti" className="text-orange-600 underline">
              GmbH sermaye şartı yazısında
            </Link>{" "}
            ele alınmıştır.
          </li>
        </ul>
      </section>

      {/* 6. KDV */}
      <section id="kdv" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. KDV ve Küçük İşletme Muafiyeti (Kleinunternehmerregelung)
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          KDV (Umsatzsteuer) standart oranı %19, indirimli oranı %7&apos;dir.
          Küçük işletme muafiyeti (Kleinunternehmerregelung, UStG md. 19) 1
          Ocak 2025&apos;ten itibaren yenilenmiş eşiklerle uygulanıyor: önceki
          takvim yılında net cirosu en fazla 25.000 EUR olan ve cari yılda
          100.000 EUR&apos;yu aşmayan işletmeler KDV hesaplamaz ve fatura
          üzerinde KDV göstermez. İş yılı içinde 100.000 EUR aşıldığında
          muafiyet o andan itibaren sona erer. Yeni başlayanlar için ilk yıl
          25.000 EUR sınırı esas alınır.
        </p>
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-green-700">Muafiyetin bedeli</h3>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-green-600">
            <li>Giderlerinizdeki KDV&apos;yi (Vorsteuer) indiremezsiniz</li>
            <li>Faturaya muafiyet dayanağı yazılmalıdır</li>
            <li>Muafiyetten feragat 5 takvim yılı bağlayıcıdır</li>
            <li>Kurumlara (B2B) satış yaparken KDV&apos;siz fatura bazı müşteriler için dezavantaj olabilir</li>
          </ul>
        </div>
        <p className="mt-6 text-lg leading-9 text-gray-700">
          Muafiyet, hukuki formdan bağımsız olarak şahıs işletmelerine
          ve küçük ortaklıklara tanınan bir KDV düzenlemesidir. Bu muafiyet,
          vergisiz çalışabileceğiniz anlamına gelmez; gelir vergisi
          yükümlülüğü devam eder.
        </p>
      </section>

      {/* 7. MUHASEBE */}
      <section id="muhasebe" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Muhasebe Yükümlülükleri
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Konu</th>
                <th className="p-5">Einzelunternehmen / Freiberufler</th>
                <th className="p-5">UG / GmbH</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Defter sistemi</td>
                <td className="p-5">Genellikle EÜR (gelir-gider hesabı). Gewerbetreibende için ciro 800.000 EUR veya kâr 80.000 EUR aşılırsa ve Finanzamt bildirirse bilanço zorunlu olur (AO md. 141). Serbest meslek bu hükmün dışındadır</td>
                <td className="p-5">Baştan çifte kayıt, bilanço ve kâr-zarar tablosu</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Yıllık beyan</td>
                <td className="p-5">Gelir vergisi, KDV, gerekirse Gewerbesteuer</td>
                <td className="p-5">Kurumlar vergisi, Gewerbesteuer, KDV</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Yıllık hesap/kamuya açıklama</td>
                <td className="p-5">Genellikle yok (Handelsregister&apos;e kayıtlı e.K. için ticari defter yükümlülüğü doğar)</td>
                <td className="p-5">Jahresabschluss hazırlanır ve ilgili kapsamda kamuya açıklanır</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Personel/yönetici</td>
                <td className="p-5">Sahibin maaşı yok; çekilen para giderleştirilemez</td>
                <td className="p-5">Geschäftsführer maaş bordrosu ve prim yükümlülükleri olabilir</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-lg leading-9 text-gray-700">
          Pratik sonuç: Şahıs işletmesinde muhasebe yükü hafiftir ama sorumluluk
          ağırdır. GmbH/UG&apos;de muhasebe ve uyum yükü ağırdır, buna karşılık
          sorumluluk sınırlıdır. Kuruluş sonrası kâr dağıtımı, bordro ve
          yıllık hesaplar için düzenli muhasebe disiplini gerekir. Kuruluş
          adımları ve ticaret sicili süreci için{" "}
          <Link href="/blog/almanyada-sirket-tescili-ticaret-sicili-handelsregister" className="text-orange-600 underline">
            Handelsregister tescili yazısına
          </Link>{" "}
          ve gerekli koşullar için{" "}
          <Link href="/blog/almanyada-sirket-kurmak-icin-gerekenler-ve-sartlar" className="text-orange-600 underline">
            Almanya&apos;da şirket kurmak için gerekenler
          </Link>{" "}
          yazısına bakabilirsiniz.
        </p>
      </section>

      {/* 8. HANGİSİ */}
      <section id="hangisi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Hangi Durumda Hangisi Mantıklı?
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">Einzelunternehmen / Freiberufler</h3>
            <p className="leading-8 text-gray-700">
              Almanya&apos;da yaşayan ve çalışma izni bulunan, düşük riskli
              hizmet işi yapan, ilk yıllarda cirosu sınırlı olan bireysel
              girişimciler için uygundur. Danışmanlık, yazılım, tasarım gibi
              serbest meslek niteliğindeki işlerde Gewerbesteuer olmaması ek
              avantajdır.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">GbR</h3>
            <p className="leading-8 text-gray-700">
              İki veya daha fazla kişinin sözleşmeyle kurduğu basit ortaklıktır.
              Kuruluşu kolaydır, fakat tüm ortaklar sınırsız ve birlikte
              sorumludur. Ticaret hacmi büyüdükçe veya risk arttıkça UG/GmbH
              daha güvenli kalır.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">UG (haftungsbeschränkt)</h3>
            <p className="leading-8 text-gray-700">
              Sınırlı sorumluluk istenen ama başlangıç sermayesi düşük olan
              girişimler içindir. Yasal yedek akçe nedeniyle kâr dağıtımı
              kısıtlıdır; büyüme sonrası GmbH&apos;a geçiş düşünülebilir. Ayrıntı
              için{" "}
              <Link href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi" className="text-orange-600 underline">
                UG alternatifi yazısı
              </Link>.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">GmbH</h3>
            <p className="leading-8 text-gray-700">
              Türkiye&apos;den kurulup yönetilecek, ihracat/ithalat veya AB
              pazarı hedefleyen, banka ve müşteri nezdinde kurumsal görünüm
              isteyen, ortak veya yatırımcı alacak yapılar için en dengeli
              seçenektir. Kârı şirkette bırakıp büyütmeyi planlayanlar için
              vergi açısından da avantajlı olabilir.
            </p>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            <strong>Basit karar sırası:</strong> (1) Almanya&apos;da yaşıyor ve
            çalışma izniniz var mı? (2) Sorumluluğu şirketle sınırlamak
            istiyor musunuz? (3) Kârı şirkette bırakıp büyütecek misiniz yoksa
            düzenli çekecek misiniz? (4) Ciroyu ilk yıllarda 25.000-100.000 EUR
            bandının altında mı tutacaksınız? Bu dört cevap çoğu zaman formu
            netleştirir.
          </p>
        </div>
      </section>

      {/* 9. TÜRKİYE */}
      <section id="turkiye" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Türkiye Tarafı ve Sürecin Yönetimi
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Türkiye&apos;de yerleşik gerçek veya tüzel kişilerin Almanya&apos;da
          şirket kurması veya ortak olması hâlinde, Türkiye tarafında bildirim ve
          vergilendirme yükümlülükleri doğabilir. Türkiye-Almanya Çifte
          Vergilendirmeyi Önleme Anlaşması kapsamında Almanya&apos;da ödenen
          verginin mahsubu mümkün olabilir; somut sonuç duruma göre
          değişir. Ayrıntılı çerçeve için{" "}
          <Link href="/yurt-disinda-sirket-kurulusu/almanya" className="text-orange-600 underline">
            Almanya şirket kuruluşu hizmet sayfamıza
          </Link>{" "}
          göz atabilirsiniz.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Kuruluş ve Muhasebe Sürecinizi Biz Yönetiyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Almanya&apos;da şirket kuruluşunu, form seçiminden vergi kaydına,
            banka hesabı sürecinden kuruluş sonrası muhasebe ve raporlamaya
            kadar Koray Akdağ / Sistem Global Danışmanlık olarak biz
            yürütüyoruz. Ayrı bir yerel firma aramanıza gerek kalmaz.{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              Uygunluk analizi sayfamızdan
            </Link>{" "}
            başlayabilir veya{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              iletişime geçebilirsiniz.
            </Link>
          </p>
        </div>
      </section>

      {/* DİKKAT */}
      <section className="mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">✅ Vergi oranını değil, kâr dağıtım planını birlikte hesaplayın</div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">✅ Faaliyetinizin Gewerbe mi Freiberufler mi olduğunu baştan netleştirin</div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">✅ Gewerbesteuer çarpanını şehir seçiminden önce kontrol edin</div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">✅ Kleinunternehmer eşiklerini aşmadan önce KDV planı yapın</div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">✅ Şahıs işletmesinde ikamet ve çalışma izni durumunu önceden teyit edin</div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">✅ Türkiye tarafındaki yurt dışı yatırım bildirimini unutmayın</div>
        </div>
      </section>

      {/* 10. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Resmî Kaynaklar
        </h2>
        <p className="mb-6 leading-8 text-gray-700">
          Bu yazıdaki oranlar ve eşikler aşağıdaki resmî ve otoritatif
          kaynaklarla kontrol edilmiştir (kontrol tarihi: 6 Aralık 2026). Oranlar
          değişebileceğinden karar öncesinde güncel metni kontrol edin.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700">
          <li>
            <a href="https://www.gesetze-im-internet.de/estg/__32a.html" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Einkommensteuergesetz (EStG) md. 32a: gelir vergisi tarifesi
            </a>
          </li>
          <li>
            <a href="https://www.finanzamt.nrw.de/steuerinfos/weitere-themen/steuererklaerung/einkommensteuertarif" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Finanzamt NRW: 2026 gelir vergisi tarifesi
            </a>
          </li>
          <li>
            <a href="https://www.gesetze-im-internet.de/kstg_1977/__23.html" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Körperschaftsteuergesetz (KStG) md. 23: kurumlar vergisi oranı
            </a>
          </li>
          <li>
            <a href="https://www.gesetze-im-internet.de/ao_1977/__141.html" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Abgabenordnung (AO) md. 141: defter tutma yükümlülüğü eşikleri
            </a>
          </li>
          <li>
            <a href="https://www.ihk.de/berlin/Service-und-Beratung/recht_und_steuern/Steuern_und_Finanzen/kleinunternehmerregelung/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              IHK Berlin: Kleinunternehmerregelung (UStG md. 19)
            </a>
          </li>
          <li>
            <a href="https://www.ihk.de/nordschwarzwald/recht/steuerrecht/ertragsteuer/merkblatt-gewerbesteuer-2622984" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              IHK Nordschwarzwald: Gewerbesteuer bilgi notu
            </a>
          </li>
          <li>
            <a href="https://www.bundesfinanzministerium.de/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Bundesfinanzministerium (Federal Maliye Bakanlığı)
            </a>
          </li>
          <li>
            <a href="https://www.bzst.de/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Bundeszentralamt für Steuern (BZSt)
            </a>
          </li>
          <li>
            <a href="https://ticaret.gov.tr/destekler/ihracat-destekleri/yurtdisi-birim-marka-ve-tanitim-destegi" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              T.C. Ticaret Bakanlığı: Yurt Dışı Birim, Marka ve Tanıtım Desteği
            </a>
          </li>
        </ul>
      </section>

      {/* 11. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          11. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">Almanya&apos;da şirket vergi oranı yüzde kaç?</h3>
            <p className="leading-8 text-gray-700">
              GmbH ve UG için kurumlar vergisi %15&apos;tir, bunun üzerine %5,5
              Soli ve belediyeye göre değişen Gewerbesteuer eklenir. Toplam
              kurum yükü yaklaşık %23 ile %33 arasında seyreder. Şahıs
              işletmelerinde kurumlar vergisi yoktur, kâr gelir vergisi tarifesine
              göre vergilendirilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">Almanya&apos;da şahıs şirketi kurmak için sermaye gerekir mi?</h3>
            <p className="leading-8 text-gray-700">
              Hayır, Einzelunternehmen için asgari sermaye şartı yoktur.
              Ticari faaliyette Gewerbeamt&apos;a bildirim yapılır, serbest
              meslekte Finanzamt&apos;a kayıt yeterlidir. Ancak ikamet ve çalışma
              izni durumunuz ayrıca incelenmelidir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">Freiberufler Gewerbesteuer öder mi?</h3>
            <p className="leading-8 text-gray-700">
              Hayır. EStG md. 18 kapsamındaki serbest meslek mensupları
              Gewerbesteuer&apos;e tabi değildir. Faaliyetin serbest meslek mi
              ticari faaliyet mi sayıldığına Finanzamt karar verir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">Kleinunternehmerregelung eşiği 2026&apos;da kaç euro?</h3>
            <p className="leading-8 text-gray-700">
              2025&apos;ten itibaren geçerli eşikler: önceki yıl net 25.000 EUR,
              cari yıl net 100.000 EUR. 100.000 EUR aşıldığı anda muafiyet
              sona erer. Muafiyetten yararlanan işletme fatura üzerinde KDV
              göstermez ve ödediği KDV&apos;yi indiremez.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">GmbH kâr dağıtırken ayrıca vergi öder mi?</h3>
            <p className="leading-8 text-gray-700">
              Evet. Şirket düzeyindeki vergiden sonra ortağa dağıtılan kâr,
              varsayılan olarak %25 Abgeltungsteuer ve bunun üzerinden %5,5 Soli
              ile vergilendirilir. Koşulları sağlayan ortaklar Teileinkünfteverfahren
              seçeneğini talep edebilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">Almanya&apos;da ikamet etmeden hangi yapı kurulabilir?</h3>
            <p className="leading-8 text-gray-700">
              Sermaye şirketi (GmbH veya UG) kuruluşunda Almanya&apos;da ikamet
              şartı bulunmaz ve yönetici de yurt dışında yaşayabilir. Şahıs
              işletmesinde ise faaliyeti Almanya&apos;da yürütmeniz izin
              açısından ayrıca değerlendirilir.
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
          Almanya&apos;da şahıs şirketi mi GmbH mı sorusunun tek bir doğru
          cevabı yoktur. Düşük ciro, Almanya&apos;da ikamet ve düşük risk
          Einzelunternehmen veya Freiberufler yapısını öne çıkarır. Sınırlı
          sorumluluk, Türkiye&apos;den yönetim, ihracat ve kârı şirkette
          bırakıp büyütme planı ise UG veya GmbH&apos;yı öne çıkarır. Karar
          öncesinde oranların yanında kâr dağıtım stratejisini, Gewerbesteuer
          çarpanını ve muhasebe yükünü birlikte hesaplamak gerekir. Şirketinizin
          durumuna göre değerlendirme için{" "}
          <Link href="/#contact" className="text-orange-600 underline">
            bizimle iletişime geçebilirsiniz.
          </Link>
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link href="/blog/almanyada-sirket-nasil-kurulur" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md">
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • ALMANYA • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Almanya&apos;da Şirket Nasıl Kurulur? Kuruluş Süreci ve Avantajları</h3>
          </Link>
          <Link href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md">
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • ALMANYA • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Almanya&apos;da GmbH Kuruluş Maliyeti, Sermaye Şartı ve UG Alternatifi</h3>
          </Link>
          <Link href="/yurt-disinda-sirket-kurulusu/almanya" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md">
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • ALMANYA</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Almanya Şirket Kuruluşu Hizmeti</h3>
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Almanya'da şirket vergi oranı yüzde kaç?","acceptedAnswer":{"@type":"Answer","text":"GmbH ve UG için kurumlar vergisi %15'tir, bunun üzerine %5,5 Soli ve belediyeye göre değişen Gewerbesteuer eklenir. Toplam kurum yükü yaklaşık %23 ile %33 arasında seyreder. Şahıs işletmelerinde kurumlar vergisi yoktur, kâr gelir vergisi tarifesine göre vergilendirilir."}},{"@type":"Question","name":"Almanya'da şahıs şirketi kurmak için sermaye gerekir mi?","acceptedAnswer":{"@type":"Answer","text":"Hayır, Einzelunternehmen için asgari sermaye şartı yoktur. Ticari faaliyette Gewerbeamt'a bildirim yapılır, serbest meslekte Finanzamt'a kayıt yeterlidir. Ancak ikamet ve çalışma izni durumunuz ayrıca incelenmelidir."}},{"@type":"Question","name":"Freiberufler Gewerbesteuer öder mi?","acceptedAnswer":{"@type":"Answer","text":"Hayır. EStG md. 18 kapsamındaki serbest meslek mensupları Gewerbesteuer'e tabi değildir. Faaliyetin serbest meslek mi ticari faaliyet mi sayıldığına Finanzamt karar verir."}},{"@type":"Question","name":"Kleinunternehmerregelung eşiği 2026'da kaç euro?","acceptedAnswer":{"@type":"Answer","text":"2025'ten itibaren geçerli eşikler: önceki yıl net 25.000 EUR, cari yıl net 100.000 EUR. 100.000 EUR aşıldığı anda muafiyet sona erer. Muafiyetten yararlanan işletme fatura üzerinde KDV göstermez ve ödediği KDV'yi indiremez."}},{"@type":"Question","name":"GmbH kâr dağıtırken ayrıca vergi öder mi?","acceptedAnswer":{"@type":"Answer","text":"Evet. Şirket düzeyindeki vergiden sonra ortağa dağıtılan kâr, varsayılan olarak %25 Abgeltungsteuer ve bunun üzerinden %5,5 Soli ile vergilendirilir. Koşulları sağlayan ortaklar Teileinkünfteverfahren seçeneğini talep edebilir."}},{"@type":"Question","name":"Almanya'da ikamet etmeden hangi yapı kurulabilir?","acceptedAnswer":{"@type":"Answer","text":"Sermaye şirketi (GmbH veya UG) kuruluşunda Almanya'da ikamet şartı bulunmaz ve yönetici de yurt dışında yaşayabilir. Şahıs işletmesinde ise faaliyeti Almanya'da yürütmeniz izin açısından ayrıca değerlendirilir."}}]}) }}
      />
    </BlogLayout>
  );
}
