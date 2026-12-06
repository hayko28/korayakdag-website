import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "savunma-havacilik-ihracati-yuzde-66-artis"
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
        Ticaret Bakanlığı&apos;nın açıkladığı Kasım 2026 dış ticaret
        verilerinde, Türkiye&apos;nin toplam mal ihracatı bir önceki yılın
        aynı ayına göre yüzde 9,1 arttı; bu, Cumhuriyet tarihinin en yüksek
        kasım rakamı oldu. Son 12 aylık toplam ihracat ise 287,7 milyar
        dolara ulaşarak ayrı bir rekor kırdı. Ama tablonun içinde, genel
        ortalamanın çok üzerinde duran tek bir satır var: savunma ve
        havacılık sektörünün ihracatı aynı ayda yüzde 66, son 12 ayda ise
        yüzde 41 büyüdü.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Aradaki fark bir tesadüf değil
      </h2>
      <p>
        Genel ihracattaki yüzde 9,1&apos;lik artış da güçlü bir performans,
        ama savunma ve havacılık sektörünün büyümesi bunun yedi katına
        yakın. Bu sektörde bir ürünün ihracata hazır hale gelmesi, tekstil
        veya gıda gibi hızlı dönen sektörlerin aksine, genelde yıllar
        süren bir süreçten geçiyor: önce Ar-Ge, ardından uzun test ve
        sertifikasyon aşamaları, en sonunda da alıcı ülkenin güvenini
        kazanmak. Bugün görülen yüzde 66&apos;lık sıçrama, kısa vadede
        hiçbir getirisi görünmeyen bu yatırımların, yıllar sonra birikerek
        ortaya çıkan karşılığı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Hız ile derinlik arasındaki tercih
      </h2>
      <p>
        Bir KOBİ&apos;nin yönetim kurulu toplantısında da benzer bir
        tercih sık karşılaşılan bir konu: kaynağı, bu yıl hemen satış
        getirecek, rekabetin yoğun olduğu bir pazara mı yönlendirmeli,
        yoksa bugün hiçbir gelir sağlamayan ama birkaç yıl içinde
        rakibi az, giriş bariyeri yüksek bir niş alana mı? Birinci tercih
        genelde yönetim kurulunda daha kolay savunuluyor, çünkü sonucu
        aynı yıl görülüyor. İkinci tercihin karşılığı ise sabır istiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Rakamlar, yıllar önce karar verenlere ait
      </h2>
      <p>
        Kasım ayının rakamları, bu ikilemde ikinci yolu yıllar önce
        seçmiş olan şirket ve kurumlara ait bir sonuç. Bugün bir niş alana
        yatırım yapmaya başlayan bir işletme için bu ayın verisi, aynı
        zamanda beş yıl sonra kimin o alanda lider konumda olacağına dair
        erken bir ipucu.
      </p>
    </MakaleLayout>
  );
}
