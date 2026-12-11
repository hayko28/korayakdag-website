import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "bir-sirket-bagimsiz-denetim-esigini-ikinci-kez-astiginda"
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
        Bir e-ticaret altyapısı üreten orta ölçekli bir yazılım şirketinin
        mali müşaviri, 2026 yıl sonu kapanışında aynı tabloyu bir yıl
        öncesine göre ikinci kez hazırlıyor: net satış hasılatı yine 1
        milyar TL&apos;nin üzerinde, çalışan sayısı yine 150&apos;yi
        geçmiş. 2025&apos;te bu rakamlar &quot;iyi bir büyüme yılı&quot;
        olarak not edilmişti. 2026&apos;da aynı rakamlar artık bir
        yükümlülük doğuruyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Tek yıl yetmiyor, art arda iki yıl gerekiyor
      </h2>
      <p>
        Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu&apos;nun bu
        yıl yükselttiği eşiklere göre bir şirket; 500 milyon TL aktif
        toplamı, 1 milyar TL net satış hasılatı ve 150 çalışan
        ölçütlerinden en az ikisini aynı anda aşarsa bağımsız denetim
        kapsamına girmiyor. Bu üç ölçütten en az ikisinin, art arda iki
        hesap döneminde aşılması gerekiyor. Yani eşik bir kerelik bir
        fotoğraf değil, iki yıllık bir eğilim sorusu.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Asıl sürpriz eşiğin kendisinde değil, farkındalıkta
      </h2>
      <p>
        Eşiklerin yükseltilmesi çoğu şirket için kapsam dışına çıkma
        anlamına geliyor. Ama tam tersi bir grup için durum farklı: son iki
        yılda hızlı büyüyen, özellikle e-ihracat veya yazılım gibi ciro
        hacmi hızlı artan sektörlerdeki şirketler, yeni ve daha yüksek
        eşikleri de ikinci kez geçerek kapsama yeni giriyor. Bu şirketlerin
        çoğu, denetim yükümlülüğünü ilk kez bir banka ya da yatırımcının
        talebiyle, yani zaten geç bir aşamada fark ediyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Yıl kapanmadan önce sorulması gereken soru
      </h2>
      <p>
        Bağımsız denetim, bir kere alışılan maliyetler listesine
        eklendiğinde geri çıkması da aynı iki yıllık kurala bağlı kalıyor.
        Bu yüzden 2026 bilançosunu kapatan bir şirketin finans ekibinin bu
        ay sorması gereken soru basit: bu üç ölçütten ikisini, 2025&apos;te
        de aşmış mıydık? Cevap evetse, 2027 bütçesine artık denetim ücreti
        ve raporlama takvimi de dahil ediliyor.
      </p>
    </MakaleLayout>
  );
}
