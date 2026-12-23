import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "2027-butcesi-faiz-yuku-yatirim-plani"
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
        TBMM Genel Kurulu, 2027 Yılı Merkezi Yönetim Bütçe Kanunu&apos;nu
        20-21 Aralık gecesi kabul etti. Rakamlar kendi başına sade: 23 trilyon
        441 milyar TL gelir, 27 trilyon 309 milyar TL gider, 3 trilyon 868
        milyar TL açık. Dikkat çeken asıl detay toplam rakamlar değil,
        giderin dağılımı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Her 100 liranın 20 lirası
      </h2>
      <p>
        Bütçenin faiz ödemesine ayırdığı pay 3 trilyon 975 milyar TL.
        Bu tutar, hedeflenen 19 trilyon 939 milyar TL&apos;lik vergi
        gelirinin yaklaşık yüzde 20&apos;sine denk geliyor. Yani devletin
        topladığı her 100 liralık verginin 20 lirası, o yıl sunulan bir
        hizmetin karşılığı değil, geçmiş borcun faizine gidiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Şirketler için anlamı
      </h2>
      <p>
        Bir işletme sahibi için bu tablonun pratik sonucu şu: Hazine, 2027
        boyunca da yurt içi tasarruf ve kredi havuzunda şirketlerle aynı
        masada rekabet etmeye devam edecek. Kamunun borçlanma ihtiyacı bu
        kadar yüksekken, kredi maliyetlerinin beklenenden hızlı
        gevşeyeceğini varsaymak, yatırım planını kırılgan bir zemine
        oturtuyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">Kısacası</h2>
      <p>
        2027 için yatırım planı hazırlayan bir şirkette asıl soru faizin ne
        zaman düşeceği değil, düşene kadar hangi yatırımın öz kaynaktan,
        hangisinin krediyle finanse edileceği. Bütçedeki bu yüzde 20&apos;lik
        pay, o sorunun neden acele etmeden ama ciddiyetle cevaplanması
        gerektiğini gösteriyor.
      </p>
    </MakaleLayout>
  );
}
