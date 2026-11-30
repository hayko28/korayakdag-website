import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "kosgeb-sel-destegi-hasar-tespiti-sarti"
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
        Sel sularının bastığı atölyesini iki gün içinde yeniden açmaya
        çalışan bir mobilya üreticisi, Bakan Kacır&apos;ın 4 Kasım&apos;da
        açıkladığı &quot;küçük işletmelere 1 milyon TL&apos;ye kadar
        faizsiz kredi&quot; haberini görünce beni aradı. Hesap makinesini
        çıkarmıştı bile: zarar gören tezgahları yenilemek için gereken
        tutarı, 24 ay vadeli ve 6 ay ödemesiz bu kredi ile kapatmayı
        planlıyordu. Sorduğum tek soru, planı bir hafta geriye attı:
        &quot;Valilik hasar tespiti yaptı mı?&quot;
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Kredi KOSGEB&apos;den, ama kapı valilikten açılıyor
      </h2>
      <p>
        Haberlerin çoğu krediyi veren kurum olarak KOSGEB&apos;i öne
        çıkarıyor, bu da anlaşılır; faiz veya kâr payı giderinin tamamını
        KOSGEB üstleniyor. Ama başvurunun önkoşulu KOSGEB&apos;in elinde
        değil: işletmenin sel veya taşkından gördüğü zararın ilgili
        valilik tarafından resmi olarak tespit edilmiş ve belgelenmiş
        olması gerekiyor. Bu belge olmadan kredi başvurusu sisteme hiç
        girilemiyor. Atölye sahibi, afet sonrası ilk günlerde tüm enerjisini
        temizlik ve üretime vermiş, hasar tespit talebini bir kenara
        bırakmıştı; oysa bu talebi vakit kaybetmeden yapmak, kredi başvuru
        takviminin en önemli ilk adımı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Küçük ve mikro işletme ayrımı tutarı doğrudan değiştiriyor
      </h2>
      <p>
        İkinci ayrıntı, işletme ölçeğiyle ilgili. Program küçük
        işletmelere 1 milyon TL&apos;ye, mikro işletmelere ise 500 bin
        TL&apos;ye kadar kredi öngörüyor; yani manşette gördüğünüz 1
        milyon TL rakamı her başvuran için otomatik bir üst sınır değil.
        Atölye sahibinin işletmesi, çalışan sayısı ve ciro ölçeği
        itibarıyla mikro işletme sınıfında kaldığı için gerçek üst sınırı
        500 bin TL&apos;ydi; bu da yenileme planını baştan revize etmesini
        gerektirdi. Başvuru öncesinde işletmenizin hangi ölçek sınıfına
        girdiğini net olarak bilmek, bütçeyi gerçekçi kurmanın ilk şartı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        6 aylık ödemesiz dönem rahatlama, erteleme değil
      </h2>
      <p>
        Üçüncü nokta, krediyi uzun vadede nasıl hissedeceğinizle ilgili.
        24 ay vade ve 6 ay ödemesiz dönem, afet sonrası ilk aylardaki
        nakit sıkışıklığını gerçekten rahatlatıyor. Ama bu süre bir
        erteleme değil, sadece ödemenin başladığı tarihi geriye kaydırıyor;
        toplam borç ve geri kalan 18 aylık ödeme planı aynı kalıyor. Afet
        sonrası düşük ciroyla geçirilen ilk aylarda bu rahatlığa güvenip
        geri ödeme planını gözden kaçırmak, yedinci ayda sürpriz bir nakit
        akışı baskısına dönüşebiliyor. Başvuruyu yapmadan önce 7. aydan
        itibaren başlayacak taksitleri, o dönemdeki tahmini cironuzla
        şimdiden karşılaştırmanızı öneririm.
      </p>

      <p>
        Afet sonrası açılan desteklerin ortak özelliği, duyurunun hızlı
        ama uygulama şartlarının ayrıntılı olması. Zarar gören
        işletmelere, kredi başvurusundan önce valilik hasar tespit
        sürecini tamamlamalarını ve ölçek sınıflarını netleştirmelerini
        öneririm; bu iki adım, başvuru sürecinin en çok zaman kaybettiren
        kısmı.
      </p>
    </MakaleLayout>
  );
}
