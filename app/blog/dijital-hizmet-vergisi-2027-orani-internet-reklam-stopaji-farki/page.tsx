import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "Dijital Hizmet Vergisi 2027: Oran %2,5'e Düştü, Reklam Stopajı Sürüyor mu? | Koray Akdağ",
  description:
    "24 Aralık 2025 tarihli ve 10767 sayılı Cumhurbaşkanı Kararı ile dijital hizmet vergisi oranı 1 Ocak 2026'da %5'e, 1 Ocak 2027'den itibaren %2,5'e indirildi. Ancak bu indirim, Google veya Meta'ya reklam ödemesi yapan şirketlerin 476 sayılı Karar uyarınca hâlâ yapması gereken %15'lik stopaj kesintisini ortadan kaldırmıyor. Mükellef, muafiyet eşikleri (20 milyon TL / 750 milyon avro), istisnalar ve iki rejimin farkıyla resmî kaynaklara dayanan güncel rehber.",
  keywords: [
    "dijital hizmet vergisi 2027",
    "dijital hizmet vergisi oranı",
    "10767 sayılı Cumhurbaşkanı Kararı",
    "internet reklam stopajı",
    "476 sayılı karar stopaj",
    "7194 sayılı kanun dijital hizmet vergisi",
    "Google Meta reklam stopajı",
    "dijital hizmet vergisi muafiyeti",
  ],
  alternates: {
    canonical:
      "/blog/dijital-hizmet-vergisi-2027-orani-internet-reklam-stopaji-farki",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Dijital Hizmet Vergisi 2027'de Yüzde 2,5'e Düştü: Google'a Reklam Ödeyen Şirketler Hâlâ Stopaj Kesmeli mi?"
      description="24 Aralık 2025 tarihli ve 10767 sayılı Cumhurbaşkanı Kararı, 7194 sayılı Kanun'un 5. maddesindeki dijital hizmet vergisi oranını 1 Ocak 2026'dan itibaren %5'e, 1 Ocak 2027'den itibaren %2,5'e indirdi. Ama bu haber, Google veya Meta'ya reklam ödemesi yapan binlerce Türk şirketini ilgilendiren ayrı bir yükümlülüğü, internet reklam hizmeti stopajını, ortadan kaldırmıyor. Mükellef kimdir, muafiyet eşikleri nedir ve iki vergi rejimi neden karıştırılmamalı; resmî kaynaklara dayanan güncel rehber."
      category="VERGİ DANIŞMANLIĞI • DİJİTAL HİZMET VERGİSİ VE REKLAM STOPAJI • 2027"
      date="Ocak 2027"
      readTime="12 Dakika"
      slug="dijital-hizmet-vergisi-2027-orani-internet-reklam-stopaji-farki"
      coverImage="https://images.unsplash.com/photo-1793517801776-0180e20e7467?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="Dijital Reklam ve Platform Ödemelerinizdeki Vergi Yükümlülüğünüzü Birlikte Netleştirelim"
      ctaText="Google, Meta, Amazon veya benzeri bir platforma düzenli ödeme yapıyorsanız, hangi ödemenin stopaja tabi olduğunu, hangi beyannamede yer alması gerektiğini ve şirketinizin dijital hizmet vergisi eşiklerine yaklaşıp yaklaşmadığını birlikte değerlendirebiliriz."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        2 Ocak 2027 itibarıyla Türkiye&apos;de faaliyet gösteren büyük dijital
        platformların hasılatından kesilen dijital hizmet vergisi, kanunun
        öngördüğü %7,5&apos;lik oran üzerinden değil, son iki yıldır uygulanan
        kademeli indirim takviminin son basamağı olan %2,5 üzerinden
        hesaplanıyor. 24 Aralık 2025 tarihli ve 10767 sayılı Cumhurbaşkanı
        Kararı ile belirlenen bu geçiş, 2026&apos;da %5 olarak uygulanan oranın
        yeni yılla birlikte yarıya inmesini sağladı. Ancak bu haber, arama
        motorlarında veya sosyal medyada düzenli reklam veren binlerce Türk
        şirketinde haklı bir soru işareti yaratıyor: &quot;Biz de bu vergiyi mi
        ödüyoruz, yoksa Google veya Meta&apos;ya yaptığımız ödemelerden
        kestiğimiz stopaj bundan tamamen ayrı bir şey mi?&quot; Bu yazıda
        dijital hizmet vergisinin kimi nasıl etkilediğini, reklam veren
        şirketlerin hâlâ yerine getirmesi gereken stopaj yükümlülüğünü ve iki
        rejimin neden karıştırılmaması gerektiğini resmî kaynaklara dayanarak
        ele alıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ <strong>Oran resmen değişti.</strong> 10767 sayılı Cumhurbaşkanı
            Kararı, dijital hizmet vergisi oranını 1/1/2026&apos;dan itibaren
            %5, 1/1/2027&apos;den itibaren %2,5 olarak belirledi.
          </li>
          <li>
            ✔ <strong>Mükellef platformun kendisi.</strong> Vergiyi öden taraf
            dijital hizmet sağlayıcısıdır (örneğin Google, Meta); reklam veya
            hizmet satın alan Türk şirketi değil.
          </li>
          <li>
            ✔ <strong>Muafiyet eşiği çok yüksek.</strong> Türkiye&apos;deki
            hasılatı 20 milyon TL&apos;nin veya dünya genelindeki hasılatı 750
            milyon avronun altında kalan sağlayıcılar muaf. Pratikte hiçbir
            KOBİ bizzat bu verginin mükellefi olmuyor.
          </li>
          <li>
            ✔ <strong>Ayrı ve hâlâ yürürlükte bir yükümlülük var.</strong>{" "}
            İnternet ortamında reklam hizmeti alımlarında stopaj (476 sayılı
            Karar, 2019&apos;dan beri yürürlükte), dar mükellef kuruma
            ödemede %15 oranında uygulanmaya devam ediyor.
          </li>
          <li>
            ✔ <strong>Reklam veren KOBİ&apos;yi asıl ilgilendiren, stopaj.</strong>{" "}
            Dijital hizmet vergisi değil, Google/Meta faturalarından kesilmesi
            gereken %15&apos;lik stopaj, çoğu işletmenin gözden kaçırdığı
            gerçek risk.
          </li>
          <li>
            ✔ <strong>İki rejim ayrı kanun hükümlerine dayanıyor.</strong>{" "}
            Biri doğru uygulandı diye diğeri otomatik olarak doğru
            uygulanmış sayılmaz; ikisi ayrı ayrı kontrol edilmeli.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#dhv-nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Dijital Hizmet Vergisi Nedir, Neyi Kapsar?
          </Link>
          <Link href="#oran-neden-dustu" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. 2027&apos;de Oran Neden %2,5&apos;e Düştü?
          </Link>
          <Link href="#mukellef-muafiyet" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Kim Mükellef, Kim Muaf?
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Karıştırmayın: DHV ile Reklam Stopajı Farkı
          </Link>
          <Link href="#kobiler-icin-anlami" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Reklam Veren KOBİ&apos;ler İçin Ne Anlama Geliyor?
          </Link>
          <Link href="#istisnalar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. İstisna Tutulan Hizmetler
          </Link>
          <Link href="#kontrol-listesi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Şirketlerin Kontrol Etmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. DHV NEDİR */}
      <section id="dhv-nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Dijital Hizmet Vergisi Nedir, Neyi Kapsar?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dijital hizmet vergisi, 5 Aralık 2019 tarihli ve 7194 sayılı
          Kanun&apos;un 1 ila 7. maddeleriyle düzenlendi ve 1 Mart
          2020&apos;den itibaren uygulanıyor. Kanunun 1. maddesine göre,
          Türkiye&apos;de sunulan şu üç grup hizmetten elde edilen hasılat
          verginin konusunu oluşturuyor:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Dijital ortamda sunulan her türlü reklam hizmeti (reklam kontrol
            ve performans ölçüm hizmetleri, kullanıcı verisinin iletimi ve
            yönetimi ile reklamın sunulmasına ilişkin teknik hizmetler dahil).
          </li>
          <li>
            Sesli, görsel veya dijital herhangi bir içeriğin (yazılım,
            uygulama, müzik, video, oyun ve benzerleri) dijital ortamda satışı
            ile bu içeriklerin dinlenmesine, izlenmesine, oynanmasına veya
            cihazlara kaydedilmesine yönelik dijital ortamda sunulan
            hizmetler.
          </li>
          <li>
            Kullanıcıların birbirleriyle etkileşime geçebileceği dijital
            ortamların sağlanması ve işletilmesi hizmetleri (kullanıcılar
            arasında mal veya hizmet satışını kolaylaştıran platformlar
            dahil).
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Kanunun 2. maddesi, bu hizmetleri sunanları &quot;dijital hizmet
          sağlayıcıları&quot; olarak tanımlıyor ve verginin konusunun
          Türkiye&apos;de sunulan hizmetlerle sınırlı olduğunu belirtiyor.
          Hizmetin Türkiye&apos;de sunulmuş sayılması için, hizmetten
          Türkiye&apos;de yararlanılması, hizmetin Türkiye&apos;de bulunan
          kişilere yönelik gerçekleştirilmesi veya Türkiye&apos;de
          değerlendirilmesi yeterli görülüyor. Kısacası bu vergi, bir ürün
          veya hizmetin kendisine değil, dijital platformun bu hizmetlerden
          elde ettiği cironun büyüklüğüne odaklanan bir ciro vergisi.
        </p>
      </section>

      {/* 2. ORAN NEDEN DÜŞTÜ */}
      <section id="oran-neden-dustu" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. 2027&apos;de Oran Neden %2,5&apos;e Düştü?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          7194 sayılı Kanun&apos;un 5. maddesinin üçüncü fıkrası, dijital
          hizmet vergisi oranını kanunen %7,5 olarak belirliyor. Ancak aynı
          maddenin beşinci fıkrası, Cumhurbaşkanı&apos;na bu oranı hizmet
          türleri itibarıyla ayrı ayrı veya birlikte %1&apos;e kadar indirme
          ya da iki katına kadar artırma yetkisi veriyor. 24 Aralık 2025
          tarihli ve 10767 sayılı Karar, bu yetkiyi kullanarak oranı iki
          aşamalı bir takvime bağladı:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Dönem</th>
                <th className="p-5">Uygulanan Oran</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">2020 - 2025 (kanuni oran)</td>
                <td className="p-5">%7,5</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">1 Ocak 2026 - 31 Aralık 2026</td>
                <td className="p-5">%5</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">1 Ocak 2027 itibarıyla</td>
                <td className="p-5">%2,5</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Kararın 2. maddesine göre bu Karar, yayımı izleyen yılbaşından
          itibaren elde edilen hasılata uygulanmak üzere yayımı tarihinde
          yürürlüğe girdi. Yani karar 25 Aralık 2025&apos;te yürürlüğe girmiş
          olsa da, %2,5&apos;lik oran ancak 1 Ocak 2027&apos;den sonra elde
          edilen hasılata uygulanıyor. Resmî açıklamalarda indirimin
          gerekçesi net biçimde yazılmamış olsa da, basına yansıyan
          değerlendirmelerde bu adımın uluslararası vergi rekabeti ve büyük
          teknoloji şirketleriyle yürütülen görüşmeler bağlamında atıldığı
          ifade ediliyor.
        </p>
      </section>

      {/* 3. MÜKELLEF VE MUAFİYET */}
      <section id="mukellef-muafiyet" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Kim Mükellef, Kim Muaf?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          7194 sayılı Kanun&apos;un 3. maddesi, dijital hizmet vergisinin
          mükellefinin dijital hizmet sağlayıcısı olduğunu, bu kişilerin
          gelir veya kurumlar vergisi açısından tam ya da dar mükellef
          olmasının ya da Türkiye&apos;de bir iş yeri bulunup bulunmamasının
          mükellefiyete etki etmediğini belirtiyor. Yani yurt dışında
          yerleşik ve Türkiye&apos;de hiçbir şirketi bulunmayan bir platform
          bile, hizmeti Türkiye&apos;de değerlendiriliyorsa kanunen mükellef
          sayılabiliyor.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Ancak Kanunun 4. maddesi çok geniş bir muafiyet tanımlıyor. İlgili
          hesap döneminden önceki hesap döneminde:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>Türkiye&apos;de elde edilen hasılatı 20 milyon TL&apos;den az,</li>
          <li>
            veya dünya genelinde elde edilen hasılatı 750 milyon avrodan
            (ya da muadili yabancı para karşılığı Türk lirasından) az
          </li>
        </ul>
        <p className="mt-8 mb-8 leading-8 text-gray-700">
          olan sağlayıcılar dijital hizmet vergisinden muaf tutuluyor.
          Muafiyetin sona ermesi için bu iki haddin ikisinin de aynı hesap
          dönemi içinde aşılmış olması gerekiyor; yalnızca birinin aşılması
          yeterli değil. Hadlerin aşılıp aşılmadığı, hesap döneminin üçer
          aylık dönemlerinin sonunda kümülatif olarak kontrol ediliyor ve
          hadler aşıldığında mükellefiyet, bu tespitin yapıldığı dönemi takip
          eden dördüncü vergilendirme döneminden itibaren başlıyor. Art arda
          iki hesap dönemi boyunca hadlerin altında kalınırsa, muafiyet bir
          sonraki hesap döneminden itibaren yeniden başlıyor. Mükellefin
          finansal muhasebe açısından konsolide bir grubun üyesi olması
          halinde, bu hadler grubun topladığı toplam hasılat üzerinden
          hesaplanıyor.
        </p>
        <p className="leading-8 text-gray-700">
          Bu eşikler, çok küçük bir şirket çevresi dışında kimseyi doğrudan
          mükellef yapmıyor. Türkiye&apos;de faaliyet gösteren neredeyse her
          KOBİ, yazılım şirketi veya e-ticaret platformu, dünya genelinde 750
          milyon avroluk hasılatın çok altında kaldığı için bu verginin
          bizzat mükellefi olmuyor. Bu vergiyi fiilen ödeyenler, küresel
          ölçekte reklam, içerik veya pazaryeri hizmeti sunan büyük
          platformlar.
        </p>
      </section>

      {/* 4. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Karıştırmayın: Dijital Hizmet Vergisi ile İnternet Reklam Stopajı Farkı
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Bu İki Vergi Aynı Şey Değil
          </h3>
          <p className="leading-8 text-gray-700">
            Reklam veren işletmelerin en sık yaptığı hata, dijital hizmet
            vergisindeki oran indirimini duyup kendi Google veya Meta
            faturalarından artık daha az kesinti yapmaları gerektiğini
            düşünmek. Oysa bu iki vergi tamamen farklı hukuki dayanaklara,
            farklı mükelleflere ve farklı matrahlara sahip. Dijital hizmet
            vergisi, platformun kendi cirosundan ödediği bir vergi.
            İnternet ortamında reklam hizmeti alımlarındaki stopaj ise, 19
            Aralık 2018 tarihli ve 476 sayılı Cumhurbaşkanı Kararı ile 1 Ocak
            2019&apos;dan itibaren yürürlükte olan, reklamı satın alan
            Türkiye&apos;deki tarafın ödeme sırasında kestiği ayrı bir
            vergi. Bu stopaj yükümlülüğü, dijital hizmet vergisi oranı ne
            olursa olsun aynı şekilde devam ediyor.
          </p>
        </div>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Özellik</th>
                <th className="p-5">Dijital Hizmet Vergisi (DHV)</th>
                <th className="p-5">İnternet Reklam Stopajı</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Hukuki dayanak</td>
                <td className="p-5">7194 sayılı Kanun, madde 1-7</td>
                <td className="p-5">476 sayılı Cumhurbaşkanı Kararı</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kim öder</td>
                <td className="p-5">Dijital hizmet sağlayıcısı (platform)</td>
                <td className="p-5">Reklamı satın alan Türkiye&apos;deki taraf</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Matrah</td>
                <td className="p-5">Platformun ilgili hizmetlerden elde ettiği hasılat</td>
                <td className="p-5">Reklam hizmeti için yapılan ödeme tutarı</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Güncel oran (2027)</td>
                <td className="p-5">%2,5</td>
                <td className="p-5">Dar mükellef kuruma %15, tam mükellefe %0, gerçek kişiye %15</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Küçük/orta ölçekli reklam vereni etkiler mi</td>
                <td className="p-5">Hayır (eşikler çok yüksek)</td>
                <td className="p-5">Evet, ödemeyi yapan taraf olarak doğrudan sorumlu</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. KOBİLER İÇİN ANLAMI */}
      <section id="kobiler-icin-anlami" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Reklam Veren KOBİ&apos;ler İçin Ne Anlama Geliyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Türkiye&apos;de Google Ads, Meta (Facebook/Instagram) reklamları
          veya benzer dijital platformlar üzerinden reklam veren bir şirket
          için dijital hizmet vergisindeki oran indirimi doğrudan bir
          yükümlülük doğurmuyor; çünkü bu verginin mükellefi platformun
          kendisi. Ancak aynı şirketin, ödeme yaptığı platforma göre hâlâ
          devam eden bir stopaj sorumluluğu var. 476 sayılı Karar uyarınca,
          internet ortamında verilen reklam hizmeti bedelinin, hizmeti
          sunan veya sunulmasına aracılık eden tarafa ödenmesi sırasında:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Ödeme dar mükellef bir kuruma (örneğin Türkiye&apos;de şube veya
            daimi temsilcisi bulunmayan, İrlanda veya başka bir ülkede
            yerleşik bir grup şirketine) yapılıyorsa, ödeme üzerinden %15
            oranında stopaj kesilmesi gerekiyor.
          </li>
          <li>
            Ödeme Türkiye&apos;de kurulu ve tam mükellef olan bir şirkete
            (örneğin platformun Türkiye&apos;deki yerleşik iştirakine)
            yapılıyorsa, stopaj oranı %0 olarak uygulanıyor.
          </li>
          <li>
            Ödeme gerçek kişilere yapılıyorsa, yine %15 oranında stopaj söz
            konusu.
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Pratikte birçok platformun reklam faturalandırması, Türkiye&apos;de
          kurulu bir şirket yerine İrlanda veya benzeri bir ülkede yerleşik
          grup şirketi üzerinden yapılıyor. Bu durumda stopaj yükümlülüğü
          doğuyor ve bu yükümlülük, reklamı alan Türkiye&apos;deki
          şirketin üzerinde. Dijital hizmet vergisi oranının düşmesi, bu
          stopaj sorumluluğunu hiçbir şekilde hafifletmiyor veya ortadan
          kaldırmıyor; iki vergi birbirinden bağımsız çalışıyor.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Uygulamada en sık gözden kaçan nokta, dijital platform
            ödemelerinde sorumlu sıfatıyla beyan edilen KDV&apos;nin (KDV2)
            doğru hesaplanmış olmasının, stopaj yükümlülüğünün de otomatik
            olarak yerine getirildiği anlamına gelmesi. Oysa bu ikisi ayrı
            beyan mekanizmaları: KDV2, katma değer vergisi mevzuatına,
            stopaj ise gelir ve kurumlar vergisi mevzuatına dayanıyor.
            Şirketlerin dijital platform ödemelerini sadece KDV tarafından
            değil, muhtasar beyanname tarafından da ayrıca gözden geçirmesi
            gerekir; birini doğru yapmak diğerinin doğruluğunu garanti
            etmez.
          </p>
        </div>
      </section>

      {/* 6. İSTİSNALAR */}
      <section id="istisnalar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. İstisna Tutulan Hizmetler
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          7194 sayılı Kanun&apos;un 4. maddesinin altıncı fıkrası, bazı
          hizmetlerden elde edilen hasılatı dijital hizmet vergisinden ayrıca
          istisna tutuyor ve bu hasılatı muafiyet hadlerinin hesabında da
          dikkate almıyor. İstisna kapsamındaki hizmetler şunlar:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            406 sayılı Telgraf ve Telefon Kanunu uyarınca üzerinden Hazine
            payı ödenen hizmetler.
          </li>
          <li>
            6802 sayılı Gider Vergileri Kanunu kapsamında üzerinden özel
            iletişim vergisi alınan hizmetler.
          </li>
          <li>5411 sayılı Bankacılık Kanunu kapsamındaki hizmetler.</li>
          <li>
            5746 sayılı Kanun kapsamındaki Ar-Ge merkezlerinde, Ar-Ge
            faaliyetleri sonucu oluşturulan ürünlerin satışı ve münhasıran bu
            ürünler üzerinden sunulan hizmetler.
          </li>
          <li>
            6493 sayılı Ödeme ve Menkul Kıymet Mutabakat Sistemleri, Ödeme
            Hizmetleri ve Elektronik Para Kuruluşları Hakkında Kanun
            kapsamındaki ödeme hizmetleri.
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Kanun, istisna ve muafiyetlerin ancak bu Kanuna hüküm eklenmesi veya
          Kanunda değişiklik yapılması suretiyle düzenlenebileceğini,
          başka kanunlarda yer alan istisna veya muafiyet hükümlerinin
          dijital hizmet vergisi bakımından geçersiz olduğunu da ayrıca
          belirtiyor.
        </p>
      </section>

      {/* 7. KONTROL LİSTESİ */}
      <section id="kontrol-listesi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Şirketlerin Kontrol Etmesi Gerekenler
        </h2>
        <div className="grid gap-5 md:grid-cols-5">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">
              Reklam/Dijital Hizmet Faturalarınızın Hangi Ülkeden Kesildiğini
              Tespit Edin
            </h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">
              Muhtasar Beyannamenizde Stopaj Kesintisi Yapılıp Yapılmadığını
              Kontrol Edin
            </h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">
              KDV2 Beyanınızla Stopaj Yükümlülüğünüzü Birbirinden Ayırın
            </h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">
              Bir Platform İşletiyorsanız Konsolide Hasılatınızı DHV
              Eşikleriyle Karşılaştırın
            </h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">5</div>
            <h3 className="text-lg font-bold">
              Platform Sözleşmelerinizdeki Net/Brüt Bedel İfadesini Gözden
              Geçirin
            </h3>
          </div>
        </div>
        <p className="mt-10 leading-8 text-gray-700">
          Özellikle kendi dijital platformunu işleten, uygulama geliştiren
          veya yurt dışına dijital içerik satan şirketlerin, yalnızca bugünkü
          cirosuna değil, büyüme hedeflerine göre 750 milyon avroluk eşiğe
          kaç yılda yaklaşabileceğine de bakması faydalı olur. Reklam veren
          taraf için ise öncelik, platform faturalarının hangi ülkeden
          kesildiğini netleştirmek ve muhtasar beyannamesinde bu ödemelerin
          doğru sınıflandırıldığından emin olmaktır.
        </p>
      </section>

      {/* 8. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2025/12/20251225-21.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 25 Aralık 2025 tarihli ve 33118 sayılı nüsha, 10767
              sayılı Cumhurbaşkanı Kararı (tam metin)
            </a>
          </li>
          <li>
            <a
              href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.7194.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              7194 Sayılı Dijital Hizmet Vergisi ile Bazı Kanunlarda ve 375
              Sayılı KHK&apos;de Değişiklik Yapılması Hakkında Kanun (Mevzuat
              Bilgi Sistemi)
            </a>
          </li>
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2020/03/20200320-4.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Dijital Hizmet Vergisi Uygulama Genel Tebliği, 20 Mart 2020
              tarihli Resmî Gazete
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
            🤝 Dijital Platform Ödemelerinizdeki Vergi Yükünüzü Birlikte Netleştirelim
          </h3>
          <p className="leading-8 text-gray-700">
            Google, Meta, Amazon veya benzeri bir platforma düzenli reklam,
            komisyon veya hizmet bedeli ödüyorsanız, bu ödemelerin stopaja
            tabi olup olmadığını, hangi beyannamede yer alması gerektiğini ve
            varsa dijital hizmet vergisi eşiklerine olan mesafenizi birlikte
            değerlendirebiliriz.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Kurumsal ve uluslararası vergi danışmanlığı ihtiyaçlarınız için{" "}
            <Link
              href="/blog/ulusal-uluslararasi-vergi-danismanligi-kobiler-icin-onemi"
              className="text-orange-600 underline"
            >
              vergi danışmanlığı hizmetimizi
            </Link>{" "}
            inceleyebilir, dijital pazarlama bütçenizin verimliliğini
            artırmak için{" "}
            <Link
              href="/blog/dijital-pazarlama-seo-kobiler-icin-organik-musteri-kazanimi-yol-haritasi"
              className="text-orange-600 underline"
            >
              dijital pazarlama ve SEO rehberimize
            </Link>{" "}
            de göz atabilirsiniz.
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
              Dijital hizmet vergisi 2027&apos;de tam olarak kaç oldu?
            </h3>
            <p className="leading-8 text-gray-700">
              24 Aralık 2025 tarihli ve 10767 sayılı Cumhurbaşkanı Kararı
              uyarınca, dijital hizmet vergisi oranı 1 Ocak 2026&apos;dan
              itibaren %5, 1 Ocak 2027&apos;den itibaren %2,5 olarak
              uygulanıyor. Kanundaki asıl oran %7,5 olmakla birlikte,
              Cumhurbaşkanı&apos;na tanınan indirme yetkisi bu kademeli
              düşüşü mümkün kılıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Google veya Meta&apos;ya reklam ödemesi yapan bir KOBİ dijital
              hizmet vergisi öder mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Dijital hizmet vergisinin mükellefi, hizmeti sunan
              dijital hizmet sağlayıcısıdır, yani platformun kendisi. Reklam
              veren şirket bu verginin mükellefi değil; ancak platforma
              yaptığı ödeme, ayrı bir düzenleme olan internet reklam
              stopajına tabi olabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              İnternet reklam stopajı hâlâ uygulanıyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. 19 Aralık 2018 tarihli ve 476 sayılı Cumhurbaşkanı Kararı
              ile 1 Ocak 2019&apos;dan itibaren yürürlükte olan bu stopaj
              yükümlülüğü, dijital hizmet vergisindeki oran değişikliğinden
              bağımsız olarak uygulanmaya devam ediyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Stopaj oranı, ödeme yapılan kuruma göre nasıl değişiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              476 sayılı Karar uyarınca, dar mükellef bir kuruma yapılan
              ödemelerde stopaj oranı %15, tam mükellef bir kuruma yapılan
              ödemelerde %0, gerçek kişilere yapılan ödemelerde ise %15
              olarak uygulanıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dijital hizmet vergisi muafiyeti için hangi iki eşiğin
              aşılması gerekiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              7194 sayılı Kanun&apos;un 4. maddesine göre, bir önceki hesap
              döneminde Türkiye&apos;de elde edilen hasılatı 20 milyon
              TL&apos;den ve dünya genelinde elde edilen hasılatı 750 milyon
              avrodan az olan sağlayıcılar muaf tutuluyor. Muafiyetin sona
              ermesi için bu iki haddin ikisinin de aynı hesap döneminde
              aşılmış olması gerekiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dijital hizmet vergisi ile internet reklam stopajı birlikte mi
              uygulanıyor, yoksa biri diğerinin yerine mi geçiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Birbirinin yerine geçmiyorlar; ikisi de ayrı hukuki dayanaklara
              sahip, bağımsız vergi rejimleri. Bir platformun dijital hizmet
              vergisi mükellefi olması veya olmaması, reklam veren Türk
              şirketinin stopaj yükümlülüğünü etkilemiyor; bu iki
              yükümlülük ayrı ayrı değerlendirilmeli.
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
          Dijital hizmet vergisindeki oran indirimi, esas olarak küresel
          ölçekte faaliyet gösteren büyük platformları ilgilendiren teknik
          bir gelişme. Türkiye&apos;deki KOBİ&apos;lerin büyük çoğunluğu bu
          verginin doğrudan mükellefi olmuyor ve olması da eşiklerin
          büyüklüğü nedeniyle pek olası değil. Ancak aynı şirketlerin, Google
          veya Meta gibi platformlara yaptığı reklam ve hizmet ödemelerinde
          476 sayılı Karar uyarınca hâlâ devam eden bir stopaj sorumluluğu
          bulunuyor. Bu iki rejimi birbirine karıştırmamak, hem gereksiz bir
          vergi riskine hem de beyan eksikliğinden doğabilecek cezai
          sonuçlara karşı en sağlıklı önlem. Platform ödemelerinizin hangi
          ülkeden faturalandırıldığını ve hangi beyannameye tabi olduğunu
          düzenli olarak gözden geçirmek, bu konuda alınabilecek en basit ve
          en etkili adım.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/ulusal-uluslararasi-vergi-danismanligi-kobiler-icin-onemi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ VE FİNANSAL YÖNETİM • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Ulusal ve Uluslararası Vergi Danışmanlığı</h3>
          </Link>
          <Link
            href="/blog/dijital-pazarlama-seo-kobiler-icin-organik-musteri-kazanimi-yol-haritasi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">DİJİTAL PAZARLAMA • SEO • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dijital Pazarlama ve SEO ile Organik Müşteri Kazanımı</h3>
          </Link>
          <Link
            href="/blog/zararli-vergi-uygulamalari-ulkeler-listesi-bahamalar-curacao-stopaj-2027"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Bahamalar ve Curaçao&apos;ya Ödemede %30 Stopaj</h3>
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
                name: "Dijital hizmet vergisi 2027'de tam olarak kaç oldu?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "24 Aralık 2025 tarihli ve 10767 sayılı Cumhurbaşkanı Kararı uyarınca, dijital hizmet vergisi oranı 1 Ocak 2026'dan itibaren %5, 1 Ocak 2027'den itibaren %2,5 olarak uygulanıyor. Kanundaki asıl oran %7,5 olmakla birlikte, Cumhurbaşkanı'na tanınan indirme yetkisi bu kademeli düşüşü mümkün kılıyor.",
                },
              },
              {
                "@type": "Question",
                name: "Google veya Meta'ya reklam ödemesi yapan bir KOBİ dijital hizmet vergisi öder mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Dijital hizmet vergisinin mükellefi, hizmeti sunan dijital hizmet sağlayıcısıdır, yani platformun kendisi. Reklam veren şirket bu verginin mükellefi değil; ancak platforma yaptığı ödeme, ayrı bir düzenleme olan internet reklam stopajına tabi olabilir.",
                },
              },
              {
                "@type": "Question",
                name: "İnternet reklam stopajı hâlâ uygulanıyor mu?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet. 19 Aralık 2018 tarihli ve 476 sayılı Cumhurbaşkanı Kararı ile 1 Ocak 2019'dan itibaren yürürlükte olan bu stopaj yükümlülüğü, dijital hizmet vergisindeki oran değişikliğinden bağımsız olarak uygulanmaya devam ediyor.",
                },
              },
              {
                "@type": "Question",
                name: "Stopaj oranı, ödeme yapılan kuruma göre nasıl değişiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "476 sayılı Karar uyarınca, dar mükellef bir kuruma yapılan ödemelerde stopaj oranı %15, tam mükellef bir kuruma yapılan ödemelerde %0, gerçek kişilere yapılan ödemelerde ise %15 olarak uygulanıyor.",
                },
              },
              {
                "@type": "Question",
                name: "Dijital hizmet vergisi muafiyeti için hangi iki eşiğin aşılması gerekiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "7194 sayılı Kanun'un 4. maddesine göre, bir önceki hesap döneminde Türkiye'de elde edilen hasılatı 20 milyon TL'den ve dünya genelinde elde edilen hasılatı 750 milyon avrodan az olan sağlayıcılar muaf tutuluyor. Muafiyetin sona ermesi için bu iki haddin ikisinin de aynı hesap döneminde aşılmış olması gerekiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Dijital hizmet vergisi ile internet reklam stopajı birlikte mi uygulanıyor, yoksa biri diğerinin yerine mi geçiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Birbirinin yerine geçmiyorlar; ikisi de ayrı hukuki dayanaklara sahip, bağımsız vergi rejimleri. Bir platformun dijital hizmet vergisi mükellefi olması veya olmaması, reklam veren Türk şirketinin stopaj yükümlülüğünü etkilemiyor; bu iki yükümlülük ayrı ayrı değerlendirilmeli.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
