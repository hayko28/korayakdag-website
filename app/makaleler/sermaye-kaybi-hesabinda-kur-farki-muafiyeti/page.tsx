import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "sermaye-kaybi-hesabinda-kur-farki-muafiyeti"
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
        Sermaye kaybı sınırına yaklaşmış bir şirketin bilançosu, 2026 yılı
        kapanışında hâlâ &quot;idare eder&quot; görünebilir. Bunun sebebi
        her zaman gerçek bir toparlanma değil; resmi bir muafiyet de aynı
        görüntüyü yaratabiliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Ekim ayında sessizce uzayan bir tarih
      </h2>
      <p>
        Ticaret Bakanlığı, Ekim 2026&apos;da yayımladığı bir tebliğle Türk
        Ticaret Kanunu&apos;nun 376. maddesi kapsamındaki sermaye kaybı ve
        borca batıklık hesaplamasına ilişkin bir kolaylığın süresini 1 Ocak
        2028&apos;e taşıdı. Buna göre, şirketlerin henüz ödenmemiş döviz
        borçlarından doğan kur farkı zararlarının tamamı, bu hesaplamaya
        hiç dahil edilmiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Tablo iyileşmiyor, sadece eksik gösteriliyor
      </h2>
      <p>
        Döviz borcu yüksek bir şirket için kur dalgalanmaları bilançoyu
        hızla zayıflatabiliyor. Bu muafiyet sayesinde, aslında oluşmuş olan
        zarar hesaba hiç girmiyor; genel kurulun &quot;olağanüstü
        tedbir&quot; almasını gerektiren sermayenin yarısının veya üçte
        ikisinin yitirilmesi eşikleri, gerçek tablodan daha uzak bir
        noktada kalıyor. Yönetim kurulu toplantısında &quot;durumumuz
        iyi&quot;
        denilen anların bir kısmı, aslında bu muafiyetin yarattığı optik
        rahatlık.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">Kısacası</h2>
      <p>
        Muafiyet kalıcı değil. 2028&apos;e gelindiğinde kur farkı zararları
        tabloya geri dönecek ve bilanço o gün hangi rakamla karşı karşıya
        kalıyorsa onunla hesaplaşacak. Bu ek sürenin asıl değeri, rahatlamak
        için değil; sermaye yapısını gerçek anlamda güçlendirmek için
        kullanılabilmesinde.
      </p>
    </MakaleLayout>
  );
}
