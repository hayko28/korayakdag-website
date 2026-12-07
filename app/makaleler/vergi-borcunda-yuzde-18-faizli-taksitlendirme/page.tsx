import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "vergi-borcunda-yuzde-18-faizli-taksitlendirme"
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
        Bir üretim şirketinin mali müşaviri, yıl sonu kapanışı için
        hazırladığı listeye baktığında vadesi geçmiş bir vergi borcu
        gördüğünde ilk tepkisi genelde aynıdır: bu kalemi en kısa sürede
        kapatmak, çünkü gecikme faizi her ay katlanarak büyüyor. Oysa
        3 Aralık 2026&apos;da Resmî Gazete&apos;de yayımlanan Tahsilat Genel
        Tebliği, bu borcu kapatma şeklini bambaşka bir hesaba dönüştürüyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Yüzde 18, bugünün kredi maliyetiyle karşılaştırılmayı hak ediyor
      </h2>
      <p>
        Tebliğe göre 30 Kasım 2026 itibarıyla vadesi geldiği halde
        ödenmemiş vergi borçları, yıllık yüzde 18 tecil faiziyle
        taksitlendirilebiliyor. Bu oran, Haziran 2026&apos;daki önceki
        tebliğdeki orana göre belirgin şekilde düşük. Ticari kredi
        faizlerinin hâlâ yüksek seyrettiği bir dönemde, bir şirketin bu
        borcu hızla kapatmak için ek kredi çekmesi ile tebliğdeki taksit
        planını kullanması arasındaki maliyet farkı küçük değil.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Taksit süresi her şirkete aynı verilmiyor
      </h2>
      <p>
        Bilanço veya işletme hesabı esasına göre defter tutan mükellefler,
        likidite oranlarına bağlı olarak 48, 60 veya 72 ay arasında bir
        taksit süresi seçebiliyor; bu oranı düşük çıkan bir şirket, kendi
        beklentisinin altında bir süreyle karşılaşabiliyor. KDV
        borçlarında taksit süresi ayrıca 36 ay ile sınırlı tutulmuş, özel
        tüketim vergisi ve banka sigorta muameleleri vergisi ise düzenleme
        kapsamının tamamen dışında bırakılmış.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Pencere, görünenden daha kısa
      </h2>
      <p>
        Başvuru için son tarih 5 Şubat 2027 olarak belirlenmiş, ilk
        taksitler de Şubat 2027&apos;de başlayacak. Yıl sonu kapanış
        telaşında bu tebliği hiç fark etmeyen bir şirket için iki ay,
        likidite oranını hesaplatıp doğru taksit süresini belirlemeye
        yetecek kadar uzun görünmeyebilir.
      </p>
    </MakaleLayout>
  );
}
