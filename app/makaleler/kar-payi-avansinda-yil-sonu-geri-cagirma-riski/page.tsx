import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "kar-payi-avansinda-yil-sonu-geri-cagirma-riski"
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
        Kasım ayının sonunda bir aile şirketinin yönetim kurulu,
        ortaklarına kâr payı avansı dağıtma kararı aldı. Yılın ilk
        dokuz ayı güçlü geçmişti, ortaklardan biri yeni bir yatırım
        için nakde ihtiyaç duyuyordu. Muhasebeci ara dönem tabloyu
        çıkardı, yönetim kurulu imzaladı, ödeme üç gün içinde hesaba
        geçti. Soru ödemeden sonra geldi: bu para kalıcı mı, yoksa
        yıl kapandığında geri istenebilir mi?
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Borsadaki örnekler aynı mekanizmayı kullanıyor
      </h2>
      <p>
        OPET Petrolcülük, 6 Mart&apos;taki genel kurulda aldığı yetkiyle
        Kasım ayında ortaklarına 1 milyar TL kâr payı avansı ödedi;
        kaynak yılın ilk dokuz aylık kârıydı. Osmanlı Yatırım da 6
        Kasım&apos;da aldığı kararla aynı döneme dayanan 20 milyon TL
        brüt avans dağıttı. Halka açık olmayan bir anonim ya da
        limited şirket için de yol aynı: önce genel kurul yönetim
        kuruluna avans dağıtma yetkisi verir, yönetim kurulu bu
        yetkiye dayanarak karar alır, ardından ara dönem finansal
        tablolar hazırlanır. Dağıtılacak tutarın bir sınırı var:
        geçmiş yıl zararları ve yasal yedek akçeler düşüldükten sonra
        kalan dönem kârının yarısını aşamaz.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Gözden kaçan şart: yıl sonu hesaplaşması
      </h2>
      <p>
        Avans, adının da gösterdiği gibi geçici bir ödeme. Yıl
        kapandığında şirketin gerçekleşen kârı, Kasım&apos;da esas
        alınan ara dönem kârından düşük çıkarsa veya şirket zararla
        kapanırsa, fazla ödenen tutar ortaktan geri istenir. Bu
        hesaplaşma soyut bir ihtimal değil; ertesi yılın Mart
        ayındaki kurumlar ve gelir vergisi beyannameleri tam yıl
        sonucuna göre yeniden kurulduğunda otomatik olarak masaya
        gelir. Halka açık şirketlerde bu fark genelde kurumsal bir
        muhasebe kaydıyla kapanır; kapalı bir aile şirketinde ise
        parayı çekip harcamış olan ortak için gerçek bir nakit
        sorununa dönüşebilir.
      </p>

      <p>
        Avans dağıtım kararı imzalanmadan önce sorulması gereken soru,
        &quot;bu dönem ne kadar kâr ettik&quot; değil, &quot;yıl
        kapandığında bu kâr aynı kalır mı&quot;. Aradaki fark, Kasım
        ayında alınan bir nakdi, bir sonraki yılın Mart ayında geri
        ödenmesi gereken bir borca çevirebiliyor.
      </p>
    </MakaleLayout>
  );
}
