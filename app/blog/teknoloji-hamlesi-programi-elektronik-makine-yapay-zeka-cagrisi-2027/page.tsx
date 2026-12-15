import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Teknoloji Hamlesi Programı 2027 Çağrısı | Koray Akdağ",
  description:
    "Sanayi ve Teknoloji Bakanlığı, 10 Aralık 2026'da Teknoloji Hamlesi Programı kapsamında Elektronik, Makine ve Yapay Zeka Teknolojileri Çağrısı'nı açtı. 192 teknoloji alanında 781 ürüne yönelik yatırım projeleri için kimlerin başvurabileceği, TÜBİTAK Ar-Ge desteği ile KOSGEB/Yatırım Teşvik Sistemi destek unsurları, başvuru süreci ve 12 Şubat 2027 takvimiyle güncel rehber.",
  keywords: [
    "Teknoloji Hamlesi Programı",
    "Elektronik Makine Yapay Zeka Teknolojileri Çağrısı",
    "Teknoloji Odaklı Sanayi Hamlesi 2027",
    "hamle.gov.tr başvuru",
    "TÜBİTAK 1511 destek oranı",
    "HAMLE çağrısı 2027",
    "yatırım teşvik sistemi teknoloji hamlesi",
    "KOSGEB stratejik ürün destek programı",
  ],
  alternates: {
    canonical:
      "/blog/teknoloji-hamlesi-programi-elektronik-makine-yapay-zeka-cagrisi-2027",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Teknoloji Hamlesi Programı'nda Yeni Çağrı: Elektronik, Makine ve Yapay Zekâda 781 Ürüne Yatırım Desteği Nasıl Alınır?"
      description="Sanayi ve Teknoloji Bakanlığı, 10 Aralık 2026'da Teknoloji Hamlesi Programı kapsamında Elektronik, Makine ve Yapay Zeka Teknolojileri Çağrısı'nı açtı. 192 teknoloji alanında 781 ürüne yönelik yatırım projeleri için kimlerin başvurabileceği, destek unsurları, başvuru süreci ve 12 Şubat 2027 takvimiyle güncel rehber."
      category="SANAYİ VE TEKNOLOJİ BAKANLIĞI • TEKNOLOJİ HAMLESİ PROGRAMI • 2027"
      date="Aralık 2026"
      readTime="13 Dakika"
      slug="teknoloji-hamlesi-programi-elektronik-makine-yapay-zeka-cagrisi-2027"
      programDurumu="acik"
      sonBasvuruTarihi="12 Şubat 2027"
      coverImage="https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Teknoloji Hamlesi Çağrısına Uygunluğunuzu Birlikte Değerlendirelim"
      ctaText="Ürününüzün 781 ürünlük öncelikli listede yer alıp almadığından başvuru dosyanızın hazırlanmasına kadar süreci birlikte yürütelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, 10 Aralık 2026&apos;da
        Teknoloji Hamlesi Programı kapsamında yeni bir çağrı açıldığını
        duyurdu: Elektronik, Makine ve Yapay Zeka Teknolojileri Çağrısı.
        Duyuru, elektronik üretiminden makine imalatına, yeni nesil bilgi ve
        iletişim teknolojilerinden yapay zekâya kadar geniş bir yelpazede
        192 teknoloji alanı ve 781 ürünü kapsıyor. Ama bu programın adı daha
        önce &quot;Teknoloji Odaklı Sanayi Hamlesi&quot; (HAMLE) olarak
        biliniyordu ve çoğu yatırımcı hâlâ programın 2020 öncesi yapısıyla
        tanışık. Bu yazıda yeni çağrının gerçekte ne getirdiğini, programın
        güncel ismiyle birlikte nasıl işlediğini, kimlerin başvurabileceğini
        ve destek unsurlarını resmî kaynaklara dayanarak ele alıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ 10 Aralık 2026&apos;da açılan çağrı, <strong>Elektronik ve
            Makine Teknolojileri</strong> ile <strong>Yeni Nesil Bilgi ve
            İletişim Teknolojileri</strong> (yapay zekâ dahil) kategorilerinde
            <strong> 192 teknoloji alanı ve 781 ürünü</strong> kapsıyor.
          </li>
          <li>
            ✔ Program artık resmî olarak <strong>Teknoloji Hamlesi
            Programı</strong> adını taşıyor; eski &quot;Teknoloji Odaklı
            Sanayi Hamlesi&quot; ismi 2025&apos;teki tebliğ değişikliğiyle
            terk edildi.
          </li>
          <li>
            ✔ Başvurular <strong>hamle.gov.tr</strong> üzerindeki Program
            Portalı&apos;ndan, e-imza ve E-TUYS yetkilendirmesiyle yapılıyor.
          </li>
          <li>
            ✔ Haberlere göre bu çağrı için son başvuru tarihi{" "}
            <strong>12 Şubat 2027</strong>; kesin tarih ve aşama ayrımı
            (ön/kesin başvuru) için çağrı metninin hamle.gov.tr&apos;den
            teyit edilmesi gerekiyor.
          </li>
          <li>
            ✔ Ar-Ge döneminde TÜBİTAK 1511 kapsamında hibe destek oranı
            büyük ölçekli işletmeler için azami <strong>%60</strong>,
            KOBİ&apos;ler için azami <strong>%75</strong>.
          </li>
          <li>
            ✔ Üretime geçiş aşamasında KOBİ&apos;ler KOSGEB&apos;in
            Stratejik Ürün Destek Programı&apos;ndan, büyük ölçekli ve/veya
            yüksek tutarlı yatırımlar ise Yatırım Teşvik Sistemi&apos;nin
            stratejik/proje bazlı bileşenlerinden yararlanabiliyor.
          </li>
          <li>
            ✔ Bakanlık, programın önceki çağrılarıyla 212 projeye destek
            verildiğini, bunun 24,6 milyar TL&apos;sinin Ar-Ge harcaması
            olduğunu ve toplam 190,9 milyar TL yatırımın harekete
            geçirildiğini açıkladı.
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
          <Link href="#program-nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Teknoloji Hamlesi Programı Nedir?
          </Link>
          <Link href="#kimler-basvurabilir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Kimler Başvurabilir?
          </Link>
          <Link href="#destek-unsurlari" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Destek Unsurları: Ar-Ge, Yatırım ve Üretim Dönemi
          </Link>
          <Link href="#basvuru-sureci" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Başvuru Süreci Adım Adım
          </Link>
          <Link href="#takvim" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Takvim ve Güncel Durum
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

      {/* 1. ÇAĞRI NE GETİRİYOR */}
      <section id="cagri-ne-getiriyor" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Çağrı Ne Getiriyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Bakan Kacır&apos;ın sosyal medya hesabından yaptığı duyuruya göre
          yeni çağrı, Türkiye&apos;nin kritik teknolojilerdeki üretim
          kapasitesini artırmayı ve stratejik ürünlerde dışa bağımlılığı
          azaltmayı hedefliyor. Kapsam iki ana başlıkta toplanıyor:
        </p>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <h3 className="mb-4 text-xl font-bold text-[#071A2F]">
              Elektronik ve Makine Teknolojileri
            </h3>
            <p className="leading-8 text-gray-700">
              Orta-yüksek ve yüksek teknoloji seviyeli elektronik ve makine
              imalatı sektörlerinden seçilen ürün ve bileşenleri kapsıyor.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <h3 className="mb-4 text-xl font-bold text-[#071A2F]">
              Yeni Nesil BİT ve Yapay Zekâ
            </h3>
            <p className="leading-8 text-gray-700">
              Yapay zekâ, yeni nesil bilgi ve iletişim teknolojileri ile
              ileri üretim teknolojilerini içeren ürün ve teknoloji
              alanlarını kapsıyor.
            </p>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Toplamda <strong>192 teknoloji alanı</strong> ve bu alanlardan
          seçilen <strong>781 ürün</strong> çağrının öncelikli ürün listesini
          oluşturuyor. Bakanlık, programın önceki çağrı dönemlerinde 212
          projeye destek kararı verildiğini, bu projelerin 24,6 milyar TL&apos;sinin
          Ar-Ge harcaması olduğunu ve toplamda 190,9 milyar TL&apos;lik
          yatırımın harekete geçirildiğini açıkladı. Yani bu çağrı, yeni bir
          deneme değil; yıllardır işleyen ve somut yatırım hacmi üretmiş bir
          mekanizmanın güncel dönemini oluşturuyor.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Çağrının tam ürün listesi, teknik şartname ve puanlama
            kriterleri, haber metinlerinde yer almıyor; bunlar yalnızca
            hamle.gov.tr üzerinde yayımlanan resmî çağrı metninde ve ekli
            Öncelikli Ürün Listesi&apos;nde bulunuyor. Başvuru planlaması
            yapmadan önce bu listeyi mutlaka doğrudan hamle.gov.tr&apos;den
            kontrol edin.
          </p>
        </div>
      </section>

      {/* 2. PROGRAM NEDİR */}
      <section id="program-nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Teknoloji Hamlesi Programı Nedir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Teknoloji Hamlesi Programı, Sanayi ve Teknoloji Bakanlığı&apos;nın
          yürüttüğü ve TÜBİTAK&apos;ın 1511 kodlu Ar-Ge desteğini, Yatırım
          Teşvik Sistemi&apos;nin stratejik/proje bazlı bileşenlerini ve
          KOBİ&apos;ler için KOSGEB desteğini tek bir çağrı takvimi altında
          birleştiren uçtan uca bir yatırım teşvik mimarisi. Hukuki dayanağı,
          29 Mayıs 2025 tarihli ve 9903 sayılı Yatırımlarda Devlet Yardımları
          Hakkında Karar ile 17 Ekim 2016 tarihli ve 2016/9495 sayılı
          Yatırımlara Proje Bazlı Devlet Yardımı Verilmesine İlişkin Karar
          ve bunları uygulamaya bağlayan Teknoloji Hamlesi Programı Uygulama
          Esasları Tebliği.
        </p>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın: İsim Değişikliği ve Farklı Çağrı Türleri
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            Programın adı, 9 Temmuz 2025 tarihli tebliğ değişikliğiyle
            &quot;Teknoloji Odaklı Sanayi Hamlesi Programı&quot;ndan{" "}
            <strong>&quot;Teknoloji Hamlesi Programı&quot;</strong>na
            çevrildi. İnternette hâlâ eski adla ve eski destek rakamlarıyla
            dolaşan pek çok içerik var; başvuru öncesi mutlaka güncel tebliğ
            ve çağrı metnini esas alın.
          </p>
          <p className="leading-8 text-gray-700">
            Ayrıca bu programı,{" "}
            <Link href="/blog/tubitak-1501-1507-ar-ge-destekleri-2026" className="text-red-700 underline">
              TÜBİTAK&apos;ın sürekli açık 1501/1507 Ar-Ge çağrılarıyla
            </Link>{" "}
            karıştırmayın. 1501/1507 her sektörden her türlü yenilikçi Ar-Ge
            projesine açık genel bir destek programı; Teknoloji Hamlesi ise
            yalnızca çağrı metninde belirlenen öncelikli ürün listesindeki
            belirli ürünlerin üretimine yönelik yatırım projelerini
            destekliyor ve kendi içinde TÜBİTAK, KOSGEB ve Yatırım Teşvik
            Sistemi bileşenlerini bir arada yürütüyor.
          </p>
        </div>
      </section>

      {/* 3. KİMLER BAŞVURABİLİR */}
      <section id="kimler-basvurabilir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Kimler Başvurabilir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          TÜBİTAK&apos;ın 1511 Uygulama Esasları&apos;na göre program
          kapsamında yatırımcı tanımı şöyle:
        </p>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-green-700">
              ✅ Başvurabilecekler
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Sektör ve büyüklüğüne bakılmaksızın, firma düzeyinde katma değer yaratan, Türkiye&apos;de yerleşik sermaye şirketleri</li>
              <li>✔ Hem KOBİ&apos;ler hem büyük ölçekli işletmeler (destek unsurları ölçeğe göre farklılaşıyor)</li>
              <li>✔ Çağrı planındaki öncelikli ürün listesinde yer alan bir ürünü üretmeyi hedefleyen yatırım projesi olan şirketler</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-red-700">
              ❌ Başvuramayacak Yapılar
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>❌ Kanuni ve iş merkezi yurt dışında bulunan işletmelerin Türkiye&apos;deki dar mükellefiyet statüsündeki temsilcilik ve şubeleri</li>
              <li>❌ Vakıflar, dernekler ve bunların iktisadi işletmeleri</li>
              <li>❌ Kooperatifler, birlikler, şahıs şirketleri ve adi ortaklıklar</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Başvuru sürecinde en sık gözden kaçan nokta, Program
            Portalı&apos;na erişimin tek başına yeterli olmadığıdır. Firmanın
            öncelikle Sanayi ve Teknoloji Bakanlığı&apos;na bağlı Teşvik
            Uygulama ve Yabancı Sermaye Genel Müdürlüğü nezdinde
            yetkilendirme işlemini tamamlamış olması gerekir. Hâlihazırda
            E-TUYS yetkilendirmesi bulunan, yani daha önce Yatırım Teşvik
            Belgesi süreci yürütmüş firmaların bu adımı ayrıca tekrarlamasına
            gerek yok; ancak ilk kez başvuracak firmaların bu yetkilendirme
            süresini başvuru takvimine dahil etmesi gerekir, çünkü işlem
            birkaç gün sürebilir.
          </p>
        </div>
      </section>

      {/* 4. DESTEK UNSURLARI */}
      <section id="destek-unsurlari" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Destek Unsurları: Ar-Ge, Yatırım ve Üretim Dönemi
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Program, desteği tek bir kalemde değil, projenin yaşam döngüsüne
          yayılmış üç dönemde sunuyor:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Dönem</th>
                <th className="p-5">Destek Mekanizması</th>
                <th className="p-5">Oran / Nitelik</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ar-Ge Dönemi</td>
                <td className="p-5">TÜBİTAK 1511 kapsamında hibe destek</td>
                <td className="p-5">Büyük ölçekli: azami %60, KOBİ: azami %75 (geri ödemesiz)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Yatırım/Üretim Dönemi (KOBİ)</td>
                <td className="p-5">
                  <Link href="/blog/kosgeb-stratejik-urun-destek-programi-2026" className="text-orange-600 underline">
                    KOSGEB Stratejik Ürün Destek Programı
                  </Link>
                </td>
                <td className="p-5">Bağımsız değerlendirme ve personel gideri desteği</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Yatırım/Üretim Dönemi (Büyük Ölçekli / Yüksek Tutarlı)</td>
                <td className="p-5">
                  <Link href="/blog/yatirim-tesvik-belgesi-nedir-faydalari-sartlari-2026" className="text-orange-600 underline">
                    Yatırım Teşvik Sistemi
                  </Link>{" "}
                  (Stratejik Yatırım Teşvik Belgesi) veya{" "}
                  <Link href="/blog/proje-bazli-tesvik-sistemi-2026-degisiklikleri" className="text-orange-600 underline">
                    Proje Bazlı Teşvik
                  </Link>
                </td>
                <td className="p-5">KDV istisnası, gümrük muafiyeti, vergi/SGK destekleri</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="mt-8 ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Ar-Ge döneminde desteklenen gider kalemleri arasında personel
            giderleri, proje personeline ait seyahat giderleri, alet/teçhizat/yazılım
            giderleri, malzeme ve sarf giderleri, yurt içi/yurt dışı
            danışmanlık ve hizmet alım giderleri ile destek personeli,
            elektrik, su gibi genel proje giderleri yer alıyor.
          </li>
          <li>
            Projenin yalnızca yatırıma yönelik olduğu, Ar-Ge içeriği
            taşımadığı durumlarda, projenin üretime hazır olup olmadığının
            teknik tespiti TÜBİTAK tarafından yapılıyor; bu tespit olumsuzsa
            Komite, yalnızca Bakanlık ve/veya KOSGEB desteklerinden oluşan
            bir destek paketi tanımlayabiliyor.
          </li>
          <li>
            Destek oranının kesin belirlenmesinde projenin değerlendirme
            puanı, bütçesi, firma ölçeği ve başarıyla tamamlanma durumu gibi
            kriterler dikkate alınıyor; yani yukarıdaki oranlar tavan değer,
            otomatik verilen sabit bir yüzde değil.
          </li>
        </ul>
        <div className="mt-10 rounded-2xl border-l-4 border-yellow-400 bg-yellow-50 p-6">
          <p className="leading-8 text-gray-700">
            ⚠️ <strong>Dikkat:</strong> Bu çağrıya özgü destek üst limitleri,
            asgari yatırım/proje büyüklüğü şartı ve varsa proje paydaşı
            (ürünü satın almayı taahhüt eden kurum/kuruluş) zorunluluğu,
            haber metinlerinde paylaşılmadı. Bu bilgiler yalnızca çağrı
            metninde ve Program Portalı&apos;nda yayımlanıyor; başvuru
            bütçenizi bu rakamlar olmadan planlamayın.
          </p>
        </div>
      </section>

      {/* 5. BAŞVURU SÜRECİ */}
      <section id="basvuru-sureci" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Başvuru Süreci Adım Adım
        </h2>
        <div className="grid gap-5 md:grid-cols-5">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">E-TUYS Yetkilendirmesi</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">Program Portalı&apos;ndan Ön Başvuru</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">Kesin Başvuruya Davet</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">Proje Fizibilitesi ve Bağımsız Değerlendirme Raporu</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">5</div>
            <h3 className="text-lg font-bold">Komite Değerlendirmesi ve Destek Kararı</h3>
          </div>
        </div>
        <p className="mt-10 leading-8 text-gray-700">
          Ön başvuru aşamasında firma, çağrı planındaki öncelikli ürün
          listesinden hedeflediği ürünü seçerek, proje büyüklüğü ve temel
          bilgileriyle Program Portalı üzerinden başvurusunu oluşturuyor.
          Kesin başvuruya davet edilen firmalar, Bakanlık tarafından
          yetkilendirilmiş bağımsız danışmanlık firmalarından birine
          değerlendirme raporu hazırlatıyor; bu raporun maliyeti KOBİ&apos;ler
          için KOSGEB, büyük ölçekli işletmeler için (TÜBİTAK desteği
          öngörülmüşse) TÜBİTAK tarafından karşılanabiliyor. Ardından proje,
          konusu Ar-Ge gerektiriyorsa TÜBİTAK, yatırımın büyüklüğüne göre
          KOSGEB ve/veya Teşvik Uygulama ve Yabancı Sermaye Genel
          Müdürlüğü tarafından eş zamanlı değerlendirmeye alınıyor ve nihai
          karar Komite tarafından veriliyor.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Ön başvurunuzun hazırlanmasından bağımsız değerlendirme
            sürecinin takibine, KOSGEB veya Yatırım Teşvik Sistemi
            tarafındaki başvuru dosyanızın oluşturulmasına kadar tüm süreci
            birlikte yürütebiliriz.{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              Şirketinizin bu çağrıya uygunluğunu ücretsiz ön analizle
              birlikte değerlendirelim.
            </Link>
          </p>
        </div>
      </section>

      {/* 6. TAKVİM VE GÜNCEL DURUM */}
      <section id="takvim" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Takvim ve Güncel Durum
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Aşama</th>
                <th className="p-5">Tarih</th>
                <th className="p-5">Durum (15 Aralık 2026 itibarıyla)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Çağrının duyurulması</td>
                <td className="p-5">10 Aralık 2026</td>
                <td className="p-5 text-gray-500">Tamamlandı</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Başvuru için son tarih (haberlere göre)</td>
                <td className="p-5">12 Şubat 2027</td>
                <td className="p-5 text-emerald-600 font-semibold">Başvuruya açık</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Haberlerde paylaşılan 12 Şubat 2027 tarihi, &quot;son başvuru
          tarihi&quot; olarak geçiyor; ancak programın iki aşamalı yapısı
          (ön başvuru ve kesin başvuru) düşünüldüğünde bu tarihin hangi
          aşamaya karşılık geldiğinin çağrı metninden teyit edilmesi önemli.
          Güncel çağrı planını, ön başvuru/kesin başvuru tarih ayrımını ve
          varsa ek süre uzatımlarını hamle.gov.tr üzerindeki &quot;Çağrı
          Planı&quot; sayfasından takip edebilirsiniz.
        </p>
      </section>

      {/* 7. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ürününüzün 781 ürünlük öncelikli listede yer alıp almadığını çağrı metninden teyit edin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ E-TUYS yetkilendirmeniz yoksa bu işlemi başvuru takviminize şimdiden dahil edin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Programın eski adı ve eski destek rakamlarıyla hazırlanmış içeriklere güvenmeyin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Destek oranlarının tavan değer olduğunu, nihai oranın değerlendirme puanına göre belirlendiğini unutmayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ KOBİ&apos;yseniz yatırım döneminde ayrıca KOSGEB&apos;e yönlendirme sürecinin olduğunu bilin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Son başvuru tarihini ve aşama ayrımını hamle.gov.tr&apos;den düzenli takip edin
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
              href="https://www.hamle.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Sanayi ve Teknoloji Bakanlığı - Teknoloji Hamlesi Programı (Program Portalı)
            </a>
          </li>
          <li>
            <a
              href="https://www.tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/1511"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              TÜBİTAK - 1511 Öncelikli Alanlar Ar-Ge ve Yenilik Destek Programı
            </a>
          </li>
          <li>
            <a
              href="https://www.kosgeb.gov.tr/site/tr/genel/destekdetay/6492/stratejik-urun-destek-programi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              KOSGEB - Stratejik Ürün Destek Programı
            </a>
          </li>
          <li>
            <a
              href="https://www.yatirimadestek.gov.tr/pdf/assets/upload/dosyalar/detay_teknoloji_odakli_sanayi_hamlesi_programi.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Yatırıma Destek Ofisleri - Teknoloji Hamlesi Programı Detaylı Bilgi Formu
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Çağrıya Uygunluğunuzu Birlikte Değerlendirelim
          </h3>
          <p className="leading-8 text-gray-700">
            Ürününüzün öncelikli ürün listesine girip girmediğini, E-TUYS
            yetkilendirme sürecinizi ve başvuru dosyanızın hazırlanmasını
            başvuruya başlamadan önce netleştirebiliriz.{" "}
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

      {/* 9. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Teknoloji Hamlesi Programı&apos;na kimler başvurabilir?
            </h3>
            <p className="leading-8 text-gray-700">
              Sektör ve büyüklüğüne bakılmaksızın Türkiye&apos;de yerleşik
              sermaye şirketleri başvurabiliyor. Yurt dışı merkezli
              işletmelerin Türkiye&apos;deki şube/temsilcilikleri, dernekler,
              vakıflar, kooperatifler ve şahıs şirketleri program
              kapsamında proje başvurusu yapamıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Bu çağrı ile TÜBİTAK&apos;ın 1501/1507 çağrıları arasındaki fark nedir?
            </h3>
            <p className="leading-8 text-gray-700">
              1501/1507 her sektörden yenilikçi Ar-Ge projelerine sürekli
              açık genel bir destek programı. Teknoloji Hamlesi Programı ise
              yalnızca çağrı metninde belirlenen öncelikli ürün listesindeki
              ürünlerin üretimine yönelik yatırım projelerini destekliyor ve
              TÜBİTAK, KOSGEB ve Yatırım Teşvik Sistemi&apos;ni tek bir
              süreçte birleştiriyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              KOBİ&apos;ysem bu çağrıdan nasıl yararlanırım?
            </h3>
            <p className="leading-8 text-gray-700">
              Ar-Ge döneminde TÜBİTAK 1511 kapsamında azami %75 oranında
              hibe destekten yararlanabilirsiniz. Üretime geçiş aşamasında
              ise Program Portalı üzerinden KOSGEB&apos;e yönlendirilerek
              Stratejik Ürün Destek Programı&apos;ndaki bağımsız
              değerlendirme ve personel gideri desteklerine başvurabilirsiniz.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Son başvuru tarihi gerçekten 12 Şubat 2027 mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Haberlerde paylaşılan tarih bu, ama programın ön başvuru ve
              kesin başvuru olmak üzere iki aşamalı yapısı nedeniyle bu
              tarihin hangi aşamaya ait olduğunu hamle.gov.tr üzerindeki
              resmî çağrı metninden teyit etmeniz gerekiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Hangi 781 ürünün kapsamda olduğunu nereden öğrenebilirim?
            </h3>
            <p className="leading-8 text-gray-700">
              Öncelikli Ürün Listesi, çağrı metninin eki olarak
              hamle.gov.tr&apos;de yayımlanıyor. Bu liste haber
              metinlerinde paylaşılmıyor; ürününüzün kapsamda olup
              olmadığını yalnızca bu resmî listeden kontrol edebilirsiniz.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Destek oranı her projede aynı mı uygulanıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. %60 (büyük ölçekli) ve %75 (KOBİ) oranları tavan
              değerlerdir. Projeye uygulanacak kesin oran; değerlendirme
              puanı, proje bütçesi, firma ölçeği ve projenin başarıyla
              tamamlanma durumu gibi kriterlere göre belirleniyor.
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
          Elektronik, Makine ve Yapay Zeka Teknolojileri Çağrısı, elektronik
          ve makine imalatında veya yapay zekâ/yeni nesil BİT alanında
          üretim yapmayı ya da yapmayı planlayan şirketler için gerçek bir
          fırsat penceresi açıyor. Ama bu fırsatı değerlendirmenin ilk
          adımı, ürününüzün öncelikli ürün listesindeki 781 ürün arasında
          yer alıp almadığını netleştirmek; ikinci adımı ise E-TUYS
          yetkilendirmesinden Program Portalı başvurusuna kadar süreci
          zamanında ve eksiksiz yürütmek.
        </p>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Ürününüzün kapsam uygunluğunu değerlendirmekten E-TUYS
          yetkilendirme sürecinize, Ar-Ge dönemindeki TÜBİTAK başvurunuzdan
          üretim dönemindeki KOSGEB veya Yatırım Teşvik Sistemi başvurunuza
          kadar tüm süreçte Koray Akdağ / Sistem Global Danışmanlık olarak
          yanınızdayız. Ayrı bir danışmanlık firması aramanıza gerek
          kalmadan hem başvuru sürecinizi hem de sonrasındaki yükümlülük
          takibinizi tek noktadan yürütebiliriz.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/kosgeb-stratejik-urun-destek-programi-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">KOSGEB • TEKNOLOJİ HAMLESİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB Stratejik Ürün Destek Programı</h3>
          </Link>
          <Link
            href="/blog/tubitak-1501-1507-ar-ge-destekleri-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TÜBİTAK • TEYDEB • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">TÜBİTAK 1501 ve 1507 Ar-Ge Destekleri 2026</h3>
          </Link>
          <Link
            href="/blog/yatirim-tesvik-belgesi-nedir-faydalari-sartlari-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YATIRIM TEŞVİKLERİ • DEVLET DESTEKLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Yatırım Teşvik Belgesi Nedir?</h3>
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
                name: "Teknoloji Hamlesi Programı'na kimler başvurabilir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sektör ve büyüklüğüne bakılmaksızın Türkiye'de yerleşik sermaye şirketleri başvurabiliyor. Yurt dışı merkezli işletmelerin Türkiye'deki şube/temsilcilikleri, dernekler, vakıflar, kooperatifler ve şahıs şirketleri program kapsamında proje başvurusu yapamıyor.",
                },
              },
              {
                "@type": "Question",
                name: "Bu çağrı ile TÜBİTAK'ın 1501/1507 çağrıları arasındaki fark nedir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "1501/1507 her sektörden yenilikçi Ar-Ge projelerine sürekli açık genel bir destek programı. Teknoloji Hamlesi Programı ise yalnızca çağrı metninde belirlenen öncelikli ürün listesindeki ürünlerin üretimine yönelik yatırım projelerini destekliyor ve TÜBİTAK, KOSGEB ve Yatırım Teşvik Sistemi'ni tek bir süreçte birleştiriyor.",
                },
              },
              {
                "@type": "Question",
                name: "KOBİ'ysem bu çağrıdan nasıl yararlanırım?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ar-Ge döneminde TÜBİTAK 1511 kapsamında azami yüzde 75 oranında hibe destekten yararlanabilirsiniz. Üretime geçiş aşamasında ise Program Portalı üzerinden KOSGEB'e yönlendirilerek Stratejik Ürün Destek Programı'ndaki bağımsız değerlendirme ve personel gideri desteklerine başvurabilirsiniz.",
                },
              },
              {
                "@type": "Question",
                name: "Son başvuru tarihi gerçekten 12 Şubat 2027 mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Haberlerde paylaşılan tarih bu, ama programın ön başvuru ve kesin başvuru olmak üzere iki aşamalı yapısı nedeniyle bu tarihin hangi aşamaya ait olduğunu hamle.gov.tr üzerindeki resmî çağrı metninden teyit etmeniz gerekiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Hangi 781 ürünün kapsamda olduğunu nereden öğrenebilirim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Öncelikli Ürün Listesi, çağrı metninin eki olarak hamle.gov.tr'de yayımlanıyor. Bu liste haber metinlerinde paylaşılmıyor; ürününüzün kapsamda olup olmadığını yalnızca bu resmî listeden kontrol edebilirsiniz.",
                },
              },
              {
                "@type": "Question",
                name: "Destek oranı her projede aynı mı uygulanıyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Yüzde 60 (büyük ölçekli) ve yüzde 75 (KOBİ) oranları tavan değerlerdir. Projeye uygulanacak kesin oran; değerlendirme puanı, proje bütçesi, firma ölçeği ve projenin başarıyla tamamlanma durumu gibi kriterlere göre belirleniyor.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
