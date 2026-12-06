import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Almanya'da Şirket Kurmak İçin Gerekenler ve Şartlar (Türk Vatandaşı, 2026) | Koray Akdağ",
  description:
    "Türk vatandaşı Almanya'da GmbH kurmak ve yönetmek için vize, oturum izni (§21 AufenthG), iş adresi, belge listesi, apostil ve faaliyet izni şartlarını öğrenin. 2026 rehberi.",
  keywords: [
    "almanya'da şirket kurmak için gerekenler",
    "almanya'da şirket kurmak şartları",
    "almanya'da şirket kurmak için gerekli belgeler",
    "türk vatandaşı almanya şirket kurma",
    "geschäftsführer oturum izni",
    "almanya iş adresi",
    "almanya serbest meslek oturum izni",
    "almanya gmbh yabancı ortak",
    "almanya şirket kurmak vize",
  ],
  alternates: {
    canonical: "/blog/almanyada-sirket-kurmak-icin-gerekenler-ve-sartlar",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Almanya'da Şirket Kurmak İçin Gerekenler ve Şartlar: Türk Vatandaşı İçin Vize, Oturum, Adres ve Belgeler (2026)"
      description="Türk vatandaşı Almanya'da GmbH kurabilir mi, yönetebilir mi? İkamet ve vize şartı, oturum izni türleri, geçerli iş adresi, belge listesi, apostil ve faaliyet izni gerekliliği tek rehberde."
      category="YURT DIŞI ŞİRKET • ALMANYA • 2026"
      date="2026"
      readTime="12 Dakika"
      slug="almanyada-sirket-kurmak-icin-gerekenler-ve-sartlar"
      ctaHeading="Almanya'da Şirket Kurmadan Önce Şartlarınızı Birlikte Değerlendirelim"
      ctaText="Kurucu olarak sizin durumunuz, Geschäftsführer planı, iş adresi seçeneği ve belge listesi için kuruluş sürecini ve kuruluş sonrası muhasebeyi baştan sona biz yürütüyoruz. Ayrı bir yerel firma aramanıza gerek kalmaz."
    >
      {/* KISA CEVAP */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Almanya&apos;da şirket kurmak için Türk vatandaşının Almanya&apos;da
          yaşıyor olması şart değildir. Asıl ayrım, şirketi{" "}
          <strong>kurmak</strong> ile Almanya&apos;da fiilen{" "}
          <strong>çalışıp yönetmek</strong> arasındadır. İkincisi oturum izni
          meselesidir. Bu rehber, 2026 itibarıyla resmî kaynaklardaki
          çerçeveyi kurucu gözüyle özetler.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ GmbH&apos;nin kurucu ortağı veya müdürü (Geschäftsführer)
            olmak için kanunda Alman vatandaşlığı ya da Almanya&apos;da
            ikamet şartı aranmaz (GmbHG §6).
          </li>
          <li>
            ✔ Notere gitmek için Türk vatandaşlarının kural olarak Schengen
            vizesi alması gerekir. Vekâletname ile temsil de mümkündür.
          </li>
          <li>
            ✔ Almanya&apos;da yaşayıp şirketi orada bizzat yönetmek ve gelir
            elde etmek için ise serbest meslek/girişimci oturum izni
            (§21 AufenthG) gibi bir izin gündeme gelir.
          </li>
          <li>
            ✔ Şirketin Almanya&apos;da geçerli bir tescilli iş adresi
            (inländische Geschäftsanschrift) olmak zorundadır.
          </li>
          <li>
            ✔ Türkiye&apos;de düzenlenen belgelerde apostil ve yeminli
            tercüme gerekebilir. Noter gerekli formu söyler.
          </li>
          <li>
            ✔ Bazı sektörlerde (zanaat, finans, gıda, taşımacılık vb.)
            ayrıca faaliyet izni veya lisans gerekir.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#ayrim" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Kurmak ile Yönetmek Aynı Şey Değil
          </Link>
          <Link href="#kurucu-mudur" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Türk Vatandaşı Kurucu ve Geschäftsführer Olabilir mi?
          </Link>
          <Link href="#vize-oturum" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Vize ve Oturum İzni Seçenekleri
          </Link>
          <Link href="#adres" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Geçerli İş Adresi Şartı
          </Link>
          <Link href="#belgeler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Belge Listesi, Apostil ve Yeminli Tercüme
          </Link>
          <Link href="#faaliyet-izni" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Faaliyet İzni Gerekir mi?
          </Link>
          <Link href="#surec" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Şartlardan Kuruluşa: Adım Adım Yol Haritası
          </Link>
          <Link href="#turkiye" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Türkiye Tarafı ve Kuruluş Sonrası
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Sık Sorulan Sorular
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            10. Resmî Kaynaklar
          </Link>
        </div>
      </div>

      {/* 1. AYRIM */}
      <section id="ayrim" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Kurmak ile Yönetmek Aynı Şey Değil
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          &quot;Almanya&apos;da şirket kurmak için ne gerekir?&quot; sorusunun
          cevabı, aslında üç ayrı sorunun cevabıdır. Bu üçü karıştırıldığında
          hem gereksiz vize/oturum masrafı hem de yanlış beklenti doğar.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Soru</th>
                <th className="p-5">Kısa Çerçeve</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Şirketin ortağı olabilir miyim?</td>
                <td className="p-5">Evet. Pay sahibi olmak için ikamet veya oturum izni şartı yoktur.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Geschäftsführer olarak atanabilir miyim?</td>
                <td className="p-5">Kanun, ikameti ve uyruğu şart koşmaz (GmbHG §6). Sicil mahkemesi uygulaması için kuruluş sürecinde teyit edilmelidir.</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Almanya&apos;da yaşayıp orada fiilen çalışabilir miyim?</td>
                <td className="p-5">Bu, göç hukukunun alanıdır. Uygun bir oturum izni (ör. §21 AufenthG) gerekir.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-lg leading-9 text-gray-700">
          Kuruluşun maliyeti ve sermaye mekaniği için ayrı yazılarımız var:{" "}
          <Link href="/blog/almanyada-gmbh-kurulus-maliyeti-ug-alternatifi" className="text-orange-600 underline">
            Almanya&apos;da GmbH Kuruluş Maliyeti, Sermaye Şartı ve UG Alternatifi
          </Link>{" "}
          ve genel süreç için{" "}
          <Link href="/blog/almanyada-sirket-nasil-kurulur" className="text-orange-600 underline">
            Almanya&apos;da Şirket Nasıl Kurulur?
          </Link>{" "}
          Bu yazı yalnızca <strong>kurucunun kişisel şartlarına</strong>{" "}
          odaklanır.
        </p>
      </section>

      {/* 2. KURUCU / MÜDÜR */}
      <section id="kurucu-mudur" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Türk Vatandaşı Kurucu ve Geschäftsführer Olabilir mi?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Alman Limited Şirketler Kanunu (GmbHG) §6, müdür olabilecek kişileri
          düzenler. Uyruk veya ikamet yeri bir şart olarak sayılmaz. Müdür
          gerçek kişi, tam ehliyetli olmalı ve kanundaki engel hallerine
          girmemelidir.
        </p>
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-green-700">
            ✅ Müdür Olmaya Engel Olmayan Durumlar
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-green-600">
            <li>Türk vatandaşı olmak (Alman veya AB vatandaşlığı şart değildir).</li>
            <li>Almanya dışında yaşamak.</li>
            <li>Aynı anda hem tek ortak hem tek müdür olmak (tek kişilik GmbH mümkündür).</li>
          </ul>
        </div>
        <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-red-700">
            ⚠ Müdür Olmaya Engel Olan Durumlar
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-red-600">
            <li>Tam ehliyetli olmamak veya kısıtlanmış (vesayet altında) olmak.</li>
            <li>Kanunda sayılan belirli suçlardan (ör. iflas suçları, bazı mali ve ekonomik suçlar) mahkûmiyet. Engel süresi §6 GmbHG&apos;de düzenlenmiştir.</li>
            <li>Mahkeme kararıyla meslek veya faaliyet yasağı bulunması.</li>
          </ul>
        </div>
        <p className="mt-8 text-lg leading-9 text-gray-700">
          Müdür, kuruluş başvurusunda sabıka bakımından kendi sorumluluğunda
          beyan verir (Versicherung). Yurt dışında alınan mahkûmiyetler de bu
          beyana dahildir. Yani Türkiye&apos;deki bir mahkûmiyet geçmişi
          varsa, bunun kanundaki engelle karşılaştırılması gerekir.
        </p>

        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠ Karıştırmayın: &quot;Müdür Olabilmek&quot; ile &quot;Almanya&apos;da Çalışabilmek&quot;
          </h3>
          <p className="leading-8 text-gray-700">
            Sicil kaydında Türkiye&apos;de yaşayan bir kişinin müdür olarak
            görünmesi mümkündür. Ancak aynı kişi Almanya&apos;da yaşayıp
            şirketi orada bizzat yönetmeye ve maaş/kâr almaya başladığında
            ayrıca bir <strong>oturum izni ve çalışma/girişimcilik izni</strong>{" "}
            sorusu doğar. Sicil kaydının olması, kişinin Almanya&apos;da
            yaşama ve çalışma hakkı olduğu anlamına gelmez. Ayrıca Almanya&apos;da
            ikameti olmayan üçüncü ülke vatandaşı müdürlerin tesciline ilişkin
            mahkeme uygulamasında farklı görüşler bulunduğundan, mümkünse
            başvuru öncesinde bu noktanın netleştirilmesi gerekir.
          </p>
        </div>
      </section>

      {/* 3. VİZE VE OTURUM */}
      <section id="vize-oturum" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Vize ve Oturum İzni Seçenekleri
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kurucunun durumuna göre üç senaryo ortaya çıkar. Her senaryoda
          bireysel göç hukuku değerlendirmesi gerekir. Aşağıdaki tablo genel
          bir çerçeve sunar, kişiye özel hüküm niteliği taşımaz.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Senaryo</th>
                <th className="p-5">Genel Çerçeve</th>
                <th className="p-5">Ne Gerekebilir?</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">A. Türkiye&apos;den yönetim, Almanya&apos;ya sadece noter/banka için gelme</td>
                <td className="p-5">Kısa süreli ziyaret</td>
                <td className="p-5">Türk vatandaşları için kural olarak Schengen vizesi. Vekâletname ile temsil alternatifi.</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">B. Almanya&apos;ya taşınıp şirketi orada yönetme</td>
                <td className="p-5">Girişimci/serbest meslek oturumu</td>
                <td className="p-5">Ulusal vize ve oturum izni, §21 AufenthG kapsamında</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">C. Zaten Almanya&apos;da başka bir oturum izni ile yaşıyor</td>
                <td className="p-5">Mevcut iznin kapsamı</td>
                <td className="p-5">İznin serbest meslek/çalışma izni verip vermediği yabancılar dairesinden teyit edilmelidir</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mt-14 mb-5 text-2xl font-bold text-[#071A2F]">
          3.1. §21 AufenthG: Serbest Meslek ve Girişimci Oturum İzni
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Oturum Kanunu&apos;nun (AufenthG) 21. maddesi, üçüncü ülke
          vatandaşlarına bağımsız bir faaliyet için oturum izni verilmesini
          düzenler. Resmî kaynaklardaki temel çerçeve şöyledir:
        </p>
        <ul className="ml-6 list-disc space-y-4 text-gray-700">
          <li>
            <strong>Ekonomik çıkar veya bölgesel ihtiyaç:</strong> Faaliyetin
            Almanya ekonomisi açısından bir çıkar veya bölgesel ihtiyaç
            taşıması beklenir.
          </li>
          <li>
            <strong>Ekonomiye olumlu etki:</strong> Faaliyetin, örneğin
            istihdam yaratarak veya pazar fırsatlarını artırarak olumlu etki
            doğurması beklenir.
          </li>
          <li>
            <strong>Finansmanın güvence altında olması:</strong> Faaliyetin
            öz sermaye veya kredi taahhüdü ile finanse edilmiş olması gerekir.
          </li>
          <li>
            <strong>Serbest meslekler:</strong> Serbest meslek faaliyetlerinde
            (ör. mühendis, danışman, doktor gibi liberal meslekler) &quot;ekonomik
            çıkar/bölgesel ihtiyaç&quot; şartı aranmaz, finansman ve diğer genel
            şartlar yine incelenir (§21 Abs. 5).
          </li>
        </ul>
        <p className="mt-6 leading-8 text-gray-700">
          Dikkat edilecek nokta: Başvuru ilgili yabancılar dairesi (Ausländerbehörde)
          ve Almanya&apos;nın yurt dışı temsilciliği üzerinden yürür ve
          değerlendirmede genellikle iş planı, finansman kanıtı ve ilgili
          meslek/sanayi odası (IHK) görüşü yer alır. Eski uygulamadaki sabit
          rakam eşikleri (ör. belirli yatırım tutarı ve istihdam sayısı) artık
          kesin kural olarak kabul edilmemelidir. Güncel şartlar için
          Make it in Germany portalı ve yetkili yabancılar dairesi esas alınmalıdır.
        </p>

        <h3 className="mt-14 mb-5 text-2xl font-bold text-[#071A2F]">
          3.2. Türk Vatandaşlarına Özgü Bir Not: Ankara Anlaşması
        </h3>
        <p className="leading-8 text-gray-700">
          Türkiye ile AB arasındaki ortaklık hukuku (Ankara Anlaşması ve Katma
          Protokol&apos;deki &quot;standstill&quot; hükümleri), bazı Türk
          vatandaşları için serbest meslek faaliyetlerinde daha lehte
          koşullar doğurabilmektedir. Bu bireysel bir değerlendirme gerektirir
          ve her başvuruda geçerli değildir. Bu yüzden kendi durumunuz için
          göç hukuku konusunda yetkili bir uzmandan görüş alınması önerilir.
        </p>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Uygulamada en sık gözden kaçan nokta, şirket kuruluşu ile oturum
            izni başvurusunun birbirine bağlı olmasıdır. Yabancılar dairesi
            genellikle iş planını, şirketin finansmanını ve faaliyetin ne
            olduğunu görmek ister. Bu nedenle kuruluş sırasında hazırlanan
            ana sözleşme (faaliyet konusu), sermaye yapısı ve iş planı
            birbiriyle tutarlı olmalıdır. Faaliyet konusu geniş yazılmış bir
            şirket ile iş planındaki dar faaliyet arasındaki tutarsızlık,
            sonraki başvuruda soru işareti yaratabilir.
          </p>
        </div>
      </section>

      {/* 4. İŞ ADRESİ */}
      <section id="adres" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Geçerli İş Adresi Şartı
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          GmbH&apos;nin tescil başvurusunda <strong>Almanya&apos;da geçerli bir
          iş adresi</strong> (inländische Geschäftsanschrift) bildirilmesi
          gerekir (GmbHG §8). Bu adres ticaret sicilinde yer alır ve resmî
          tebligatlar bu adrese yapılır. İsterseniz ayrıca adrese bir
          &quot;alıcı yetkili kişi&quot; (empfangsberechtigte Person) bildirilebilir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Adres Türü</th>
                <th className="p-5">Ne Zaman Uygun?</th>
                <th className="p-5">Dikkat</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kiralık ofis / ortak çalışma alanı</td>
                <td className="p-5">Fiilen Almanya&apos;da faaliyet ve personel planlayanlar</td>
                <td className="p-5">Kira sözleşmesi, ofis kullanımı ve sözleşme süresi</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Sanal ofis / tescil adresi hizmeti</td>
                <td className="p-5">Yönetimi dışarıdan yapılan, tebligat alma amaçlı yapılar</td>
                <td className="p-5">Adresin gerçekten tebligat kabul edebilmesi ve gelen posta akışı</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Ortak/yöneticinin konutu</td>
                <td className="p-5">Almanya&apos;da ikamet eden kurucular</td>
                <td className="p-5">Konut kira sözleşmesinde iş amaçlı kullanım izni</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-lg leading-9 text-gray-700">
          Adres seçimi yalnızca bir tescil formalitesi değildir. Şirketin
          fiilî yönetim merkezi, vergi mükellefiyetini ve Gewerbesteuer
          belediyesini belirleyebilir. Adres hangi şehirdeyse o belediyenin
          Hebesatz oranı uygulanır. Vergi tarafını{" "}
          <Link href="/blog/almanyada-sahis-sirketi-mi-gmbh-mi-vergi-oranlari" className="text-orange-600 underline">
            Almanya&apos;da Şahıs Şirketi mi GmbH mi, Vergi Oranları
          </Link>{" "}
          yazımızda ayrıca ele aldık.
        </p>
      </section>

      {/* 5. BELGELER */}
      <section id="belgeler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Belge Listesi, Apostil ve Yeminli Tercüme
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Hangi belgenin gerekeceği, kurucunun şahıs mı yoksa şirket mi
          olduğuna ve noterin talebine göre değişir. Aşağıdaki liste kurucu
          odaklı genel bir kontrol listesidir.
        </p>
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-green-700">
            ✅ Gerçek Kişi Kurucu İçin Genel Belge Listesi
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-green-600">
            <li><strong>Geçerli pasaport:</strong> Noter kimlik tespiti için zorunludur.</li>
            <li><strong>Adres bilgisi:</strong> Kurucunun ikametgâh adresi (kimlik bilgileriyle uyumlu).</li>
            <li><strong>Ana sözleşme taslağı:</strong> Unvan, faaliyet konusu, sermaye payları ve yönetim yapısı.</li>
            <li><strong>Müdür bilgileri ve beyanı:</strong> Müdür olmaya engel hal bulunmadığına dair beyan.</li>
            <li><strong>Şirket iş adresi bilgisi:</strong> Tescil edilecek Alman adresi.</li>
            <li><strong>Sermaye yatırım belgesi:</strong> Alman bankasındaki şirket hesabına yatırılan tutarın kanıtı.</li>
            <li><strong>Gerçek faydalanıcı bilgileri:</strong> Kara para aklamayı önleme mevzuatı kapsamında şeffaflık sicili (Transparenzregister) için gereklidir.</li>
            <li><strong>Vekâletname (gerekirse):</strong> Noterde bizzat bulunamıyorsa, kurulum için yetkili kişiye verilecek vekâlet.</li>
          </ul>
        </div>
        <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-green-700">
            ✅ Tüzel Kişi (Türk Şirketi) Ortak İse Ek Belgeler
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-green-600">
            <li>Ticaret sicil gazetesi veya güncel sicil kaydı örneği.</li>
            <li>İmza sirküleri ve yetkili temsilcileri gösteren belgeler.</li>
            <li>Ortaklık kararı veya yönetim kurulu kararı (Almanya&apos;da şirket kurma ve pay alma yetkisi).</li>
            <li>Ortaklık/pay yapısını gösteren belge (gerçek faydalanıcı tespiti için).</li>
          </ul>
        </div>

        <h3 className="mt-14 mb-5 text-2xl font-bold text-[#071A2F]">
          5.1. Apostil ve Yeminli Tercüme
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Türkiye ve Almanya, yabancı resmî belgelerin tasdikini sadeleştiren
          Lahey Apostil Sözleşmesi&apos;ne taraftır. Bu nedenle Türkiye&apos;de
          düzenlenen resmî belgelerde genellikle büyükelçilik tasdiki yerine{" "}
          <strong>apostil şerhi</strong> yeterli olur. Hangi belgelerde
          apostil istendiği ve tercümenin kimin tarafından yapılması
          gerektiği, işlemi yapan Alman noter ve sicil mahkemesiyle teyit
          edilmelidir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Belge</th>
                <th className="p-5">Apostil</th>
                <th className="p-5">Tercüme</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Türk şirket sicil kaydı / imza sirküleri</td>
                <td className="p-5">Genellikle gerekir</td>
                <td className="p-5">Almanca yeminli tercüme istenebilir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Türkiye&apos;de noter onaylı vekâletname</td>
                <td className="p-5">Genellikle gerekir</td>
                <td className="p-5">Almanca tercüme (noterin talebine göre)</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Pasaport</td>
                <td className="p-5">Genellikle gerekmez</td>
                <td className="p-5">Genellikle gerekmez (Latin harfli)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠ Dikkat: Online Kuruluş Her Zaman Seçenek Değildir
          </h3>
          <p className="leading-8 text-gray-700">
            Almanya&apos;da 1 Ağustos 2022&apos;den itibaren GmbH ve UG&apos;nin
            noter huzurunda görüntülü iletişimle (online) kurulması mümkündür.
            Ancak kimlik doğrulama adımı, resmî kaynaklarda elektronik kimlik
            veya elektronik oturum kartı gibi yöntemlere dayanır. Elektronik
            kimlik aracı olmayan bir Türk vatandaşı için bu yol her zaman
            açık olmayabilir. Bu durumda klasik yöntem, yani noterde bizzat
            veya vekâletnameyle imza, devreye girer. Noter ve ilgili kurumların
            güncel usulü teyit edilmelidir.
          </p>
        </div>
      </section>

      {/* 6. FAALİYET İZNİ */}
      <section id="faaliyet-izni" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Faaliyet İzni Gerekir mi?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Almanya&apos;da şirketi tescil ettirmek, her faaliyete otomatik
          izin vermez. Genel ticari faaliyet için Gewerbeamt&apos;a işletme
          bildirimi (Gewerbeanmeldung) yeterlidir. Ancak bazı alanlar ayrıca
          izin, lisans veya yeterlilik belgesi ister.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Faaliyet Alanı</th>
                <th className="p-5">Genel Durum</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Genel ticaret, yazılım, danışmanlık</td>
                <td className="p-5">Genellikle sadece Gewerbeanmeldung</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Zanaat (Handwerk) işleri</td>
                <td className="p-5">Bazı zanaat dallarında usta belgesi veya eşdeğeri, esnaf sicili kaydı</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Finans ve ödeme hizmetleri</td>
                <td className="p-5">BaFin izni gerekebilir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Gayrimenkul aracılığı, gastronomi, taşımacılık</td>
                <td className="p-5">Faaliyete özel izin veya belge gerekebilir</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Serbest meslekler (hukuk, mali müşavirlik, sağlık vb.)</td>
                <td className="p-5">Meslek kuruluşu kaydı ve mesleki yeterlilik koşulları</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-lg leading-9 text-gray-700">
          Tescil adımının ayrıntısı için{" "}
          <Link href="/blog/almanyada-sirket-tescili-ticaret-sicili-handelsregister" className="text-orange-600 underline">
            Almanya&apos;da Şirket Tescili ve Ticaret Sicili (Handelsregister)
          </Link>{" "}
          yazımıza, sermaye mekaniği için{" "}
          <Link href="/blog/almanya-gmbh-sermaye-sarti" className="text-orange-600 underline">
            Almanya GmbH Sermaye Şartı
          </Link>{" "}
          yazımıza bakabilirsiniz.
        </p>
      </section>

      {/* 7. YOL HARİTASI */}
      <section id="surec" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Şartlardan Kuruluşa: Adım Adım Yol Haritası
        </h2>
        <div className="grid gap-5 md:grid-cols-5">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Rolleri Belirleyin: Ortak, Müdür, Yönetim Yeri</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">Vize / Oturum Yolunu Netleştirin</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">İş Adresini ve Banka Hesabını Hazırlayın</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">Belgeleri, Apostil ve Tercümeleri Tamamlayın</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">5</div>
            <h3 className="text-lg font-bold">Noter, Handelsregister, Vergi ve Gewerbeamt</h3>
          </div>
        </div>
        <p className="mt-10 text-lg leading-9 text-gray-700">
          Bu sıralamanın nedeni şudur: Ana sözleşme ve iş adresi, noter
          aşamasında kesinleşir. Müdürün Almanya&apos;da yaşayıp
          yaşamayacağı ise hem göç hem vergi hem de sosyal güvenlik
          planlamasını etkiler. Bu yüzden rol dağılımı noterden önce
          kararlaştırılmalıdır.
        </p>
      </section>

      {/* 8. TÜRKİYE */}
      <section id="turkiye" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Türkiye Tarafı ve Kuruluş Sonrası
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Türkiye&apos;de yerleşik bir kişi veya şirket olarak Almanya&apos;da
          şirket kurduğunuzda Türkiye tarafında da yurt dışı yatırım bildirimi
          ve vergisel değerlendirme (ÇVÖA, kazanç beyanı) gündeme gelir. Bu
          yükümlülüklerin ayrıntısı için{" "}
          <Link href="/blog/almanyada-sirket-nasil-kurulur" className="text-orange-600 underline">
            Almanya&apos;da Şirket Nasıl Kurulur?
          </Link>{" "}
          rehberimizin Türkiye bölümüne bakabilirsiniz.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Kuruluşu da, Sonrasındaki Muhasebeyi de Biz Yürütüyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Almanya&apos;da şirket kuruluşunu, belge listesinin hazırlanmasından
            noter ve Handelsregister sürecine kadar bizzat Koray Akdağ /
            Sistem Global Danışmanlık olarak yürütüyoruz. Kuruluş sonrası
            muhasebe ve raporlama da aynı ekipte kalır, ayrı bir yerel firma
            aramanıza gerek yoktur. Kendi durumunuzda (ortak, müdür, yönetim
            yeri, iş adresi) hangi yapının uygun olduğunu birlikte
            değerlendirelim.{" "}
            <Link href="/yurt-disinda-sirket-kurulusu/almanya" className="text-orange-600 underline">
              Almanya şirket kuruluş hizmet sayfamızı inceleyebilir
            </Link>{" "}
            veya{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              doğrudan iletişime geçebilirsiniz.
            </Link>
          </p>
        </div>
        <p className="mt-8 text-sm leading-7 text-gray-600">
          Not: Bu yazı genel bilgilendirme amaçlıdır. Oturum izni ve vize
          konularında kişiye özel hukuki veya göç hukuku görüşü niteliği
          taşımaz. Bu alanlarda yetkili makamların güncel açıklamaları esas
          alınmalıdır.
        </p>
      </section>

      {/* 9. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Türk vatandaşı Almanya&apos;da şirket kurabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. GmbH kuruluşunda ortak olmak için Alman veya AB
              vatandaşlığı ya da Almanya&apos;da ikamet şartı yoktur. Şirketin
              Almanya&apos;da geçerli bir iş adresi, ana sözleşmesi, sermayesi
              ve noter ile sicil işlemleri tamamlanmalıdır. Kuruluş ile
              Almanya&apos;da yaşayıp çalışma hakkı ise ayrı konulardır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Almanya&apos;da şirket kurmak için oturum izni gerekir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Kuruluş ve tescil için kanunda oturum izni şartı aranmaz. Ancak
              Almanya&apos;da yaşayıp şirkette bizzat çalışmak veya serbest
              meslek faaliyeti yürütmek için uygun bir oturum izni (ör. §21
              AufenthG) gerekir. Hangi iznin uygun olduğu kişinin durumuna
              göre yabancılar dairesi ve temsilcilik tarafından belirlenir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Geschäftsführer Almanya&apos;da yaşamak zorunda mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Kanunda ikamet şartı yoktur (GmbHG §6). Ancak üçüncü ülke
              vatandaşı bir müdürün yurt dışında ikamet etmesi halinde sicil
              mahkemelerinin uygulamasında farklı yaklaşımlar bulunabileceği
              kaynaklarda belirtilmektedir. Bu nedenle uygulama öncesinde
              teyit edilmesi önerilir. Ayrıca Almanya&apos;da yönetilen bir
              şirketin vergi ve sosyal güvenlik sonuçları ayrıca
              değerlendirilmelidir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Almanya&apos;da sanal ofis adresiyle şirket kurulabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Kanun, Almanya&apos;da geçerli bir iş adresi bildirilmesini
              ister. Adresin tebligat kabul edebilir nitelikte olması
              gerekir. Sanal ofis hizmetleri bu amaçla kullanılabilir, ancak
              şirketin fiilî yönetim yeri ve vergi mükellefiyeti ayrıca
              değerlendirilmelidir. Sadece adres bulmak, faaliyeti
              Almanya&apos;da yürütme gerekliliklerini ortadan kaldırmaz.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Türkiye&apos;den belgeler için apostil gerekli mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Türkiye ve Almanya Lahey Apostil Sözleşmesi&apos;ne taraf
              olduğundan, Türkiye&apos;de düzenlenen resmî belgelerde genellikle
              apostil yeterlidir. Hangi belgede apostil ve yeminli Almanca
              tercüme isteneceği noter ve sicil mahkemesinin talebine göre
              değişir. Önceden teyit etmek gereksiz masrafı önler.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Almanya&apos;ya şirket kurmak için gitmek istersem hangi vize gerekir?
            </h3>
            <p className="leading-8 text-gray-700">
              Noter, banka veya iş görüşmeleri gibi kısa süreli ziyaretler için
              Türk vatandaşlarının kural olarak Schengen vizesi alması
              gerekir. Almanya&apos;da kalıcı olarak yaşayıp şirketi yönetmek
              için ise ulusal vize ve oturum izni süreci devreye girer.
              Güncel koşullar Auswärtiges Amt ve Almanya&apos;nın Türkiye&apos;deki
              temsilcilikleri tarafından yayımlanır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Her sektörde faaliyet izni gerekir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Genel ticaret, yazılım ve danışmanlık gibi alanlarda
              genellikle Gewerbeanmeldung yeterlidir. Zanaat, finans, gıda,
              taşımacılık ve serbest meslekler gibi düzenlemeli alanlarda ek
              izin, lisans veya yeterlilik gerekebilir.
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
          Türk vatandaşı için Almanya&apos;da şirket kurmanın önündeki en
          büyük engel, çoğu zaman sanıldığı gibi bir &quot;izin&quot; değil, rollerin
          doğru kurgulanmamasıdır. Ortak olmak, müdür olmak, Almanya&apos;ya
          gidip noterde imza atmak ve Almanya&apos;da yaşayıp çalışmak ayrı
          başlıklardır ve her birinin şartı farklıdır. Adres, belge ve
          faaliyet izni kalemlerini baştan doğru planlayan bir kuruluş, hem
          sicil işlemini hem sonraki vergi ve muhasebe sürecini kolaylaştırır.
        </p>
      </section>

      {/* RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Resmî Kaynaklar
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Bu yazıdaki bilgiler aşağıdaki birincil ve resmî kaynaklarla
          doğrulanmıştır. Kararınızı vermeden önce ilgili sayfaları kontrol
          etmenizi öneririz.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700">
          <li>
            <a href="https://www.gesetze-im-internet.de/gmbhg/__6.html" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              GmbHG §6 (Geschäftsführer), gesetze-im-internet.de
            </a>
          </li>
          <li>
            <a href="https://www.gesetze-im-internet.de/gmbhg/__8.html" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              GmbHG §8 (Anmeldung, inländische Geschäftsanschrift), gesetze-im-internet.de
            </a>
          </li>
          <li>
            <a href="https://www.gesetze-im-internet.de/aufenthg_2004/__21.html" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              AufenthG §21 (Selbständige Tätigkeit), gesetze-im-internet.de
            </a>
          </li>
          <li>
            <a href="https://www.make-it-in-germany.com/de/visum-aufenthalt/arten/selbststaendigkeit/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Make it in Germany: Visum zur Selbständigkeit
            </a>
          </li>
          <li>
            <a href="https://www.ihk.de/berlin/service-und-beratung/existenzgruendung/-21-aufenthg-antragstellung-4335022" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              IHK Berlin: §21 AufenthG Antragstellung
            </a>
          </li>
          <li>
            <a href="https://www.ihk.de/karlsruhe/fachthemen/recht/gesellschaftsrecht-handelsrecht/gesellschaftsrecht/online-gruendung-gmbh-5592706" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              IHK Karlsruhe: Online-Gründung GmbH/UG
            </a>
          </li>
          <li>
            <a href="https://www.auswaertiges-amt.de/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Auswärtiges Amt (Visa ve giriş bilgileri)
            </a>
          </li>
          <li>
            <a href="https://ankara.diplo.de/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Almanya&apos;nın Ankara Büyükelçiliği (vize ve oturum başvuruları)
            </a>
          </li>
          <li>
            <a href="https://www.bamf.de/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              BAMF (Bundesamt für Migration und Flüchtlinge)
            </a>
          </li>
          <li>
            <a href="https://www.handelsregister.de/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Handelsregister (resmî ticaret sicili portalı)
            </a>
          </li>
        </ul>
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
            mainEntity: [
              {
                "@type": "Question",
                name: "Türk vatandaşı Almanya'da şirket kurabilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet. GmbH kuruluşunda ortak olmak için Alman veya AB vatandaşlığı ya da Almanya'da ikamet şartı yoktur. Şirketin Almanya'da geçerli bir iş adresi, ana sözleşmesi, sermayesi ve noter ile sicil işlemleri tamamlanmalıdır. Kuruluş ile Almanya'da yaşayıp çalışma hakkı ise ayrı konulardır.",
                },
              },
              {
                "@type": "Question",
                name: "Almanya'da şirket kurmak için oturum izni gerekir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kuruluş ve tescil için kanunda oturum izni şartı aranmaz. Ancak Almanya'da yaşayıp şirkette bizzat çalışmak veya serbest meslek faaliyeti yürütmek için uygun bir oturum izni (ör. §21 AufenthG) gerekir. Hangi iznin uygun olduğu kişinin durumuna göre yabancılar dairesi ve temsilcilik tarafından belirlenir.",
                },
              },
              {
                "@type": "Question",
                name: "Geschäftsführer Almanya'da yaşamak zorunda mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kanunda ikamet şartı yoktur (GmbHG §6). Ancak üçüncü ülke vatandaşı bir müdürün yurt dışında ikamet etmesi halinde sicil mahkemelerinin uygulamasında farklı yaklaşımlar bulunabileceği kaynaklarda belirtilmektedir. Bu nedenle uygulama öncesinde teyit edilmesi önerilir. Ayrıca Almanya'da yönetilen bir şirketin vergi ve sosyal güvenlik sonuçları ayrıca değerlendirilmelidir.",
                },
              },
              {
                "@type": "Question",
                name: "Almanya'da sanal ofis adresiyle şirket kurulabilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kanun, Almanya'da geçerli bir iş adresi bildirilmesini ister. Adresin tebligat kabul edebilir nitelikte olması gerekir. Sanal ofis hizmetleri bu amaçla kullanılabilir, ancak şirketin fiilî yönetim yeri ve vergi mükellefiyeti ayrıca değerlendirilmelidir. Sadece adres bulmak, faaliyeti Almanya'da yürütme gerekliliklerini ortadan kaldırmaz.",
                },
              },
              {
                "@type": "Question",
                name: "Türkiye'den belgeler için apostil gerekli mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Türkiye ve Almanya Lahey Apostil Sözleşmesi'ne taraf olduğundan, Türkiye'de düzenlenen resmî belgelerde genellikle apostil yeterlidir. Hangi belgede apostil ve yeminli Almanca tercüme isteneceği noter ve sicil mahkemesinin talebine göre değişir. Önceden teyit etmek gereksiz masrafı önler.",
                },
              },
              {
                "@type": "Question",
                name: "Almanya'ya şirket kurmak için gitmek istersem hangi vize gerekir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Noter, banka veya iş görüşmeleri gibi kısa süreli ziyaretler için Türk vatandaşlarının kural olarak Schengen vizesi alması gerekir. Almanya'da kalıcı olarak yaşayıp şirketi yönetmek için ise ulusal vize ve oturum izni süreci devreye girer. Güncel koşullar Auswärtiges Amt ve Almanya'nın Türkiye'deki temsilcilikleri tarafından yayımlanır.",
                },
              },
              {
                "@type": "Question",
                name: "Her sektörde faaliyet izni gerekir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Genel ticaret, yazılım ve danışmanlık gibi alanlarda genellikle Gewerbeanmeldung yeterlidir. Zanaat, finans, gıda, taşımacılık ve serbest meslekler gibi düzenlemeli alanlarda ek izin, lisans veya yeterlilik gerekebilir.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
