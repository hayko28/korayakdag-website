import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "TOBB Nefes Kredisi 5 Milyon TL'ye Çıktı: Başvuru Şartları, Faiz Oranı ve Süreç (2026) | Koray Akdağ",
  description:
    "TOBB, Kredi Garanti Fonu ve sekiz banka iş birliğiyle yürütülen Nefes Kredisi'nde 3 Kasım 2026'dan itibaren firma başına azami kredi tutarı 5 milyon TL'ye çıkarıldı. Kimler başvurabilir, faiz oranı, vade, oda faaliyet belgesi süreci ve dikkat edilmesi gerekenlerle güncel rehber.",
  keywords: [
    "tobb nefes kredisi 2026",
    "nefes kredisi başvuru şartları",
    "nefes kredisi faiz oranı",
    "nefes kredisi içindir faaliyet belgesi",
    "kgf nefes kredisi",
    "tobb nefes kredisi hangi bankalar",
    "nefes kredisi 5 milyon tl",
  ],
  alternates: {
    canonical: "/blog/tobb-nefes-kredisi-5-milyon-tl-basvuru-sartlari-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="TOBB Nefes Kredisi 5 Milyon TL'ye Çıktı: Başvuru Şartları, Faiz Oranı ve Süreç"
      description="TOBB, Kredi Garanti Fonu ve anlaşmalı bankaların yürüttüğü Nefes Kredisi'nde 3 Kasım 2026'dan itibaren yeni bir dilim açıldı: firma başına azami kredi tutarı 5 milyon TL'ye yükseltildi. Kimler başvurabilir, faiz ve vade şartları, oda faaliyet belgesinden banka başvurusuna kadar süreç ve dikkat edilmesi gerekenlerle güncel rehber."
      category="KOBİ FİNANSMANI • TOBB NEFES KREDİSİ • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="tobb-nefes-kredisi-5-milyon-tl-basvuru-sartlari-2026"
      coverImage="https://images.unsplash.com/photo-1741275273025-56dbe819d03a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      programDurumu="acik"
      ctaHeading="Nefes Kredisi Sizin İşletmeniz İçin Doğru Finansman Aracı mı?"
      ctaText="Nefes Kredisi her zaman en uygun seçenek olmayabilir; KOSGEB kredi destekleri, Eximbank kredileri veya yatırım teşviki gibi alternatiflerle birlikte değerlendirilmesi gerekebilir. Şirketinizin finansman ihtiyacını ve hangi aracın size daha uygun olduğunu birlikte değerlendirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Türkiye Odalar ve Borsalar Birliği (TOBB), Kredi Garanti Fonu (KGF) ve
        sekiz bankanın iş birliğiyle yürütülen Nefes Kredisi&apos;nde 3 Kasım
        2026&apos;dan itibaren yeni bir finansman dilimi açıldı. Haziran
        2026&apos;dan bu yana 45 milyar TL kullandırılan programa, bu yeni
        dilimle birlikte 50 milyar TL ek kaynak aktarılıyor ve firma başına
        azami kredi tutarı 5 milyon TL&apos;ye yükseltiliyor. İşletme
        sermayesi sıkışan, oda veya borsaya üye KOBİ&apos;ler için pratik bir
        finansman kapısı olan bu kredinin kimleri kapsadığını, şartlarını ve
        başvuru sürecini bu yazıda netleştiriyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Firma başına azami kredi tutarı <strong>5 milyon TL</strong>.
            Daha önce Nefes Kredisi kullanmış işletmeler, kullandıkları
            tutarı 5 milyon TL&apos;ye tamamlayacak kadar ek kredi alabiliyor.
          </li>
          <li>
            ✔ Vade azami <strong>48 ay</strong>, bunun <strong>ilk 6 ayı
            anapara ödemesiz</strong>.
          </li>
          <li>
            ✔ Faiz oranı, 24 aya kadar vadede yıllık <strong>%36</strong>, 24
            aydan uzun vadede yıllık <strong>%34</strong>.
          </li>
          <li>
            ✔ Başvuru şartı: işletmenin <strong>TOBB&apos;a bağlı bir ticaret
            ve/veya sanayi odasına ya da borsaya üye</strong> olması.
          </li>
          <li>
            ✔ Kredi, Denizbank, QNB, Ziraat Bankası, Garanti BBVA, Halkbank,
            VakıfBank, Yapı Kredi ve Ziraat Katılım olmak üzere{" "}
            <strong>sekiz banka</strong> üzerinden kullandırılıyor.
          </li>
          <li>
            ✔ Bu bir <strong>hibe değil, geri ödemeli ve faizli bir
            işletme kredisidir</strong>; KGF kefaletiyle bankalar tarafından
            kullandırılıyor.
          </li>
          <li>
            ✔ Genel bir son başvuru tarihi ilan edilmedi; kredi, ayrılan
            kaynak tükenene kadar kullandırılacak şekilde yürütülüyor.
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
            1. Nefes Kredisi Nedir, Kimler Başvurabilir?
          </Link>
          <Link href="#sartlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Kredi Limiti, Vade ve Faiz Oranı
          </Link>
          <Link href="#basvuru-sureci" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Başvuru Süreci Adım Adım Nasıl İşliyor?
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Karıştırmayın: Hibe Değil, Geri Ödemeli Kredi
          </Link>
          <Link href="#bankalar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Hangi Bankalardan Başvurulur?
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Resmî ve Güvenilir Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. NEDİR */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Nefes Kredisi Nedir, Kimler Başvurabilir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Nefes Kredisi, TOBB&apos;un Kredi Garanti Fonu ve anlaşmalı
          bankalarla birlikte yürüttüğü, KOBİ&apos;lerin işletme sermayesi
          ihtiyacını karşılamaya yönelik bir finansman programı. Program ilk
          kez 2017&apos;de başlatıldı, o tarihten sonra ekonomik koşullara
          göre farklı dönemlerde yeniden açılan dilimlerle devam etti.
          Kasım 2026 dilimi, bu yılın Haziran ayında açılan dönemin
          genişletilmiş hali.
        </p>
        <p className="leading-8 text-gray-700">
          Başvuru için aranan temel şart tek:
        </p>
        <ul className="ml-6 mt-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            İşletme, <strong>TOBB&apos;a bağlı bir ticaret odası, sanayi
            odası, ticaret ve sanayi odası ya da ticaret borsasına üye</strong>{" "}
            olmalı. Oda/borsa üyeliği bulunmayan işletmeler (örneğin yalnızca
            esnaf odasına kayıtlı olanlar) bu programın kapsamı dışında
            kalıyor.
          </li>
          <li>
            Belirli bir sektör sınırlaması bulunmuyor; üyelik şartını
            karşılayan her ölçekteki işletme başvurabiliyor. Ancak nihai
            onay, başvurulan bankanın kendi kredi değerlendirme kriterlerine
            ve KGF&apos;nin kefalet değerlendirmesine bağlı.
          </li>
          <li>
            Daha önceki dilimlerde Nefes Kredisi kullanmış işletmeler de
            tekrar başvurabiliyor; ancak toplam kullanım tutarı yeni üst
            limit olan 5 milyon TL&apos;yi aşamıyor.
          </li>
        </ul>
      </section>

      {/* 2. ŞARTLAR */}
      <section id="sartlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Kredi Limiti, Vade ve Faiz Oranı
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kasım 2026 dilimiyle birlikte kredi şartları şu şekilde
          belirlendi:
        </p>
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
                <td className="p-4 font-semibold">Azami kredi tutarı</td>
                <td className="p-4">Firma başına 5 milyon TL (önceki kullanımlar dahil toplamda)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Vade</td>
                <td className="p-4">Azami 48 ay</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Ödemesiz dönem</td>
                <td className="p-4">İlk 6 ay anapara ödemesiz</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Faiz (24 aya kadar vade)</td>
                <td className="p-4">Yıllık %36</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Faiz (24 aydan uzun vade)</td>
                <td className="p-4">Yıllık %34</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold">Kullanım amacı</td>
                <td className="p-4">İşletme sermayesi</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Kredi, Kredi Garanti Fonu&apos;nun Özkaynak Kefalet Programı
          kapsamında bankalara kefalet sağlanarak kullandırılıyor. Bu
          sayede, yeterli teminatı bulunmayan ama cari borçluluk durumu uygun
          olan işletmeler de krediye erişebiliyor. Kefalet oranı ve komisyon
          gibi teknik detaylar işletmenin risk profiline ve başvurduğu
          bankaya göre değişebildiği için, bu rakamları kesin bir yüzde
          olarak vermek yerine başvuru sırasında bankanızdan teyit almanızı
          öneriyoruz.
        </p>
      </section>

      {/* 3. BAŞVURU SÜRECİ */}
      <section id="basvuru-sureci" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Başvuru Süreci Adım Adım Nasıl İşliyor?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Nefes Kredisi başvurusu, KOSGEB destek programlarından farklı
          olarak bir kurum portalı üzerinden değil, oda/borsa ve banka
          üzerinden ilerliyor:
        </p>
        <div className="space-y-4">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1.</span> Üyesi
            olduğunuz ticaret/sanayi odası veya borsanın güncel ve aktif
            olduğunu teyit edin.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">2.</span> Odanıza
            veya borsanıza başvurup <strong>&quot;TOBB Nefes Kredisi
            İçindir&quot;</strong> ibareli faaliyet belgesini talep edin.
            Çoğu oda bu belgeyi ücretsiz olarak, bazıları ıslak imzalı
            bazıları e-imzalı/online veriyor.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">3.</span>{" "}
            İşletmenizin güncel mali belgelerini (bilanço/gelir tablosu,
            vergi levhası, ticaret sicil kaydı, imza sirküleri gibi)
            hazırlayın.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">4.</span> Faaliyet
            belgesi ve mali belgelerinizle birlikte, programa katılan sekiz
            bankadan birine (kurumsal/ticari bankacılık biriminden) başvuru
            yapın.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">5.</span> Banka,
            başvurunuzu kendi kredi politikaları ve KGF kefalet
            değerlendirmesiyle birlikte inceler; onaylanırsa kredi hesabınıza
            kullandırılır.
          </div>
        </div>
      </section>

      {/* 4. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Karıştırmayın: Hibe Değil, Geri Ödemeli Kredi
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            &quot;TOBB desteği&quot; veya &quot;devlet kredisi&quot; ifadeleri
            geçtiğinde işletme sahiplerinin en sık düştüğü yanılgı, bunu
            KOSGEB&apos;in geri ödemesiz hibe programlarıyla aynı kategoride
            değerlendirmek. Nefes Kredisi&apos;nde durum farklı:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-500">
            <li>
              <strong>Nefes Kredisi hibe değildir.</strong> Kullandığınız
              anaparayı, belirlenen vade ve faiz oranıyla geri ödersiniz. KGF
              kefaleti, bankanın sizden isteyeceği teminatı azaltır; faiz
              yükünü ortadan kaldırmaz.
            </li>
            <li>
              <strong>Oda/borsa üyeliği, KOSGEB Veri Tabanı kaydıyla aynı şey
              değildir.</strong> Nefes Kredisi&apos;ne başvurmak için
              KOSGEB&apos;e kayıtlı olmanız gerekmez; tek şart TOBB&apos;a
              bağlı bir oda veya borsaya üye olmanızdır.
            </li>
            <li>
              <strong>Eski dönem rakamlarıyla karıştırmayın.</strong> Haziran
              2026 dilimindeki 3 milyon TL&apos;lik limit artık geçerli değil;
              3 Kasım 2026&apos;dan itibaren üst limit 5 milyon TL.
            </li>
          </ul>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Nefes Kredisi başvurularında en sık gözden kaçan nokta, kredinin
            tek başına bir finansman stratejisi olmadığıdır. Firma başına 5
            milyon TL&apos;lik üst limit, özellikle orta ölçekli işletmeler
            için işletme sermayesi açığını tek başına kapatmaya yetmeyebilir;
            bu durumda Nefes Kredisi&apos;nin KOSGEB kredi faiz destekleri,
            Eximbank kredileri veya yatırım teşviki kapsamındaki finansman
            araçlarıyla birlikte, bir bütün olarak planlanması gerekir. Ayrıca
            24 ay eşiğinin faiz oranını %36&apos;dan %34&apos;e düşürdüğü
            unutulmamalı; vade seçimi yapılırken bu eşiğin nakit akışı
            planıyla birlikte değerlendirilmesi, toplam faiz maliyetini
            doğrudan etkiler.
          </p>
        </div>
      </section>

      {/* 5. BANKALAR */}
      <section id="bankalar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Hangi Bankalardan Başvurulur?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Kasım 2026 dilimine katılan sekiz banka şöyle: Denizbank, QNB,
          Ziraat Bankası, Garanti BBVA, Halkbank, VakıfBank, Yapı Kredi ve
          Ziraat Katılım. Başvuru, bu bankaların kurumsal/ticari bankacılık
          şubelerinden yapılıyor; TOBB veya KGF&apos;nin kendi internet
          sitesi üzerinden doğrudan başvuru alınmıyor. Banka listesi ve
          katılımcı sayısı dönemden döneme değişebildiği için, başvurudan
          önce çalıştığınız bankanın programa dahil olup olmadığını teyit
          etmeniz önemli.
        </p>
      </section>

      {/* 6. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Oda/borsa üyeliğinizin aktif olduğunu başvurudan önce teyit
            edin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ &quot;Nefes Kredisi İçindir&quot; faaliyet belgesini almadan
            bankaya başvuramazsınız
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Bu bir kredi, hibe değil; 48 ay içinde anaparayı geri
            ödeyecek nakit akışınızı planlayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Daha önce Nefes Kredisi kullandıysanız toplam tutarınızın 5
            milyon TL&apos;yi aşmadığını kontrol edin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kesin son başvuru tarihi ilan edilmedi; kaynak tükenmeden
            başvurmak isterseniz süreci geciktirmeyin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kredi onayı banka ve KGF değerlendirmesine bağlı; faaliyet
            belgesi tek başına onay garantisi vermez
          </div>
        </div>
      </section>

      {/* 7. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Resmî ve Güvenilir Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.tobb.org.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              TOBB (Türkiye Odalar ve Borsalar Birliği) Resmî Web Sitesi
            </a>
          </li>
          <li>
            <a
              href="https://www.kgf.com.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Kredi Garanti Fonu (KGF) Resmî Web Sitesi
            </a>
          </li>
          <li>
            <a
              href="https://www.ntv.com.tr/ntvpara/tobb-nefes-kredisinde-basvurular-3-kasimda-basliyor-1748879"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              NTV: TOBB Nefes Kredisi&apos;nde Başvurular 3 Kasım&apos;da
              Başlıyor
            </a>
          </li>
          <li>
            <a
              href="https://www.sabah.com.tr/ekonomi/reel-sektore-50-milyarlik-yeni-nefes-kredisi-7692985"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Sabah: Reel Sektöre 50 Milyarlık Yeni Nefes Kredisi
            </a>
          </li>
        </ul>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Bu yazının hazırlanmasında TOBB ve KGF&apos;nin resmî
          duyurularına doğrudan erişim sağlanamadığı durumlarda, aralarında
          tutarlılık gösteren birden fazla güvenilir ekonomi haber kaynağı
          karşılaştırılarak kullanılmıştır. Güncel ve kesin şartlar için
          başvuru öncesinde ilgili odanız ve bankanızla teyitleşmenizi
          öneririz.
        </p>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Nefes Kredisi Sizin İşletmeniz İçin Doğru Finansman Aracı mı?
          </h3>
          <p className="leading-8 text-gray-700">
            Nefes Kredisi hızlı bir işletme sermayesi çözümü sunar ama her
            zaman tek başına yeterli veya en uygun seçenek olmayabilir.
            Şirketinizin finansman ihtiyacını, mevcut borçluluk durumunu ve
            hangi destek/kredi aracının size daha uygun olduğunu birlikte
            değerlendirelim.{" "}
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

      {/* 8. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              TOBB Nefes Kredisi hibe mi, yoksa geri ödemeli bir kredi mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Geri ödemeli bir kredidir, hibe değildir. Kullandığınız
              anaparayı, 24 ay ve altı vadelerde yıllık %36, 24 aydan uzun
              vadelerde yıllık %34 faizle, azami 48 ay içinde (ilk 6 ayı
              ödemesiz) geri ödersiniz.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Nefes Kredisine kimler başvurabilir?
            </h3>
            <p className="leading-8 text-gray-700">
              TOBB&apos;a bağlı bir ticaret odası, sanayi odası, ticaret ve
              sanayi odası veya ticaret borsasına üye olan işletmeler
              başvurabilir. Belirli bir sektör sınırlaması yok; nihai onay
              bankanın kredi değerlendirmesine ve KGF kefalet sürecine bağlı.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Daha önce Nefes Kredisi kullandım, tekrar başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet, ancak toplam kullandığınız tutar yeni üst limit olan 5
              milyon TL&apos;yi aşamaz. Önceki dilimde kullandığınız tutar,
              bu üst limitten düşülerek değerlendirilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              &quot;Nefes Kredisi İçindir&quot; faaliyet belgesini nereden
              alırım?
            </h3>
            <p className="leading-8 text-gray-700">
              Üyesi olduğunuz ticaret/sanayi odası veya borsadan talep
              edersiniz. Çoğu oda bu belgeyi ücretsiz olarak, ıslak imzalı
              veya e-imzalı/online şekilde düzenliyor. Belge, bankaya
              yapacağınız başvurunun ön koşuludur.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Hangi bankalardan Nefes Kredisi başvurusu yapabilirim?
            </h3>
            <p className="leading-8 text-gray-700">
              Kasım 2026 dilimi için Denizbank, QNB, Ziraat Bankası, Garanti
              BBVA, Halkbank, VakıfBank, Yapı Kredi ve Ziraat Katılım
              bankaları programa katılıyor. Banka listesi dönemden döneme
              değişebildiği için başvurudan önce teyit etmeniz gerekir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Nefes Kredisinin son başvuru tarihi var mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Kasım 2026 dilimi için genel bir son başvuru tarihi
              açıklanmadı. Program, ayrılan 50 milyar TL&apos;lik kaynak
              tükenene kadar başvuruların alınacağı şekilde yürütülüyor; bu
              nedenle ihtiyacınız varsa başvuruyu geciktirmemeniz önerilir.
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
          TOBB Nefes Kredisi&apos;nin Kasım 2026 dilimi, oda veya borsaya üye
          olan ve işletme sermayesi ihtiyacı bulunan KOBİ&apos;ler için
          erişimi görece kolay, KGF kefaletiyle desteklenen bir finansman
          seçeneği sunuyor. Ancak bunun geri ödemesiz bir destek değil, faizli
          ve geri ödemeli bir kredi olduğunu, 5 milyon TL&apos;lik üst
          limitin işletmenizin gerçek ihtiyacını karşılayıp karşılamadığını
          ve bu krediyi diğer finansman araçlarıyla nasıl birlikte
          kullanabileceğinizi önceden planlamak gerekiyor. Oda üyeliğinizi ve
          faaliyet belgenizi hazırlayarak sürece hızlı başlamak, kaynak
          tükenmeden başvurunuzu tamamlamanızı sağlar.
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
            href="/kosgeb-danismanlik"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • KOSGEB DANIŞMANLIĞI</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB Danışmanlığı</h3>
          </Link>
          <Link
            href="/blog/kosgeb-sel-taskin-isletme-destegi-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">KOSGEB • ACİL DURUM DESTEĞİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB Sel/Taşkın İşletme Desteği</h3>
          </Link>
          <Link
            href="/blog/kobi-tanimi-2026-siniflandirma-ve-destek-uygunlugu"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">KOBİ TANIMI • DEVLET DESTEKLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">2026 Güncel KOBİ Tanımı ve Sınıflandırma</h3>
          </Link>
          <Link
            href="/blog/kosgeb-girisimci-destek-programi-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">KOSGEB • GİRİŞİMCİ DESTEK • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB Girişimci Destek Programı 2026</h3>
          </Link>
          <Link
            href="/blog/kosgeb-kapasite-gelistirme-destek-programi-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">KOSGEB • KAPASİTE GELİŞTİRME • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB Kapasite Geliştirme Destek Programı</h3>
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
                name: "TOBB Nefes Kredisi hibe mi, yoksa geri ödemeli bir kredi mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Geri ödemeli bir kredidir, hibe değildir. Kullandığınız anaparayı, 24 ay ve altı vadelerde yıllık %36, 24 aydan uzun vadelerde yıllık %34 faizle, azami 48 ay içinde (ilk 6 ayı ödemesiz) geri ödersiniz.",
                },
              },
              {
                "@type": "Question",
                name: "Nefes Kredisine kimler başvurabilir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "TOBB'a bağlı bir ticaret odası, sanayi odası, ticaret ve sanayi odası veya ticaret borsasına üye olan işletmeler başvurabilir. Belirli bir sektör sınırlaması yok; nihai onay bankanın kredi değerlendirmesine ve KGF kefalet sürecine bağlı.",
                },
              },
              {
                "@type": "Question",
                name: "Daha önce Nefes Kredisi kullandım, tekrar başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet, ancak toplam kullandığınız tutar yeni üst limit olan 5 milyon TL'yi aşamaz. Önceki dilimde kullandığınız tutar, bu üst limitten düşülerek değerlendirilir.",
                },
              },
              {
                "@type": "Question",
                name: "'Nefes Kredisi İçindir' faaliyet belgesini nereden alırım?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Üyesi olduğunuz ticaret/sanayi odası veya borsadan talep edersiniz. Çoğu oda bu belgeyi ücretsiz olarak, ıslak imzalı veya e-imzalı/online şekilde düzenliyor. Belge, bankaya yapacağınız başvurunun ön koşuludur.",
                },
              },
              {
                "@type": "Question",
                name: "Hangi bankalardan Nefes Kredisi başvurusu yapabilirim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kasım 2026 dilimi için Denizbank, QNB, Ziraat Bankası, Garanti BBVA, Halkbank, VakıfBank, Yapı Kredi ve Ziraat Katılım bankaları programa katılıyor. Banka listesi dönemden döneme değişebildiği için başvurudan önce teyit etmeniz gerekir.",
                },
              },
              {
                "@type": "Question",
                name: "Nefes Kredisinin son başvuru tarihi var mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kasım 2026 dilimi için genel bir son başvuru tarihi açıklanmadı. Program, ayrılan 50 milyar TL'lik kaynak tükenene kadar başvuruların alınacağı şekilde yürütülüyor; bu nedenle ihtiyacınız varsa başvuruyu geciktirmemeniz önerilir.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
