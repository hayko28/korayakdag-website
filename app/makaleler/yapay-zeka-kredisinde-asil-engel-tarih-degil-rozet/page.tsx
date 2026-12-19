import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "yapay-zeka-kredisinde-asil-engel-tarih-degil-rozet"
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
        KOSGEB&apos;in Yapay Zekâ Kredi Programı&apos;na son başvuru tarihi 31
        Aralık 2026. Danışmanlık sürecinde bu tarihi takvime yazıp rahatlayan
        işletme sahiplerinin çoğu, asıl kısıtın tarihte değil başka bir
        belgede olduğunu son haftaya kadar fark etmiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        500 bin ile 5 milyon TL arasında, ama tek bir ön şartla
      </h2>
      <p>
        Program, yapay zekâ alanında ürün geliştiren veya yapay zekâyı
        üretim ve hizmet süreçlerine entegre eden işletmelere 500 bin TL ile
        5 milyon TL arasında faizsiz, komisyonsuz kredi sağlıyor; ilk 12 ay
        ödemesiz, geri kalanı taksitli. Ama başvuru formunu açmadan önce tek
        bir satır her şeyi belirliyor: başvuru tarihinde geçerli bir
        Teknogirişim Rozeti olması şartı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Rozet, aynı gün alınan bir belge değil
      </h2>
      <p>
        Teknogirişim Rozeti ayrı bir başvuru, ayrı bir değerlendirme süreci.
        Sanayi ve Teknoloji Bakanlığı&apos;nın portalı üzerinden yapılan
        başvuru, ya TGB/TEKMER/TÜBİTAK 1512-1812 yolundan doğrudan
        belgelendirmeyle ya da komite değerlendirmesiyle sonuçlanıyor; ret
        halinde 15 iş günlük itiraz hakkı var ve olumsuz sonuçtan sonra
        yeniden başvuru için en az 6 ay bekleniyor. Yani rozeti olmayan bir
        işletme için 31 Aralık&apos;a kalan gün sayısı, kredi başvurusu için
        kalan süreyle aynı şey değil; çoğu zaman çok daha kısa.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">Kısacası</h2>
      <p>
        Bu krediyi kaçıran işletmelerin bir kısmı başvurudan reddedilmiyor,
        rozeti olmadığı için başvuru ekranına hiç giremiyor. Devlet
        desteklerinde son tarihi takip etmek yeterli değil; o tarihe kadar
        tamamlanması gereken ön koşulların kendi takvimini de ayrıca takip
        etmek gerekiyor.
      </p>
    </MakaleLayout>
  );
}
