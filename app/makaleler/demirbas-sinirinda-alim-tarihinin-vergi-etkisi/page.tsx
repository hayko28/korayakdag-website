import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "demirbas-sinirinda-alim-tarihinin-vergi-etkisi"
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
        Bir mobilya atölyesinin sahibi, ofisine yeni bir profesyonel
        yazıcı almayı Aralık ayı başında planladı. Fiyat 13.500 TL.
        Muhasebecisi tek bir soru sordu: fatura bu ay mı kesilecek,
        yoksa Ocak&apos;ı mı bekleyecek?
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Kasım&apos;da açıklanan rakam, Ocak&apos;taki alımı değiştiriyor
      </h2>
      <p>
        TÜİK&apos;in 3 Kasım&apos;da açıkladığı Ekim ayı üretici fiyat
        verisiyle 2027 yılı yeniden değerleme oranı yüzde 27,83 olarak
        hesaplandı; 2026&apos;da bu oran yüzde 25,49&apos;du. Oran her
        yıl aynı yöntemle hesaplanıyor ve Hazine ve Maliye
        Bakanlığı&apos;nın Vergi Usul Kanunu Genel Tebliği&apos;yle
        Kasım ayı içinde Resmi Gazete&apos;de ilan ediliyor; geçen
        yılki tebliğ 27 Kasım 2025&apos;te yayımlanmıştı. Haberlerin
        çoğu bu oranı trafik cezası veya pasaport harcı üzerinden
        anlatıyor; oysa aynı oran, işletmelerin gündelik bir alım
        kararını da doğrudan etkiliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        12.000 TL&apos;den 15.339 TL&apos;ye çıkan sınır
      </h2>
      <p>
        Vergi Usul Kanunu&apos;nun 313. maddesine göre, değeri
        belirlenen tutarın altında kalan sabit kıymetler (demirbaş)
        doğrudan o yılın gideri olarak yazılabiliyor; üzerinde
        kalanlar ise amortisman yoluyla yıllara bölünerek gider
        kaydediliyor. 2026&apos;da bu sınır 12.000 TL (KDV hariç);
        yüzde 27,83&apos;lük artışla 2027&apos;de 15.339 TL&apos;ye
        çıkıyor. Mobilya atölyesi sahibinin planladığı 13.500
        TL&apos;lik yazıcı, Aralık&apos;ta alınırsa 2026 sınırını
        aştığı için amortismana giriyor; gideri yıllara yayılıyor.
        Aynı yazıcı Ocak&apos;ın ilk haftasında alınırsa 2027
        sınırının altında kaldığı için doğrudan, tek seferde gider
        yazılabiliyor. Fatura aynı, tutar aynı; fark yalnızca kesildiği
        tarih.
      </p>
    </MakaleLayout>
  );
}
