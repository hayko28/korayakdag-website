import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "tcmb-karari-oncesi-yatirim-plani"
)!;

export const metadata: Metadata = {
  title: `${meta.title} | Koray Akdağ`,
  description: meta.excerpt,
  alternates: { canonical: `/makaleler/${meta.slug}` },
};

export default function MakalePage() {
  return (
    <MakaleLayout
      title={meta.title}
      tag={meta.tag}
      date={meta.date}
      readTime={meta.readTime}
      slug={meta.slug}
    >
      <p>
        Merkez Bankası 10 Aralık Perşembe saat 14.00&apos;te yılın son
        Para Politikası Kurulu kararını açıklıyor. Oysa üç gün önce,
        3 Aralık&apos;ta yayımlanan Kasım enflasyonu, piyasanın
        beklediğinin tersine bir yöne gitti: yıllık enflasyon ekimdeki
        yüzde 29,77 seviyesinden yüzde 30,08&apos;e yükseldi. Çekirdek
        enflasyon da aylık yüzde 1,04 ile beklenenden sıcak geldi.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        İndirim beklentisi neden sarsıldı
      </h2>
      <p>
        Kasım ayındaki Piyasa Katılımcıları Anketi&apos;ne göre on iki
        kurumdan dokuzu hâlâ yüzde 36&apos;dan yüzde 35&apos;e, yani
        100 baz puanlık bir indirim bekliyor. Ama enflasyonun yeniden
        yükselişe geçmesi, buna Merkez Bankası&apos;nın rezervlerindeki
        düşüş ve haftalık repo ihalelerine ara verilmesi de eklenince,
        faizi yüzde 36&apos;da sabit tutma ihtimali artık masadan
        kalkmış değil. Yani perşembe günü ne çıkacağı, iki hafta
        öncesine göre belirgin biçimde daha belirsiz.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Belirsizlik, bir yatırım kararını erteleme gerekçesine dönüşüyor
      </h2>
      <p>
        Danışmanlık sürecinde sık karşılaşılan bir durum var: yatırım
        kredisi için bankayla görüşen bir KOBİ, imza tarihini
        perşembeye erteliyor. Gerekçe mantıklı görünüyor, faiz bir
        puan düşerse kredi maliyeti azalır. Ama aynı iki gün, devreye
        almayı planladığı üretim hattının veya başlatacağı projenin de
        iki gün geriye kaymasına mal oluyor; bu gecikme üretim, satış
        ve nakit akışı zincirinde katlanarak büyüyebiliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Asıl soru faizin yönü değil
      </h2>
      <p>
        İşin finansman modeli zaten sağlam kurulmuşsa, bir puanlık
        faiz farkı, iki aylık bir ertelemenin yarattığı fırsat
        kaybından hemen hemen her zaman daha küçük çıkıyor. Merkez
        Bankası&apos;nın perşembe günü ne karar vereceğini kimse
        garanti edemez. Ama bir şirketin kendi yatırım takvimini tek
        bir faiz kararına bağlı hale getirmesi, çoğu zaman faizin
        kendisinden daha pahalıya oturan bir tercih.
      </p>
    </MakaleLayout>
  );
}
