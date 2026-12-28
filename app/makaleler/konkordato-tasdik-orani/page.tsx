import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find((m) => m.slug === "konkordato-tasdik-orani")!;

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
        Danışmanlık sürecine gelen bir şirket sahibinin sorduğu ilk soru
        genelde aynı: &quot;Konkordato ilan edersek rahatlar mıyız?&quot;
        Cevabım, beklediklerinden daha soğuk oluyor: önce rakamlara bakalım.
        Konkordatotakip verilerine göre 2026&apos;nın ilk on ayında
        mahkemelerin karara bağladığı 4.936 konkordato dosyasından sadece
        178&apos;i, yani yüzde 3,6&apos;sı, projesini tasdik ettirip yoluna
        devam edebilmiş. 1.597 başvuru reddedilmiş, 249 şirket ise koruma
        sürecinin tam ortasında iflasla karşılaşmış.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Mühlet bir çözüm değil, bir süre
      </h2>
      <p>
        Bu rakamları gördüğümde şaşırmıyorum, çünkü konkordatonun ne
        olduğuna dair yaygın bir yanlış anlama var. Mahkemenin verdiği
        geçici mühlet kararı, alacaklıların icra takibini durdurur ve
        şirkete nefes alacak bir süre tanır. Ama bu süre kendiliğinden bir
        kurtuluş üretmiyor. Ortalama 382 günde iflasla, 401 günde ret
        kararıyla sonuçlanan dosyaların ortak noktası, mühlet süresinin
        somut bir yeniden yapılanma planına değil, &quot;bir şekilde
        düzelir&quot; umuduna harcanmış olması.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        İnşaat ve tekstil neden en çok dosyayı veriyor
      </h2>
      <p>
        2018&apos;den bu yana biriken dosyalarda inşaat 582, tekstil 430
        dosyayla açık ara önde; 2026&apos;nın ilk on ayında açılan geçici
        mühlet kararlarının 121&apos;i inşaat, 71&apos;i tekstil
        sektöründe. Bu iki sektör tesadüfen üst sıralarda değil; ikisi de
        yıllardır aynı yapısal sorunla, yüksek finansman maliyeti ile dar
        kâr marjının çatışmasıyla boğuşuyor. Sektörün genelini saran bir
        sorun, tek bir şirketin mühlet kararıyla çözülmüyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Benim gördüğüm fark: soru değişiyor
      </h2>
      <p>
        Danışmanlık pratiğimde ayırt edici olan şey, mühlet kararını
        hangi soruyla aldıkları. &quot;Zaman kazanalım, sonra düşünürüz&quot;
        diyen şirketler çoğunlukla 249&apos;un arasına giriyor.
        &quot;Bu süreyi tedarikçiyle yeniden müzakereye, maliyet yapısını
        kökten değiştirmeye, gerekirse ortaklık yapısını yeniden kurmaya
        nasıl kullanırız&quot; sorusunu baştan soranlar ise o yüzde
        3,6&apos;nın içinde kalmayı başarabiliyor. Fark, mahkemenin verdiği
        sürede değil, o sürenin nasıl doldurulduğunda.
      </p>
    </MakaleLayout>
  );
}
