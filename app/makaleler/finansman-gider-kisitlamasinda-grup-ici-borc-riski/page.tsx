import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "finansman-gider-kisitlamasinda-grup-ici-borc-riski"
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
        Ortağından borç alan bir şirketin muhasebecisi, genellikle tek bir
        rakama bakar: bu borç özkaynağın 3 katını geçiyor mu? Geçmiyorsa
        örtülü sermaye sınırı aşılmamış demektir ve dosya kapanır. Ama bu
        rahatlama çoğu zaman erken; 3 kat sınırı sadece ortaktan veya
        ortakla ilişkili kişilerden gelen borcu ilgilendiriyor, şirketin
        toplam borç yapısını değil.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        İkinci bir sınır, farklı bir hesapla devreye giriyor
      </h2>
      <p>
        Finansman gider kısıtlaması, örtülü sermayeden tamamen ayrı bir
        madde. Burada karşılaştırılan sadece ortaktan gelen borç değil,
        banka kredisi, tedarikçiye olan vadeli borç, kur farkı doğuran
        döviz yükümlülükleri ve grup şirketlerinden alınan krediler, hepsi
        bir araya toplanıyor. Bu toplam yabancı kaynak, özkaynağın 3
        katıyla değil, sadece 1 katıyla karşılaştırılıyor. Bir şirket
        birinci testi rahatlıkla geçerken, aynı anda ikinci sınırı
        aşabiliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Sonuç, dönem sonunda matraha geri dönüyor
      </h2>
      <p>
        Yabancı kaynak özkaynağı aştığında, bu aşan kısma isabet eden faiz,
        komisyon, vade farkı ve kur farkı giderlerinin yüzde 10&apos;u
        kanunen kabul edilmeyen gider sayılıp vergi matrahına geri
        ekleniyor. Oran küçük görünse de, hesaplama her geçici vergi
        döneminde kümülatif olarak tekrarlanıyor; 31 Aralık bilançosu
        çıktığında bu farkı ilk kez gören şirket sayısı hiç az değil.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Gözden kaçan kalem, çoğunlukla banka dışındaki borç
      </h2>
      <p>
        Pratikte en sık rastlanan hata, bu hesabı yalnızca banka kredisi
        faizi üzerinden yapmak. Grup içi borçlanmanın faizi ve döviz
        cinsinden borçların kur farkı gideri de aynı sınıra dahil; sadece
        örtülü sermaye testinden geçtiği için bu kalemlerin tamamen güvenli
        sayılması, yıl sonunda beklenmeyen bir matrah farkının en sık
        görülen sebebi.
      </p>
    </MakaleLayout>
  );
}
