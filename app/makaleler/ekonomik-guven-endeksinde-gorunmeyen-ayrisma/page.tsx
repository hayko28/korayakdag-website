import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "ekonomik-guven-endeksinde-gorunmeyen-ayrisma"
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
        TÜİK&apos;in 28 Aralık&apos;ta açıkladığı ekonomik güven endeksi
        kasımdaki 98,4&apos;ten aralıkta 95,9&apos;a geriledi, yüzde
        2,6&apos;lık düşüşle Eylül 2024&apos;ten bu yana en kötü
        seviyesine indi. 100&apos;ün altı kötümserliği, üstü iyimserliği
        gösteren bu eşikte haberler aynı cümleyle özetlendi:
        &quot;güven düştü&quot;. Ama bünyesinde hem perakende mağazaları
        hem bir imalat tesisi olan bir holdingin yönetim kurulu
        masasında tek cümle yetmiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Alt endeksler aynı yöne gitmiyor
      </h2>
      <p>
        Kasımdan aralığa geçerken perakende ticaret güveni
        113,6&apos;dan 108,2&apos;ye gerileyerek en sert düşüşü yaşadı.
        İmalat sanayi (reel kesim) güveni 101,3&apos;ten 97,5&apos;e
        indi, tüketici güveni zaten düşük bir seviyeden 86,8&apos;den
        85,6&apos;ya sıvıştı. Buna karşılık hizmet sektörü güveni
        109,9&apos;dan 110,5&apos;e, inşaat sektörü ise kasımda yüzde
        3,8 düştükten sonra aralıkta 80,2&apos;den 80,6&apos;ya
        toparlandı. Aynı ayda, aynı ülkede, dört farklı yön.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Holding masasında iki farklı 2027
      </h2>
      <p>
        Örnek bir holding, 2027 bütçe toplantısına genel merkez finans
        ekibinin hazırladığı tek slaytla başladı: &quot;ekonomik güven
        endeksi düştü, temkinli bütçe kurulmalı&quot;. Perakende zinciri
        yöneticisi bu uyarıyla tamamen hemfikirdi; kendi sektöründeki
        düşüş genel ortalamadan bile sertti. İmalat tesisi müdürü de
        katıldı. Ama hizmet kolunun yöneticisi farklı bir tabloyla
        geldi: kendi alt endeksi yükseliyordu, talep tarafında bir
        zayıflama görmüyordu ve genel merkezin &quot;temkinli
        büyü&quot; talimatını kendi birimine olduğu gibi uygulamanın
        fırsat maliyetini sorguladı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Manşet rakam, karar rakamı değil
      </h2>
      <p>
        Genel endeks, haber akışını özetlemek veya makro tabloyu
        anlatmak için iyi bir araç. Ama bir şirketin 2027 bütçe, stok ve
        işe alım kararlarını o tek rakama dayandırması, dört farklı
        sektörün ortalamasını alıp hepsine aynı reçeteyi yazmak anlamına
        geliyor. Doğru soru &quot;ekonomik güven endeksi ne oldu&quot;
        değil, &quot;benim sektörümün alt endeksi hangi yöne
        gidiyor&quot; sorusu.
      </p>
    </MakaleLayout>
  );
}
