import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Almanya'da Şirket Tescili: Handelsregister, Gewerbeanmeldung ve Steuernummer Adım Adım | Koray Akdağ",
  description:
    "Almanya'da şirket tescili nasıl yapılır? Noter akdi, banka hesabı, Handelsregister başvurusu, Gewerbeanmeldung, ELSTER ile vergi numarası, Transparenzregister ve IHK üyeliği sırası ve süreleri.",
  keywords: [
    "almanya şirket tescil",
    "almanya ticaret sicili",
    "handelsregister",
    "gewerbeanmeldung",
    "noter gesellschaftsvertrag",
    "steuernummer finanzamt",
    "elster fragebogen zur steuerlichen erfassung",
    "transparenzregister",
    "ihk üyeliği almanya",
    "almanya gmbh tescil süresi",
  ],
  alternates: {
    canonical: "/blog/almanyada-sirket-tescili-ticaret-sicili-handelsregister",
  },
};

const faqs: { q: string; a: string }[] = [
  {
    q: "Almanya'da şirket tescili için hangi sırayı izlemek gerekir?",
    a: "Genel sıra şöyledir: ana sözleşmenin noterde imzalanması, şirket banka hesabının açılması ve sermayenin yatırılması, noter aracılığıyla Handelsregister başvurusu, sicil tescili, Gewerbeanmeldung (ticari faaliyet bildirimi), ELSTER üzerinden vergi dairesi anketi ve vergi numarası, Transparenzregister kaydı ve IHK/Handwerkskammer üyeliği. Bazı adımlar uygulamada aynı haftalara yayılabilir, ancak sicil tescili çoğu zaman diğer kayıtların dayanağıdır.",
  },
  {
    q: "Handelsregister başvurusunu kendim yapabilir miyim?",
    a: "Hayır, doğrudan kendi başınıza yapamazsınız. Sicil başvurusu elektronik ortamda ve noter tarafından onaylı (öffentlich beglaubigt) biçimde sunulur. Pratikte noter, tüm müdürlerin imzaladığı başvuruyu elektronik olarak ilgili sicil mahkemesine iletir.",
  },
  {
    q: "Steuernummer (vergi numarası) ne zaman ve nasıl alınır?",
    a: "Vergi numarası, Finanzamt'a ELSTER üzerinden gönderilen 'Kapitalgesellschaft kuruluşu' anketi (Fragebogen zur steuerlichen Erfassung) sonrasında verilir. Anket, Vergi Usul Kanunu muadili Abgabenordnung'un 138. maddesi uyarınca kuruluştan itibaren bir ay içinde ve yalnızca elektronik yolla gönderilir. Vergi dairesi bilgileri inceler, ardından vergi numarasını bildirir.",
  },
  {
    q: "Gewerbeanmeldung GmbH için de gerekli mi?",
    a: "Evet. GmbH ticari faaliyet yürüttüğü için faaliyet yerindeki belediyenin Gewerbeamt'ına ticari faaliyet bildirimi yapması gerekir. Bildirim, vergi dairesine ve ilgili odaya otomatik olarak iletilir. Bildirim şekli ve ücreti belediyeye göre değişebilir, bu nedenle ilgili belediyenin güncel sayfasından teyit edilmelidir.",
  },
  {
    q: "Transparenzregister kaydı zorunlu mu, ücretli mi?",
    a: "GmbH, UG ve AG gibi sermaye şirketleri Transparenzregister'e gerçek faydalanıcıyı (wirtschaftlich Berechtigter) bildirmekle yükümlüdür. IHK bilgilendirmesine göre kayıt ücretsizdir, ancak sicil girişi yıllık bir ücret doğurur. Üçüncü taraf firmaların 'zorunlu kayıt' diyerek ücret talep eden yazılarına karşı dikkatli olunmalıdır.",
  },
  {
    q: "Almanya'da şirket tescili toplam kaç hafta sürer?",
    a: "Süre; noter randevusu, banka hesabı açılışı, sicil mahkemesinin iş yükü ve vergi dairesinin hızına göre değişir. Pratikte noter akdinden sicil tesciline genellikle birkaç hafta, vergi numarasıyla birlikte tüm zincirin tamamlanması ise bir ila birkaç ay sürebilir. Kesin bir süre taahhüdü verilemez.",
  },
  {
    q: "Sicil tescili tamamlanmadan faturalı ticari faaliyete başlanabilir mi?",
    a: "Tescil öncesindeki yapı 'GmbH i.G.' (kuruluş aşamasında) olarak anılır ve tüzel kişilik tescille kazanılır. Tescilden önce üstlenilen yükümlülüklerde işlemi yapan kişilerin kişisel sorumluluğu gündeme gelebilir (handelndenhaftung). Bu nedenle sözleşme ve fatura işlemlerinin zamanlaması mutlaka planlanmalıdır.",
  },
];

export default function BlogPage() {
  return (
    <BlogLayout
      title="Almanya'da Şirket Tescili ve Ticaret Sicili (Handelsregister): Noter, Gewerbeanmeldung ve Vergi Numarası Adım Adım"
      description="Almanya'da şirket tescil zinciri: noter akdi, banka hesabı, elektronik Handelsregister başvurusu, Gewerbeanmeldung, ELSTER ile Steuernummer, Transparenzregister ve IHK üyeliği, her adımın sırası ve süresi."
      category="YURT DIŞI ŞİRKET • ALMANYA • TESCİL"
      date="2026"
      readTime="11 Dakika"
      slug="almanyada-sirket-tescili-ticaret-sicili-handelsregister"
      ctaHeading="Almanya Tescil Zincirinizi Birlikte Planlayalım"
      ctaText="Noter akdinden Handelsregister başvurusuna, Gewerbeanmeldung'dan Steuernummer'a kadar tescil zincirinin hangi sırayla ilerleyeceğini şirketinizin yapısına göre birlikte değerlendirelim. Kuruluşu da kuruluş sonrası muhasebeyi de biz yürütüyoruz."
    >
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          📌 Kısa Cevap: Almanya&apos;da Şirket Tescili Nasıl İlerler?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Almanya&apos;da şirket kurmak tek bir kayıttan ibaret değildir. Noter
          imzasıyla başlayan ve vergi numarasıyla tamamlanan bir kayıt zinciri
          vardır. Bu rehber, kuruluş kararı verildikten sonra hangi kaydın
          hangi sırayla yapıldığına odaklanır.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>✔ Ana sözleşme (Gesellschaftsvertrag) notere imzalatılır.</li>
          <li>✔ Şirket banka hesabı açılır, sermayenin yasal kısmı yatırılır.</li>
          <li>✔ Handelsregister başvurusu, noter aracılığıyla elektronik yapılır.</li>
          <li>✔ Sicil tescilinden sonra Gewerbeanmeldung yapılır.</li>
          <li>✔ ELSTER üzerinden vergi dairesi anketi gönderilir, Steuernummer alınır.</li>
          <li>✔ Transparenzregister kaydı ve IHK/Handwerkskammer üyeliği tamamlanır.</li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["#zincir", "1. Tescil Zinciri: Genel Sıra"],
            ["#noter", "2. Noter ve Ana Sözleşme"],
            ["#banka", "3. Banka Hesabı ve Sermaye Yatırımı"],
            ["#handelsregister", "4. Handelsregister Başvurusu"],
            ["#gewerbe", "5. Gewerbeanmeldung"],
            ["#vergi-numarasi", "6. Finanzamt, ELSTER ve Steuernummer"],
            ["#transparenz", "7. Transparenzregister"],
            ["#ihk", "8. IHK, Handwerkskammer ve Faaliyet İzinleri"],
            ["#sureler", "9. Süreler ve Özet Tablo"],
            ["#turkiye", "10. Türkiye Tarafı ve Bizimle Süreç"],
            ["#kaynaklar", "11. Resmî Kaynaklar"],
            ["#sss", "12. Sık Sorulan Sorular"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* KARIŞTIRMAYIN */}
      <div className="mt-16 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
        <h2 className="mb-4 text-2xl font-bold text-[#071A2F]">
          ⚠️ Karıştırmayın: Handelsregister, Gewerbeanmeldung ve Finanzamt Kaydı Aynı Şey Değildir
        </h2>
        <p className="leading-8 text-gray-700">
          Bu üç kayıt farklı kurumlara yapılır, farklı amaçlara hizmet eder ve
          birinin tamamlanması diğerlerinin yapıldığı anlamına gelmez.
          <strong> Handelsregister</strong> (ticaret sicili) şirketin hukuken
          doğmasını sağlar ve sicil mahkemesi (Amtsgericht) tarafından yürütülür.
          <strong> Gewerbeanmeldung</strong> belediyedeki Gewerbeamt&apos;a
          yapılan ticari faaliyet bildirimidir.
          <strong> Finanzamt kaydı</strong> ise vergi numarasını doğuran,
          ELSTER üzerinden yapılan vergi mükellefiyeti kaydıdır. Sicil
          tescilinin ardından vergi anketini göndermeyi unutmak ya da
          Gewerbeanmeldung&apos;i atlamak, sonradan uyarı, gecikme ve bankacılık
          sorunlarına yol açabilir.
        </p>
      </div>

      {/* 1. ZİNCİR */}
      <section id="zincir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Tescil Zinciri: Genel Sıra
        </h2>
        <p className="mb-10 text-lg leading-9 text-gray-700">
          Şirket türü (GmbH, UG) ve sermaye kararı, kuruluş maliyetleri ve
          vergi oranları sitemizdeki diğer yazılarda ayrıntılı işlenmiştir. Bu
          yazı kararın <em>sonrasındaki</em> kayıt sırasını anlatır. Sermaye
          şartı için{" "}
          <Link href="/blog/almanya-gmbh-sermaye-sarti" className="text-orange-600 underline">
            Almanya GmbH sermaye şartı
          </Link>
          , maliyet için{" "}
          <Link href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi" className="text-orange-600 underline">
            GmbH kuruluş maliyeti ve UG alternatifi
          </Link>
          , genel çerçeve için{" "}
          <Link href="/blog/almanyada-sirket-nasil-kurulur" className="text-orange-600 underline">
            Almanya&apos;da şirket nasıl kurulur
          </Link>{" "}
          rehberimize bakabilirsiniz.
        </p>
        <div className="grid gap-5 md:grid-cols-4">
          {[
            ["1", "Noter akdi"],
            ["2", "Banka hesabı ve sermaye"],
            ["3", "Handelsregister tescili"],
            ["4", "Gewerbeanmeldung"],
            ["5", "ELSTER ve Steuernummer"],
            ["6", "Transparenzregister"],
            ["7", "IHK / HWK üyeliği"],
            ["8", "Faaliyet izni (gerekirse)"],
          ].map(([n, t]) => (
            <div key={n} className="rounded-xl border p-6 text-center shadow-sm">
              <div className="mb-3 text-3xl font-black text-orange-500">{n}</div>
              <h3 className="text-lg font-bold">{t}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* 2. NOTER */}
      <section id="noter" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Noter ve Ana Sözleşme (Gesellschaftsvertrag)
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          GmbH ve UG&apos;nin ana sözleşmesi, Alman hukukunda noter tarafından
          düzenlenen (notariell beurkundet) bir belge olmak zorundadır. Noter
          sizin adınıza sözleşmenin metnini hazırlar, taraflara okur, kimlik
          doğrulaması yapar ve imzayı kayda geçirir. Standart tek ortaklı
          kuruluşlarda noterler genellikle hazır model sözleşmeyi (Musterprotokoll)
          kullanabilir. Bu model yalnızca belirli koşulları sağlayan basit
          yapılarda uygulanır, özel ortaklık düzenlemeleri için ise tam bir
          ana sözleşme hazırlanır.
        </p>
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-green-700">
            ✅ Noter Randevusuna Hazırlık
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-green-600">
            <li>Ortakların ve müdürün (Geschäftsführer) pasaport bilgileri</li>
            <li>Şirket unvanı için 2-3 alternatif ve faaliyet konusu</li>
            <li>Alman iş adresi (Geschäftsanschrift)</li>
            <li>Sermaye tutarı ve pay dağılımı</li>
            <li>Müdür yetkilerinin kapsamı (tek başına mı, ortak mı temsil)</li>
            <li>Yabancı belge kullanılacaksa gerekli tercüme veya apostil</li>
          </ul>
        </div>
        <p className="mt-8 text-lg leading-9 text-gray-700">
          Türkiye&apos;de bulunan ortaklar için noter işlemleri vekâletname
          yoluyla veya Almanya&apos;da yürürlüğe giren çevrim içi kuruluş
          yöntemiyle yürütülebilir. IHK bilgilendirmesine göre GmbH ve UG
          kuruluşu, notarial kısmı da dahil olmak üzere, Ağustos 2022&apos;den
          itibaren çevrim içi yapılabilmektedir. Uygulamada hangi yöntemin
          kullanılacağı yabancı ortak yapısına göre değişir.
        </p>
      </section>

      {/* 3. BANKA */}
      <section id="banka" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Banka Hesabı ve Sermaye Yatırımı
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Sicil başvurusunda, GmbHG&apos;nin 7. maddesindeki asgari ödeme
          koşulunun yerine getirildiği ve sermayenin müdürlerin serbest
          tasarrufuna sunulduğu beyan edilir. Bunun için şirket adına, kuruluş
          aşamasındaki &quot;GmbH i.G.&quot; unvanıyla bir banka hesabı
          açılması gerekir. Sermaye tutarlarına ilişkin ayrıntı için{" "}
          <Link href="/blog/almanya-gmbh-sermaye-sarti" className="text-orange-600 underline">
            sermaye şartı yazımıza
          </Link>{" "}
          bakınız.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Yabancı ortaklı şirketlerde sürecin en çok uzayan halkası genellikle
            banka hesabı açılışıdır. Bankalar kimlik doğrulaması, ortaklık
            yapısı ve faaliyet konusu hakkında ek belge isteyebilir. Bu nedenle
            noter randevusunu almadan önce hesabın nasıl açılacağını planlamak,
            tescil takvimini ciddi biçimde kısaltabilir.
          </p>
        </div>
      </section>

      {/* 4. HANDELSREGISTER */}
      <section id="handelsregister" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Handelsregister Başvurusu
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Handelsregister, şirketin hukuki olarak doğduğu kayıttır. GmbH ve UG,
          sicil tescilinden önce &quot;i.G.&quot; (in Gründung) statüsündedir.
          Tüzel kişilik tescille kazanılır.
        </p>
        <h3 className="mb-5 mt-10 text-2xl font-bold text-[#071A2F]">
          Başvuru nasıl yapılır?
        </h3>
        <ul className="ml-6 list-disc space-y-4 text-lg text-gray-700">
          <li>
            Başvuru <strong>tüm müdürler</strong> tarafından yapılır ve{" "}
            <strong>elektronik, noter onaylı</strong> biçimde sicil
            mahkemesine gönderilir. Uygulamada bu işi noter üstlenir.
          </li>
          <li>
            Başvuruya genellikle ana sözleşme, ortak listesi (Gesellschafterliste),
            müdür atama belgeleri ve sermayenin ödendiğine dair beyan eklenir.
          </li>
          <li>
            Sicil mahkemesi şirket unvanının uygunluğunu ve başvurunun
            eksiksizliğini denetler. Unvan, aynı yerdeki mevcut unvanlardan
            ayırt edilebilir olmalıdır, bu nedenle noter görüşmesi öncesinde
            IHK&apos;dan unvan teyidi alınması uygulamada sıkça tercih edilir.
          </li>
          <li>
            Kayıt tamamlanınca sicil bilgileri{" "}
            <a
              href="https://www.handelsregister.de"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              handelsregister.de
            </a>{" "}
            ve{" "}
            <a
              href="https://www.unternehmensregister.de"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              unternehmensregister.de
            </a>{" "}
            üzerinden görüntülenebilir.
          </li>
        </ul>
        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <p className="leading-8 text-gray-700">
            <strong>Tescil öncesi işlem uyarısı:</strong> Tescil gerçekleşmeden
            önce şirket adına sözleşme imzalayan veya borçlanan kişiler,
            Alman hukukundaki &quot;handelndenhaftung&quot; (işlemi yapanın
            sorumluluğu) ilkesi nedeniyle kişisel sorumlulukla karşı karşıya
            kalabilir. Kira, tedarik ve personel sözleşmelerinin zamanlamasını
            tescil takvimine göre planlamak gerekir.
          </p>
        </div>
      </section>

      {/* 5. GEWERBEANMELDUNG */}
      <section id="gewerbe" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Gewerbeanmeldung (Ticari Faaliyet Bildirimi)
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Sicil tescili, ticari faaliyet bildirimi yerine geçmez. Faaliyet yeri
          olarak belirlediğiniz belediyedeki Gewerbeamt&apos;a ayrıca{" "}
          <strong>Gewerbeanmeldung</strong> yapılır. Birçok belediyede bu
          işlem çevrim içi yapılabilir. Gewerbeamt, bildirimi vergi dairesine,
          ilgili odaya ve diğer kurumlara iletir.
        </p>
        <ul className="ml-6 list-disc space-y-4 text-lg text-gray-700">
          <li>Bildirimde sicil bilgileri, faaliyet konusu ve müdür bilgileri istenir.</li>
          <li>Belediyeye göre işlem ücreti değişir, çoğu zaman düşük tutarlı sabit bir ücrettir.</li>
          <li>Hangi belediyeye başvurulacağı, şirketin faaliyet adresine göre belirlenir.</li>
          <li>Bu bildirim aynı zamanda Gewerbesteuer için belediye kaydının da dayanağıdır.</li>
        </ul>
      </section>

      {/* 6. FİNANZAMT */}
      <section id="vergi-numarasi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Finanzamt, ELSTER ve Steuernummer
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Sermaye şirketleri için vergi kaydı, ELSTER portalındaki{" "}
          <strong>&quot;Gründung einer Kapitalgesellschaft&quot;</strong>
          anketi (Fragebogen zur steuerlichen Erfassung) ile yapılır. Abgabenordnung&apos;un
          138. maddesi uyarınca bu bildirim kuruluştan itibaren yaklaşık bir ay
          içinde ve yalnızca elektronik olarak yapılır. Ankete kuruluş
          belgelerinin kopyaları eklenir.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">Ankette istenenler</h3>
            <ul className="ml-5 list-disc space-y-2 text-gray-700">
              <li>Şirket bilgileri, sicil ve adres</li>
              <li>Ortaklar ve müdürler</li>
              <li>Beklenen ciro ve kâr tahmini</li>
              <li>KDV (Umsatzsteuer) durumu</li>
              <li>Banka bilgileri</li>
            </ul>
          </div>
          <div className="rounded-xl border p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">Sonuç</h3>
            <ul className="ml-5 list-disc space-y-2 text-gray-700">
              <li>Vergi dairesi bilgileri inceler</li>
              <li>Vergi mükellefiyeti kaydı ve Steuernummer bildirilir</li>
              <li>AB içi satış için USt-IdNr. ayrıca talep edilir (BZSt)</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 text-lg leading-9 text-gray-700">
          ELSTER hesabı, kimlik doğrulaması sonrası kurulduğundan, hesap
          açılışının mektupla onaylanması birkaç günü bulabilir. Bu nedenle
          ELSTER kaydını sicil tescilinden önce başlatmak, vergi numarası
          sürecini kısaltır.
        </p>
      </section>

      {/* 7. TRANSPARENZREGISTER */}
      <section id="transparenz" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Transparenzregister
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Transparenzregister, şirketin gerçek faydalanıcılarını (wirtschaftlich
          Berechtigte) kayda alan resmî sicildir. IHK bilgilendirmesine göre
          GmbH, UG ve AG gibi tüzel kişiler kuruluşla birlikte kayıt
          yükümlüsüdür. Daha önce var olan bazı muafiyetler (Mitteilungsfiktion)
          kaldırıldığı için, Handelsregister&apos;de bilgisi bulunan şirketlerde
          de ayrıca bildirim gerekebilir. Kayıt ücretsizdir, ancak sicil
          girişi yıllık bir ücret doğurur.
        </p>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <p className="leading-8 text-gray-700">
            IHK&apos;lar, şirketlere &quot;zorunlu kayıt&quot; bahanesiyle
            ücret talep eden üçüncü taraf mektup ve e-postalarına karşı
            uyarmaktadır. Gerçek kayıt yalnızca resmî portal olan{" "}
            <a
              href="https://www.transparenzregister.de"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              transparenzregister.de
            </a>{" "}
            üzerinden yapılır. Sicilde görüntüleme koşulları AB Adalet
            Divanı kararı sonrasında değişmiş olup güncel kurallar mevzuat
            ve portalden ayrıca teyit edilmelidir.
          </p>
        </div>
      </section>

      {/* 8. IHK */}
      <section id="ihk" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. IHK, Handwerkskammer ve Faaliyet İzinleri
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Almanya&apos;da ticari işletmeler, yasal olarak bölgelerindeki
          Sanayi ve Ticaret Odası&apos;na (IHK) bağlıdır. Zanaat faaliyeti
          yürütüyorsanız bağlı olunacak kurum Handwerkskammer&apos;dir. Üyelik
          için ayrı bir başvuru gerekmeksizin, Gewerbeanmeldung sonrasında
          oda sizi kaydeder ve üyelik aidatı (Grundbeitrag) bildirimi gönderir.
          IHK, sicil tescilinin aidat hesabını da etkilediğini belirtir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Faaliyet Türü</th>
                <th className="p-5">Bağlı Kurum</th>
                <th className="p-5">Not</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ticaret, hizmet, yazılım, danışmanlık</td>
                <td className="p-5">IHK</td>
                <td className="p-5">Gewerbeanmeldung sonrası otomatik kayıt</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Zanaat (Handwerk)</td>
                <td className="p-5">Handwerkskammer</td>
                <td className="p-5">Bazı meslekler Handwerksrolle kaydı ve yeterlilik ister</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Düzenlenmiş meslekler (finans, gıda, güvenlik, taşımacılık vb.)</td>
                <td className="p-5">İlgili denetim makamı</td>
                <td className="p-5">Faaliyetten önce ayrıca izin/lisans (Erlaubnis) gerekebilir</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-lg leading-9 text-gray-700">
          Faaliyet konusu izne tabi ise, Gewerbeanmeldung veya sicil
          başvurusundan önce ilgili izin sürecini netleştirmek gerekir. Aksi
          halde sicil mahkemesi veya Gewerbeamt ek belge isteyebilir.
        </p>
      </section>

      {/* UZMAN NOTU */}
      <div className="mt-16 rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-4 text-2xl font-bold text-[#071A2F]">💡 Uzman Notu</h2>
        <p className="leading-8 text-gray-700">
          Tescil zincirinde en sık gözden kaçan nokta, sürecin adımlar
          arasındaki bağımlılıklarıdır: Gewerbeamt çoğu zaman güncel sicil
          bilgisini ister, vergi dairesi kuruluş belgeleri olmadan numara
          vermez, banka ise ortaklık yapısını ve vergi kaydını görmeden hesap
          faaliyetlerini genişletmez. Bu nedenle adımları ayrı ayrı değil, tek
          bir takvim üzerinde birlikte yönetmek, özellikle yabancı ortaklı
          yapılarda toplam süreyi belirgin biçimde kısaltır. Tescil sonrasında
          ilk KDV beyannamesi ve yıllık hesap yükümlülüklerinin başlangıç
          tarihini de bu takvime eklemek gerekir.
        </p>
      </div>

      {/* 9. SÜRELER */}
      <section id="sureler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Süreler ve Özet Tablo
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Aşağıdaki süreler resmî bir taahhüt değil, uygulamada karşılaşılan
          genel aralıklardır. Noter randevusu, banka ve sicil mahkemesi iş
          yüküne göre değişir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Adım</th>
                <th className="p-5">Kurum</th>
                <th className="p-5">Yöntem</th>
                <th className="p-5">Süre / Not</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Noter akdi</td>
                <td className="p-5">Notar</td>
                <td className="p-5">Yüz yüze veya çevrim içi</td>
                <td className="p-5">Birkaç gün, randevuya bağlı</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Banka hesabı</td>
                <td className="p-5">Banka</td>
                <td className="p-5">Başvuru ve kimlik doğrulama</td>
                <td className="p-5">Birkaç günden birkaç haftaya</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Handelsregister</td>
                <td className="p-5">Amtsgericht</td>
                <td className="p-5">Elektronik, noter yoluyla</td>
                <td className="p-5">Birkaç gün ile birkaç hafta</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Gewerbeanmeldung</td>
                <td className="p-5">Gewerbeamt</td>
                <td className="p-5">Çevrim içi veya yerinde</td>
                <td className="p-5">Çoğu zaman aynı gün veya birkaç gün</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Steuernummer</td>
                <td className="p-5">Finanzamt</td>
                <td className="p-5">ELSTER, yalnızca elektronik</td>
                <td className="p-5">Anket kuruluştan itibaren yaklaşık 1 ay içinde, işlem birkaç hafta sürebilir</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Transparenzregister</td>
                <td className="p-5">Bundesanzeiger Verlag</td>
                <td className="p-5">Çevrim içi portal</td>
                <td className="p-5">Ücretsiz kayıt, yıllık sicil ücreti doğar</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 10. TÜRKİYE */}
      <section id="turkiye" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Türkiye Tarafı ve Bizimle Süreç
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Türkiye&apos;de yerleşik kişi veya kurumlar için Almanya&apos;daki
          sermaye ihracı, Türkiye tarafında Yurt Dışı Yatırım Bildirimi gibi
          ek yükümlülükler doğurabilir. Bu yükümlülüklerin ayrıntısı ve
          Ticaret Bakanlığı destekleri için{" "}
          <Link href="/blog/almanyada-sirket-nasil-kurulur" className="text-orange-600 underline">
            Almanya&apos;da şirket nasıl kurulur
          </Link>{" "}
          rehberimize, şirket türü ve vergi kararı için{" "}
          <Link href="/blog/almanyada-sahis-sirketi-mi-gmbh-mi-vergi-oranlari" className="text-orange-600 underline">
            şahıs şirketi mi GmbH mi
          </Link>{" "}
          yazımıza, genel şartlar için{" "}
          <Link href="/blog/almanyada-sirket-kurmak-icin-gerekenler-ve-sartlar" className="text-orange-600 underline">
            Almanya&apos;da şirket kurmak için gerekenler
          </Link>{" "}
          yazımıza bakabilirsiniz.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Tescil Zincirini ve Muhasebeyi Biz Yürütüyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Noter sürecinden Handelsregister başvurusuna, Gewerbeanmeldung ve
            vergi numarası sürecinden Transparenzregister kaydına kadar
            kuruluş zincirinin tamamını Koray Akdağ / Sistem Global
            Danışmanlık olarak biz yönetiyoruz. Kuruluştan sonra muhasebe ve
            raporlama hizmetini de biz sağlıyoruz, bu nedenle ayrı bir yerel
            firma aramanıza gerek kalmıyor. Süreç detayı için{" "}
            <Link href="/yurt-disinda-sirket-kurulusu/almanya" className="text-orange-600 underline">
              Almanya şirket kuruluşu hizmet sayfamıza
            </Link>{" "}
            göz atabilir, desteklerden hangilerine uygun olduğunuzu{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              destek uygunluk analizi
            </Link>{" "}
            ile görebilirsiniz.
          </p>
        </div>
      </section>

      {/* 11. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          11. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-lg text-gray-700">
          <li>
            <a href="https://www.handelsregister.de" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Gemeinsames Registerportal der Länder (Handelsregister)
            </a>
          </li>
          <li>
            <a href="https://www.unternehmensregister.de" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Unternehmensregister
            </a>
          </li>
          <li>
            <a href="https://www.transparenzregister.de" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Transparenzregister
            </a>
          </li>
          <li>
            <a href="https://www.elster.de" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              ELSTER (Fragebogen zur steuerlichen Erfassung)
            </a>
          </li>
          <li>
            <a href="https://www.gesetze-im-internet.de/gmbhg/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              GmbH-Gesetz (GmbHG)
            </a>
          </li>
          <li>
            <a href="https://www.gesetze-im-internet.de/ao_1977/__138.html" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Abgabenordnung, § 138 (Anzeigepflichten, steuerliche Erfassung)
            </a>
          </li>
          <li>
            <a href="https://www.ihk.de" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              IHK (Industrie- und Handelskammer)
            </a>
          </li>
          <li>
            <a href="https://www.bundesfinanzministerium.de" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Bundesfinanzministerium
            </a>
          </li>
        </ul>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Bu yazı bilgilendirme amaçlıdır, kişiye özel hukuki veya mali
          danışmanlık niteliği taşımaz. Süre, ücret ve uygulama ayrıntıları
          belediyeye, sicil mahkemesine ve dosyaya göre değişebilir.
        </p>
      </section>

      {/* 12. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          12. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">{f.q}</h3>
              <p className="leading-8 text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Sonuç
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Almanya&apos;da şirket tescili, noter, sicil mahkemesi, belediye,
          vergi dairesi ve oda gibi birbirine bağlı kurumların kayıtlarından
          oluşur. Sıranın doğru kurulması, belgelerin eksiksiz hazırlanması
          ve ELSTER ile vergi kaydının zamanında başlatılması, toplam süreyi
          ve olası sorunları doğrudan belirler. Şirketinizin yapısına göre
          kayıt takvimini birlikte kurmak için{" "}
          <Link href="/yurt-disinda-sirket-kurulusu/almanya" className="text-orange-600 underline">
            Almanya şirket kuruluşu sayfamızı
          </Link>{" "}
          inceleyebilir veya bizimle iletişime geçebilirsiniz.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/almanyada-sirket-nasil-kurulur"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • ALMANYA • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Almanya&apos;da Şirket Nasıl Kurulur? Kuruluş Süreci ve Avantajları</h3>
          </Link>
          <Link
            href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • ALMANYA • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Almanya&apos;da GmbH Kuruluş Maliyeti, Sermaye Şartı ve UG Alternatifi</h3>
          </Link>
          <Link
            href="/blog/almanya-gmbh-sermaye-sarti"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • ALMANYA • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Almanya GmbH Sermaye Şartı</h3>
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </BlogLayout>
  );
}
