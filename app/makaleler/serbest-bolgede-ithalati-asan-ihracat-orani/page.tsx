import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "serbest-bolgede-ithalati-asan-ihracat-orani"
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
        Danışmanlık görüşmelerinde &quot;serbest bölge&quot; konusu
        açıldığında, karşımdaki işletme sahibinin aklındaki resim genelde
        aynı: gümrük vergisinin ertelendiği, malın bir süre bekletildiği bir
        depo. Ticaret Bakanlığı&apos;nın 21 Aralık 2026&apos;da açıkladığı
        veriler bu resmi fazlasıyla eskitiyor. 19 serbest bölgenin
        Ocak-Kasım 2026 toplam ihracatı 12,08 milyar dolara ulaşmış; ama
        beni asıl durduran rakam bu değil, ihracatın ithalatı yüzde 159,1
        oranında karşılaması.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Depo değil, dönüşüm hattı
      </h2>
      <p>
        İthalatın yüzde 159&apos;unu aşan bir ihracat oranı, şu anlama
        geliyor: bu bölgelere giren ithal hammadde ve ara malın büyük kısmı
        rafta beklemiyor, işlenip daha yüksek değerle yeniden dünyaya
        satılıyor. Nitekim aynı dönemde ihracatın toplam satışlar içindeki
        payı da yüzde 75,5&apos;ten yüzde 76,3&apos;e yükselmiş. Bu, bir
        lojistik avantajından çok, üretim ve işleme avantajına işaret
        ediyor; vergi ertelemesi bu modelin yalnızca bir parçası.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Büyüme her bölgede aynı hızda değil
      </h2>
      <p>
        Rakamların arkasına bakınca tablo daha da ilginçleşiyor. Bursa
        Serbest Bölgesi&apos;nin Ocak-Kasım ihracatı yüzde 28,4 artarak 1,94
        milyar dolara çıkmış; Adana-Yumurtalık&apos;ta artış yüzde 21,8.
        Buna karşılık toplam ihracatın yüzde 26&apos;sını tek başına
        taşıyan Ege Serbest Bölgesi&apos;nde büyüme yüzde 6,3&apos;te
        kalmış. Bana göre bu fark, bölge seçiminin de en az sektör
        seçimi kadar stratejik bir karar olduğunu gösteriyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Soru artık &quot;neden&quot; değil, &quot;ne zaman&quot;
      </h2>
      <p>
        İhracat yapan veya ithal girdiyle üretim yapan bir işletmeyle
        oturduğumda sorduğum ilk şey, serbest bölgeyi hiç değerlendirip
        değerlendirmediği oluyor. Çoğu zaman cevap &quot;eskiden
        düşünmüştük ama rafa kaldırdık&quot; oluyor. Bu yılki rakamlar,
        o rafı tekrar indirmek için iyi bir gerekçe.
      </p>
    </MakaleLayout>
  );
}
