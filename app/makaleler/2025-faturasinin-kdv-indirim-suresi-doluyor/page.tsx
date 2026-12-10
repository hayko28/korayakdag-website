import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "2025-faturasinin-kdv-indirim-suresi-doluyor"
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
        Yıl sonuna doğru mali müşavirlik ofislerinde hep aynı tablo
        tekrarlanır: bir önceki yıla ait, tedarikçiden gecikmeli
        gelmiş ya da bir e-postada unutulmuş fatura aranır. Çoğu
        zaman küçük bir evrak kaybı gibi görünen bu arama, aslında
        kanunun koyduğu sert bir takvime karşı yapılıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Kanunun verdiği süre sonsuz değil
      </h2>
      <p>
        Katma Değer Vergisi Kanunu&apos;nun 29. maddesinin üçüncü
        fıkrasına göre bir faturanın KDV&apos;si, faturanın ait olduğu
        takvim yılını takip eden takvim yılı sonuna kadar indirim
        konusu yapılabiliyor. 2025 tarihli bir fatura için bu süre 31
        Aralık 2026&apos;da doluyor. O tarihe kadar yasal defterlere
        kaydedilmeyen faturanın KDV&apos;si bir daha hiçbir şekilde
        indirilemiyor; işletmenin elinde kalan tek seçenek, bu tutarı
        doğrudan gider yazmak oluyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Küçük görünen bir rakam, gerçek bir nakit kaybına dönüşüyor
      </h2>
      <p>
        Bir işletme KDV&apos;yi genelde &quot;zaten geri alınan bir
        vergi&quot; olarak görür, bu yüzden geciken bir faturayı
        öncelik listesinin en altına koyar. Ama 100 bin TL&apos;lik
        bir faturanın KDV&apos;si, aradan sadece bir yıl geçtiği için
        indirilemez hale geldiğinde, kayıp artık teorik değil;
        doğrudan nakit akışından çıkan, geri dönüşü olmayan bir
        tutara dönüşür. Tedarikçi faturasını geç kesmiş, muhasebe
        evrakı geç almış ya da kurum içi onay süreci uzamış olması
        kanun önünde bir mazeret değil.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Aralığın son haftasında kontrol edilmesi gereken tek şey bu değil
      </h2>
      <p>
        Geçmiş yıl faturalarının taranması, dönem sonunda yapılan stok
        sayımı ve cari hesap mutabakatlarıyla birlikte yürütülmesi
        gereken bir iş. Üçü de ayrı ayrı küçük görünür, üçü de ihmal
        edildiğinde dönem kârını ve vergi matrahını gerçek
        olmayan bir tabloya dönüştürür. Takvim, bu kontrolü erteleyen
        işletmeye ekstra bir hafta vermiyor.
      </p>
    </MakaleLayout>
  );
}
