import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "supheli-alacak-karsiliginda-zamanlama-hatasi"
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
        Bir toptan ticaret şirketinin defterinde, müşterisinden tahsil
        edemediği 840 bin liralık bir alacak var. Müşteri aylardır
        oyalıyor, telefonlara geç dönüyor, &quot;ocak ayında hallederiz&quot;
        diyor. Muhasebeci bu tutarı şüpheli alacak karşılığı olarak gider
        yazıp 2026 matrahından düşmek istiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Kanunun aradığı şart niyet değil, hukuki adım
      </h2>
      <p>
        Vergi Usul Kanunu&apos;nun 323&apos;üncü maddesi açık: bir alacağın
        şüpheli sayılıp karşılık ayrılabilmesi için, karşılığın ayrılacağı
        hesap döneminin sonuna kadar o alacağın dava ya da icra safhasına
        geçmiş olması gerekiyor. Telefonla hatırlatma, ihtarname çekmek
        veya karşı tarafın sözlü vaadi bu şartı karşılamıyor; aranan,
        mahkemeye ya da icra dairesine fiilen başvurulmuş olması.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Birkaç günlük gecikme, bir yıllık fark yaratıyor
      </h2>
      <p>
        31 Aralık&apos;ı bekleyip icra takibini ocak ayının ilk haftasında
        başlatan bir şirket, aynı alacağın karşılığını 2026 değil ancak
        2027 kazancından düşebiliyor. Aradaki fark yalnızca bir tarih
        meselesi değil; bir yıllık nakit akışı planlaması ve o yılın vergi
        matrahı arasındaki gerçek bir fark.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Yıl sonunda gözden geçirilmesi gereken liste
      </h2>
      <p>
        Her Aralık ayı sonunda muhasebe ve hukuk departmanlarının ortak
        gündemi burada toplanıyor: tahsili gecikmiş alacaklar tek tek
        gözden geçiriliyor mu, hangilerinde dava veya icra süreci fiilen
        başlatılmış, hangileri hâlâ &quot;zaten öder&quot; rahatlığıyla
        yeni yıla mı devrediliyor? Bu sorunun cevabı, yıl kapandıktan
        sonra artık değiştirilemiyor.
      </p>
    </MakaleLayout>
  );
}
