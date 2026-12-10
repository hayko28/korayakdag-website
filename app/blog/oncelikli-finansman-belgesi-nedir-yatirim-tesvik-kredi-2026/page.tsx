import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "Öncelikli Finansman Belgesi Nedir? Teşvik Belgenizle Krediye Nasıl Öncelik Kazanırsınız | Koray Akdağ",
  description:
    "Sanayi ve Teknoloji Bakanlığı'nın 3 Eylül 2026 tarihli ve 33359 sayılı Resmî Gazete'de yayımlanan tebliğ değişikliğiyle getirdiği Öncelikli Finansman Belgesi (ÖFB), imalat sanayine yönelik teşvik belgesi sahibi şirketlerin banka kredisi başvurularında öncelik kazanmasını sağlıyor. Kimler başvurabilir, asgari 100 milyon TL yatırım tutarı şartı, Ek-5 doğrudan muafiyet ve Ek-6 puanlama sistemi, başvuru süreci ve faiz desteğiyle ilişkisi resmî tebliğe dayanan rehberde.",
  keywords: [
    "Öncelikli Finansman Belgesi nedir",
    "ÖFB başvuru şartları",
    "yatırım projelerinin stratejik öncelik ve teknik değerlendirmesine dair tebliğ",
    "TSP belgesi ÖFB farkı",
    "imalat sanayi teşvik belgesi kredi",
    "Sanayi ve Teknoloji Bakanlığı finansman programı",
    "yatırım teşvik belgesi banka kredisi",
    "Ek-6 puanlama kriterleri",
  ],
  alternates: {
    canonical: "/blog/oncelikli-finansman-belgesi-nedir-yatirim-tesvik-kredi-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Teşvik Belgeniz Varsa Krediye Öncelik Kazanabilirsiniz: Öncelikli Finansman Belgesi (ÖFB) Nedir?"
      description="Sanayi ve Teknoloji Bakanlığı, 3 Eylül 2026 tarihli ve 33359 sayılı Resmî Gazete'de yayımladığı tebliğ değişikliğiyle imalat sanayi yatırımcıları için yeni bir belge getirdi: Öncelikli Finansman Belgesi. Belge krediyi vermiyor ama bankaya başvururken projenizin Bakanlık tarafından öncelikli görüldüğünü gösteriyor. Kimler başvurabilir, asgari yatırım tutarı, puanlama sistemi ve mevcut teşvik belgenizle ilişkisi resmî kaynaklarla rehberde."
      category="YATIRIM TEŞVİKLERİ • ÖNCELİKLİ FİNANSMAN BELGESİ • 2026"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="oncelikli-finansman-belgesi-nedir-yatirim-tesvik-kredi-2026"
      coverImage="https://images.unsplash.com/photo-1735494033690-c74aa2641fb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Yatırımınızın Öncelikli Finansman Belgesine Uygunluğunu Birlikte Değerlendirelim"
      ctaText="Mevcut veya planladığınız teşvik belgenizin kapsamını, yatırım tutarınızın eşiklere uygunluğunu ve Ek-6 puanlama kriterlerindeki durumunuzu birlikte çıkarır, başvuru dosyanızı Bakanlığın elektronik portalı için hazırlarız."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        İmalat sanayinde 100 milyon TL&apos;yi aşan bir yatırım planlıyor ama
        yatırım teşvik belgenizdeki faiz veya kâr payı desteğinden
        yararlanamıyorsanız, bankadan uygun koşullu kredi bulmak projenin en
        zorlu adımı haline gelebilir. Sanayi ve Teknoloji Bakanlığı, 3 Eylül
        2026 tarihli ve 33359 sayılı Resmî Gazete&apos;de yayımladığı bir
        tebliğ değişikliğiyle bu boşluğu dolduracak yeni bir belge getirdi:
        Öncelikli Finansman Belgesi (ÖFB). Bu belge krediyi doğrudan vermiyor;
        ama elinizdeki teşvik belgesini veya proje niteliğinizi bankalar
        nezdinde Bakanlık tarafından öncelikli görülen bir yatırım olduğunun
        kanıtına dönüştürüyor. Bu yazıda ÖFB&apos;nin ne olduğunu, kimlerin
        başvurabileceğini, hangi kriterlerle değerlendirildiğini ve mevcut
        teşvik belgenizle birlikte nasıl kullanılacağını resmî tebliğ
        metnine dayanarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ <strong>Öncelikli Finansman Belgesi (ÖFB)</strong>, imalat
            sanayine yönelik yatırım teşvik belgesi sahibi şirketlerin,
            bankalardan kredi aldıkları finansman programlarında öncelikli
            sayılmasını sağlayan bir belge. Krediyi bizzat vermiyor, kredi
            başvurusunu güçlendiriyor.
          </li>
          <li>
            ✔ 3 Eylül 2026&apos;da yürürlüğe girdi; zaten var olan ve en az 1
            milyar TL yatırım eşikli Teşvik Belgesi Stratejik Öncelik (TSP)
            Belgesi&apos;nin yanına eklenen, daha düşük eşikli ikinci bir
            kanal.
          </li>
          <li>
            ✔ Başvuru şartı: Ar-Ge harcamaları dahil toplam yatırım tutarının{" "}
            <strong>en az 100 milyon TL</strong> olması ve imalat sanayine
            yönelik bir yatırım teşvik belgesine sahip olunması. TSP&apos;deki
            50 milyon TL özkaynak şartı ÖFB&apos;de aranmıyor.
          </li>
          <li>
            ✔ Proje bazlı devlet yardımı veya Türkiye Yüzyılı Kalkınma Hamlesi
            kapsamında teşvik belgesi olanlara ek değerlendirme yapılmadan ÖFB
            veriliyor; diğer başvurular Ek-6 kriterlerine göre puanlanıp{" "}
            <strong>50 ve üzeri puan</strong> alanlara belge düzenleniyor.
          </li>
          <li>
            ✔ Başvuru, Bakanlığın elektronik portalı üzerinden yapılıyor;
            belge alındıktan sonra aracı bankaya finansman başvurusu
            yapılıyor, kredi kararını banka kendi politikasıyla veriyor.
          </li>
          <li>
            ✔ ÖFB kapsamında kullanılan finansmana ilişkin, teşvik
            belgenizdeki faiz veya kâr payı desteğinden aynı anda
            yararlanılamıyor; bu nedenle başvurudan önce hangi yolun daha
            avantajlı olduğunu hesaplamak gerekiyor.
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
            1. Öncelikli Finansman Belgesi Nedir, Neden Çıkarıldı?
          </Link>
          <Link href="#tsp-farki" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. ÖFB ile TSP Belgesi Arasındaki Fark
          </Link>
          <Link href="#sartlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Kimler Başvurabilir, Asgari Yatırım Tutarı Ne Kadar?
          </Link>
          <Link href="#degerlendirme" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Değerlendirme Yolları: Doğrudan Muafiyet ve Puanlama
          </Link>
          <Link href="#basvuru-sureci" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Başvuru Süreci: Adım Adım
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. NEDİR */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Öncelikli Finansman Belgesi Nedir, Neden Çıkarıldı?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sanayi ve Teknoloji Bakanlığı, 26 Kasım 2023 tarihli ve 32381 sayılı
          Resmî Gazete&apos;de yayımladığı Yatırım Projelerinin Stratejik
          Öncelik ve Teknik Değerlendirmesine Dair Tebliğ ile, çok büyük
          ölçekli (en az 1 milyar TL) yatırımların bankalardan finansman
          bulmasını kolaylaştıran Teşvik Belgesi Stratejik Öncelik (TSP)
          Belgesi&apos;ni düzenlemişti. Ancak bu eşiğin altında kalan, yine de
          onlarca milyon dolarlık imalat yatırımı yapan orta-büyük ölçekli
          şirketler, projelerinin önceliğini bankaya gösterecek resmî bir
          belgeden mahrumdu.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          3 Eylül 2026 tarihli ve 33359 sayılı Resmî Gazete&apos;de yayımlanan
          Yatırım Projelerinin Stratejik Öncelik ve Teknik Değerlendirmesine
          Dair Tebliğde Değişiklik Yapılması Hakkında Tebliğ, bu boşluğu
          Öncelikli Finansman Belgesi ile kapatıyor. Değişiklik, asıl
          tebliğin 3. maddesine eklenen tanıma göre ÖFB, &quot;Bakanlığın
          belirlediği öncelik kriterlerine göre finansman programlarına
          başvuran projeler için kredi tahsisatının yapılmasının uygun
          olduğunu gösteren belge&quot; olarak tanımlanıyor. Değişiklik,
          yayımlandığı tarihte, yani 3 Eylül 2026&apos;da yürürlüğe girdi.
        </p>
      </section>

      {/* 2. TSP FARKI */}
      <section id="tsp-farki" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. ÖFB ile TSP Belgesi Arasındaki Fark
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          ÖFB, TSP Belgesi&apos;nin yerini almıyor; onun yanında, farklı bir
          yatırımcı grubuna hitap eden ikinci bir kanal olarak çalışıyor.
          1 milyar TL&apos;lik TSP eşiği kaldırılmadı, sadece daha küçük
          ölçekli imalat yatırımları için ayrı ve daha hafif şartlı bir yol
          açıldı.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Ölçüt</th>
                <th className="p-5">TSP Belgesi</th>
                <th className="p-5">Öncelikli Finansman Belgesi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Başvuru ehliyeti</td>
                <td className="p-5">
                  Türkiye Yüzyılı Kalkınma Hamlesi veya Proje Bazlı Devlet
                  Yardımı kapsamındaki yatırımcılar ile Stratejik Öncelikli
                  Ürün, Teknoloji Alanları veya Kritik Hammadde Listesi ile
                  ilgili yatırım yapanlar
                </td>
                <td className="p-5">
                  İmalat sanayine yönelik teşvik belgesi sahibi yatırımcılar
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Asgari yatırım tutarı (Ar-Ge dahil)</td>
                <td className="p-5">1 milyar TL</td>
                <td className="p-5">100 milyon TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Özkaynak / ödenmiş sermaye şartı</td>
                <td className="p-5">En az 50 milyon TL</td>
                <td className="p-5">Aranmıyor</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Değerlendirme yöntemi</td>
                <td className="p-5">Teknik Komite puanlaması</td>
                <td className="p-5">Ek-5 ile doğrudan muafiyet, diğer durumlarda Ek-6 puanlaması</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Geçme eşiği</td>
                <td className="p-5">Teknik Komite kararına bağlı</td>
                <td className="p-5">50 puan ve üzeri</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. ŞARTLAR */}
      <section id="sartlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Kimler Başvurabilir, Asgari Yatırım Tutarı Ne Kadar?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Tebliğ değişikliğine göre Öncelikli Finansman Belgesi&apos;ne,{" "}
          <strong>imalat sanayine yönelik yatırım teşvik belgesi sahibi
          yatırımcılar</strong> başvurabiliyor. TSP başvurusundaki stratejik
          ürün, teknoloji alanı veya kritik hammadde bağlantısı ÖFB için
          aranmıyor; bu da ÖFB&apos;yi, stratejik liste kapsamına girmeyen
          ama yine de ciddi bir imalat yatırımı yapan şirketler için daha
          erişilebilir kılıyor.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Başvuru tarihinde Ar-Ge harcamaları dahil toplam yatırım tutarı{" "}
            <strong>en az 100 milyon TL</strong> olmalı.
          </li>
          <li>
            Teknik Komite uygun görürse, nihai ürün veya ara girdilere yönelik
            stratejik stok yatırımları proje büyüklüğü hesabına dahil
            edilebiliyor.
          </li>
          <li>
            Aynı anda birden fazla finansman programı için başvuru
            yapılamıyor; teknik değerlendirmesi süren bir başvurunuz varsa
            ikinci bir programa eş zamanlı başvuramıyorsunuz.
          </li>
          <li>
            Tebliğ, yatırım teşvik mevzuatından yararlanamayan bazı
            yatırımcılara ve davet mektubu veya destek kararı almış ancak
            teşvik belgesi henüz düzenlenmemiş projelere, belirli şartlarla
            ön başvuru imkânı da tanıyor. Bu istisnaların ÖFB başvurularına
            ne ölçüde uygulanacağına dair Bakanlık açıklamalarının takip
            edilmesi, başvuru öncesinde önemli.
          </li>
        </ul>
      </section>

      {/* 4. DEĞERLENDİRME */}
      <section id="degerlendirme" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Değerlendirme Yolları: Doğrudan Muafiyet ve Puanlama
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Tebliğ, ÖFB başvurularını iki ayrı yoldan değerlendiriyor.
        </p>
        <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
          Ek-5 Yolu: Doğrudan Belge
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Aşağıdaki kapsamlarda düzenlenmiş geçerli bir teşvik belgesi olan
          yatırımlara, ek bir değerlendirme yapılmadan ÖFB veriliyor:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>2016/9495 sayılı Karar kapsamındaki proje bazlı devlet yardımı</li>
          <li>
            Türkiye Yüzyılı Kalkınma Hamlesi&apos;nin Teknoloji Hamlesi, Yerel
            Kalkınma Hamlesi ve Stratejik Hamle programları (9903 sayılı
            Karar)
          </li>
          <li>
            Yürürlükten kaldırılan 2012/3305 sayılı Karar kapsamında
            düzenlenmiş ve hâlâ geçerli olan stratejik yatırım teşvik
            belgeleri
          </li>
        </ul>
        <h3 className="mt-10 mb-4 text-2xl font-bold text-[#071A2F]">
          Ek-6 Yolu: Puanlama
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Ek-5 kapsamına girmeyen başvurular, tebliğin Ek-6&apos;sındaki
          kriterlere göre puanlanıyor ve 50 veya üzeri puan alanlara belge
          düzenleniyor. Sektör bültenlerinde paylaşılan ve henüz Bakanlık
          tarafından tüm ayrıntılarıyla açıklanmayan kriter dağılımına göre
          puanlama şu başlıklar üzerinden işliyor:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Etki Boyutu</th>
                <th className="p-5">Değerlendirme Kriteri</th>
                <th className="p-5">Puan</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold" rowSpan={2}>Proje Katma Değer Potansiyeli</td>
                <td className="p-5">İmalat Sanayi Öncelikli Yatırımlar Teşvik Belgesine sahip olmak</td>
                <td className="p-5">20</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5">Orta-yüksek veya yüksek teknoloji listesinde yer almak</td>
                <td className="p-5">10</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold" rowSpan={2}>Verimlilik ve Sektörel Etki</td>
                <td className="p-5">Sektörün kapasite kullanım oranının %75 ve üzeri olması</td>
                <td className="p-5">10</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5">Yatırım cinsinin modernizasyon veya tevsi olması</td>
                <td className="p-5">10</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold" rowSpan={3}>Ekonomiye Hızlı Katkı</td>
                <td className="p-5">Yatırımın %20&apos;sinin üzerinde tamamlanmış olması (YMM raporu ile)</td>
                <td className="p-5">10</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5">Son 3 yıl ortalama ihracat/ciro oranının %10&apos;un üzerinde olması</td>
                <td className="p-5">10</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5">OSB veya endüstri bölgesinde yer almak</td>
                <td className="p-5">10</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold" rowSpan={4}>Firma Ar-Ge Yetkinliği</td>
                <td className="p-5">Ar-Ge veya tasarım merkezine sahip olmak</td>
                <td className="p-5">20</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5">Teknoparkta şubeye sahip olmak</td>
                <td className="p-5">20</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5">Son 5 yılda tamamlanmış bir TÜBİTAK projesi</td>
                <td className="p-5">20</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5">Son 5 yılda en az bir patent tescili</td>
                <td className="p-5">20</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Not: Bu puanlama dağılımı, tebliğin Ek-6&apos;sına dayanan sektör
          bültenlerindeki değerlendirmelerden derlenmiştir. Aynı boyuttaki
          kriterlerin kümülatif mi yoksa boyut bazında azami puanla mı
          uygulanacağı ile kapasite kullanım oranı ve ihracat/ciro oranı
          hesaplamasında hangi veri ve dönemin esas alınacağı Bakanlık
          tarafından henüz ayrıntılı olarak açıklanmadı. Başvuru öncesinde
          Bakanlığın elektronik portalındaki güncel açıklamaların kontrol
          edilmesi gerekiyor.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın: ÖFB Kredi Garantisi veya Faiz Desteği Değil
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            ÖFB&apos;yi almak, krediyi otomatik olarak garanti etmiyor. Belge,
            projenizin Bakanlık nezdinde öncelikli görüldüğünü gösteren bir
            ön şart; kredi kararını aracı banka kendi kredi politikası ve
            teminat değerlendirmesiyle veriyor.
          </p>
          <p className="leading-8 text-gray-700">
            Ayrıca ÖFB, teşvik belgenizdeki faiz veya kâr payı desteğinin bir
            alternatifi değil, ondan ayrı bir araç. Tebliğ, ÖFB kapsamında
            kullanılan finansmana ilişkin faiz veya kâr payı desteği
            verilmeyeceğini açıkça belirtiyor; dolayısıyla teşvik belgenizden
            faiz desteği alıyorsanız bu desteği bırakıp ÖFB programına geçmek
            ancak programın maliyet avantajı, mevcut faiz desteğinin
            sağladığı avantajı aşarsa anlamlı oluyor.
          </p>
        </div>
      </section>

      {/* 5. BAŞVURU SÜRECİ */}
      <section id="basvuru-sureci" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Başvuru Süreci: Adım Adım
        </h2>
        <div className="grid gap-5 md:grid-cols-5">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Teşvik Belgenizi ve Yatırım Tutarınızı Doğrulayın</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">Ek-5 Kapsamına Girip Girmediğinizi Belirleyin</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">Girmiyorsanız Ek-6 Puanlama Belgelerinizi Hazırlayın</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">Bakanlığın Elektronik Portalından Başvurun</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">5</div>
            <h3 className="text-lg font-bold">Belgeyle Aracı Bankaya Finansman Başvurusu Yapın</h3>
          </div>
        </div>
        <p className="mt-10 leading-8 text-gray-700">
          Puanlama yoluna giren başvurularda dosyayı güçlendirecek belgeleri
          önceden hazırlamak önemli: Ar-Ge veya tasarım merkezi belgesi,
          teknopark şube kaydı, tamamlanmış TÜBİTAK proje belgesi, patent
          tescil belgesi, yatırımın tamamlanma oranını gösteren YMM raporu ve
          son üç yıllık ihracat/ciro verileri. Değerlendirme sonucunda belge
          alan yatırımcı, bu belgeyi TSP Belgesi alan yatırımcılarla aynı
          şekilde, Bakanlığın anlaşmalı olduğu aracı bankaya finansman
          programı başvurusunda sunuyor. Kredi kararı tamamen bankanın kendi
          değerlendirmesine bağlı; belge yalnızca başvurunun önceliğini
          gösteriyor. Bir finansman programı sona erer, durdurulur veya
          bütçe limiti dolarsa, başvuru alımı duyuruyla kapatılabiliyor ve
          bekleyen puanlanmış başvurular en yüksek puandan başlanarak
          sıralanabiliyor.
        </p>
      </section>

      {/* 6. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ ÖFB bir kredi garantisi değil; son kararı aracı banka veriyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ ÖFB kapsamındaki finansmanla, teşvik belgenizdeki faiz/kâr
            payı desteği aynı anda kullanılamıyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ 50 puan bir yeterlilik eşiği; program limiti dolarsa puana
            göre sıralama devreye giriyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Aynı anda birden fazla finansman programına başvuru
            yapılamıyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ TSP Belgesi&apos;ndeki 1 milyar TL eşik kaldırılmadı; ÖFB onun
            alternatifi değil, ikinci bir kanal
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ek-6 puanlama kriterlerinin uygulama ayrıntıları henüz
            Bakanlıkça tam açıklanmadı; güncel duyuruları takip edin
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            ÖFB başvurusunda en sık gözden kaçan nokta, belgenin finansman
            maliyeti üzerindeki gerçek etkisinin, teşvik belgenizdeki faiz
            veya kâr payı desteğiyle birlikte değil, ona kıyasla
            değerlendirilmesi gerektiğidir. Teşvik belgenizden halihazırda
            faiz desteği alıyorsanız, bu desteği bırakıp ÖFB programına
            geçmenin anlamlı olup olmadığını kredi tutarı, vadesi ve faiz
            oranı üzerinden nakit akışı bazında karşılaştırmak gerekir.
            Ayrıca Ar-Ge merkezi, teknopark şubesi, tamamlanmış TÜBİTAK
            projesi ve patent tescili gibi Firma Ar-Ge Yetkinliği boyutundaki
            kriterlerin toplam puan içindeki ağırlığı yüksek; bu dört
            kriterden birkaçını karşılayan bir imalat şirketi, Ek-6
            puanlamasında 50 puan eşiğini tek bir boyuttan aşabilir.
          </p>
        </div>
      </section>

      {/* 7. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2026/09/20260903-2.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 3 Eylül 2026 tarihli ve 33359 sayılı nüsha
              (Yatırım Projelerinin Stratejik Öncelik ve Teknik
              Değerlendirmesine Dair Tebliğde Değişiklik Yapılması Hakkında
              Tebliğ)
            </a>
          </li>
          <li>
            <a
              href="https://www.yatirimadestek.gov.tr/pdf/assets/upload/dosyalar/1-yatirim-projelerinin-stratejik-oncelik-ve-teknik-degerlendirmesine-dair-teblig.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Yatırım Projelerinin Stratejik Öncelik ve Teknik
              Değerlendirmesine Dair Tebliğ (ana metin, Yatırıma Destek ve
              Tanıtım Ajansı arşivi)
            </a>
          </li>
          <li>
            <a
              href="https://www.sanayi.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Sanayi ve Teknoloji Bakanlığı Resmî Web Sitesi
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Teşvik Belgenizin ÖFB ve Finansman Programlarına Uygunluğunu
            Birlikte Kontrol Edelim
          </h3>
          <p className="leading-8 text-gray-700">
            Mevcut yatırım teşvik belgenizin kapsamını, yatırım tutarınızın
            eşiklere uygunluğunu ve Ek-6 puanlama kriterlerindeki durumunuzu
            birlikte çıkarabiliriz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Yatırım teşvik belgesi süreciyle ilgili genel bilgi için{" "}
            <Link href="/blog/yatirim-tesvik-belgesi-nedir-faydalari-sartlari-2026" className="text-orange-600 underline">
              Yatırım Teşvik Belgesi rehberimizi
            </Link>{" "}
            de inceleyebilirsiniz.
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
              Öncelikli Finansman Belgesi bana doğrudan kredi mi sağlıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. ÖFB, Bakanlığın projenizin finansman programına
              başvurusu için kredi tahsisinin uygun olduğunu gösteren bir
              belge. Kredi kararını, teminat ve kredi politikası
              değerlendirmesiyle aracı banka veriyor; belge krediyi garanti
              etmiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              ÖFB için başvuru şartı nedir, hangi yatırımcılar başvurabilir?
            </h3>
            <p className="leading-8 text-gray-700">
              İmalat sanayine yönelik bir yatırım teşvik belgesine sahip
              olmak ve Ar-Ge harcamaları dahil toplam yatırım tutarının en az
              100 milyon TL olması gerekiyor. TSP Belgesi&apos;ndeki
              stratejik ürün, teknoloji veya kritik hammadde bağlantısı ÖFB
              için aranmıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              TSP Belgesi ile ÖFB arasındaki temel fark nedir?
            </h3>
            <p className="leading-8 text-gray-700">
              TSP Belgesi en az 1 milyar TL yatırım tutarı ve en az 50 milyon
              TL özkaynak şartı arayan, Teknik Komite tarafından puanlanan
              büyük ölçekli projeler için. ÖFB ise en az 100 milyon TL
              yatırım tutarı yeterli olan, özkaynak şartı aranmayan ve
              Ek-5/Ek-6 mekanizmasıyla değerlendirilen, daha erişilebilir bir
              kanal.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              ÖFB başvurusu nereden ve nasıl yapılır?
            </h3>
            <p className="leading-8 text-gray-700">
              Başvuru, Sanayi ve Teknoloji Bakanlığı&apos;nın oluşturduğu
              elektronik portal üzerinden yapılıyor. Belge alındıktan sonra
              yatırımcı, bu belgeyle birlikte Bakanlığın anlaşmalı olduğu
              aracı bankaya ayrıca bir finansman başvurusu yapıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              ÖFB&apos;yi aldıktan sonra teşvik belgemdeki faiz desteğinden
              de yararlanabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Tebliğ, ÖFB kapsamında kullanılan finansmana ilişkin
              faiz veya kâr payı desteği sağlanmayacağını açıkça belirtiyor.
              Mevcut faiz desteğinizle ÖFB programının maliyet avantajını
              karşılaştırıp hangisinin daha uygun olduğuna başvurudan önce
              karar vermeniz gerekiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Ek-6 puanlamasında 50 puanı alamazsam ne olur?
            </h3>
            <p className="leading-8 text-gray-700">
              50 puanın altında kalan başvurulara ÖFB düzenlenmiyor. Ek-5
              kapsamındaki bir teşvik programına (proje bazlı devlet yardımı
              veya Türkiye Yüzyılı Kalkınma Hamlesi bileşenleri) sahip
              değilseniz ve puanlamada eşiği aşamıyorsanız, finansman
              başvurunuzu ÖFB&apos;siz, doğrudan bankanın kendi kredi
              değerlendirme sürecine tabi olarak yapmanız gerekir.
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
          Öncelikli Finansman Belgesi, 1 milyar TL&apos;lik TSP eşiğinin
          altında kalan ama yine de ciddi bir imalat yatırımı yapan
          şirketler için, bankadan finansman bulma sürecinde somut bir
          avantaj yaratabilir. Ancak belgenin kendisi bir kredi garantisi
          değil, Ek-5 kapsamına girmiyorsanız Ek-6&apos;daki kriterlerle
          hesaplanan bir puanlamanın sonucu. Başvurudan önce yatırım
          tutarınızın eşiğe uygunluğunu, teşvik belgenizin kapsamını ve
          Ar-Ge yetkinliğinizi gösteren belgelerinizi netleştirmek, hem
          başvurunun sonucunu hem de mevcut faiz desteğinizle
          karşılaştırmanızı doğru yapmanızı sağlar.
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
            <div className="mb-2 text-sm font-semibold text-orange-600">PROJE BAZLI TEŞVİK • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Proje Bazlı Teşvik Sisteminde 2026 Değişiklikleri</h3>
          </Link>
          <Link
            href="/blog/arge-merkezi-nedir-nasil-kurulur-sartlari-vergi-avantajlari-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">AR-GE VE İNOVASYON • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Ar-Ge Merkezi Nedir? Nasıl Kurulur, Şartları ve Vergi Avantajları</h3>
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Öncelikli Finansman Belgesi bana doğrudan kredi mi sağlıyor?","acceptedAnswer":{"@type":"Answer","text":"Hayır. ÖFB, Bakanlığın projenizin finansman programına başvurusu için kredi tahsisinin uygun olduğunu gösteren bir belge. Kredi kararını, teminat ve kredi politikası değerlendirmesiyle aracı banka veriyor; belge krediyi garanti etmiyor."}},{"@type":"Question","name":"ÖFB için başvuru şartı nedir, hangi yatırımcılar başvurabilir?","acceptedAnswer":{"@type":"Answer","text":"İmalat sanayine yönelik bir yatırım teşvik belgesine sahip olmak ve Ar-Ge harcamaları dahil toplam yatırım tutarının en az 100 milyon TL olması gerekiyor. TSP Belgesi'ndeki stratejik ürün, teknoloji veya kritik hammadde bağlantısı ÖFB için aranmıyor."}},{"@type":"Question","name":"TSP Belgesi ile ÖFB arasındaki temel fark nedir?","acceptedAnswer":{"@type":"Answer","text":"TSP Belgesi en az 1 milyar TL yatırım tutarı ve en az 50 milyon TL özkaynak şartı arayan, Teknik Komite tarafından puanlanan büyük ölçekli projeler için. ÖFB ise en az 100 milyon TL yatırım tutarı yeterli olan, özkaynak şartı aranmayan ve Ek-5/Ek-6 mekanizmasıyla değerlendirilen, daha erişilebilir bir kanal."}},{"@type":"Question","name":"ÖFB başvurusu nereden ve nasıl yapılır?","acceptedAnswer":{"@type":"Answer","text":"Başvuru, Sanayi ve Teknoloji Bakanlığı'nın oluşturduğu elektronik portal üzerinden yapılıyor. Belge alındıktan sonra yatırımcı, bu belgeyle birlikte Bakanlığın anlaşmalı olduğu aracı bankaya ayrıca bir finansman başvurusu yapıyor."}},{"@type":"Question","name":"ÖFB'yi aldıktan sonra teşvik belgemdeki faiz desteğinden de yararlanabilir miyim?","acceptedAnswer":{"@type":"Answer","text":"Hayır. Tebliğ, ÖFB kapsamında kullanılan finansmana ilişkin faiz veya kâr payı desteği sağlanmayacağını açıkça belirtiyor. Mevcut faiz desteğinizle ÖFB programının maliyet avantajını karşılaştırıp hangisinin daha uygun olduğuna başvurudan önce karar vermeniz gerekiyor."}},{"@type":"Question","name":"Ek-6 puanlamasında 50 puanı alamazsam ne olur?","acceptedAnswer":{"@type":"Answer","text":"50 puanın altında kalan başvurulara ÖFB düzenlenmiyor. Ek-5 kapsamındaki bir teşvik programına sahip değilseniz ve puanlamada eşiği aşamıyorsanız, finansman başvurunuzu ÖFB'siz, doğrudan bankanın kendi kredi değerlendirme sürecine tabi olarak yapmanız gerekir."}}]}) }}
      />
    </BlogLayout>
  );
}
