import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "imalat-indiriminde-fason-kapasite-siniri"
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
        4 Haziran 2026&apos;da Resmi Gazete&apos;de yayımlanan 7582 sayılı
        Kanun, sanayi sicil belgesi olan ve fiilen üretim yapan şirketlerin
        imalat kazancına 2027&apos;den itibaren yüzde 25 yerine yüzde 12,5
        kurumlar vergisi uygulanmasını öngörüyor. Haber duyulduğunda çoğu
        üretici bunu kendi payına düşen otomatik bir kazanç gibi okudu. Usul
        ve esasları belirleyen 26 Seri No&apos;lu Tebliğ ise bu indirimi,
        kanunda açıkça yazmayan iki şartla sınırlıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Kapasite raporu bir formalite değil, bir tavan
      </h2>
      <p>
        İndirim, sanayi sicil belgesindeki kapasite raporunda yazılı yıllık
        üretim miktarını aşan satışlara uygulanmıyor. Aylık kapasitesi 10 bin
        adet olan bir üreticinin eline 25 bin adetlik bir sipariş geçtiğinde,
        indirimden yararlanabileceği miktar siparişin tamamı değil, kendi
        kapasitesiyle sınırlı kalan kısım. Kapasite raporu yıllardır
        çekmecede duran, güncellenmesi unutulmuş bir evrak olduğunda, şirket
        fiilen üretebildiği halde kağıt üzerinde daha düşük bir rakama
        mahkum kalabiliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Fasona verilen kısım farklı bir vergiyle, farklı muamele görüyor
      </h2>
      <p>
        Siparişin kapasiteyi aşan kısmı bir fasoncuya yaptırıldığında, o
        kısmın satış kazancı indirimli orandan değil, genel yüzde 25
        oranından vergileniyor. İlginç olan, aynı işlemin KDV tarafında farklı
        bir muameleye tabi olması: fason imalat, belirli şartlarda KDV
        tecil-terkin uygulamasından yararlanabiliyor. Yani bir muhasebe
        departmanı aynı siparişi tek bir işlem gibi değil, kurumlar vergisi
        ve KDV açısından ayrı ayrı değerlendirmek zorunda kalıyor; üstelik
        üretim planlaması, hammadde tedariki ve kalite kontrolünün fiilen
        kimde kaldığı da ayrı bir denetim konusu.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Yıl sonuna kalan günlerde yapılacak iş
      </h2>
      <p>
        2027 vergilendirme dönemi başlamadan önce üç şey gözden geçirilmeye
        değer: sanayi sicil belgesindeki faaliyet konusunun fiili üretimle
        örtüşüp örtüşmediği, kapasite raporunun güncel olup olmadığı ve
        imalat kazancıyla ticaret ya da hizmet kazancının ayrı kayıtlarda
        izlenip izlenmediği. İndirim gerçek, ama kazanılması kadar kanıtlanması
        da gerekiyor; aksi halde yıl sonunda beklenen avantaj, incelemede
        tartışmalı bir tarhiyat riskine dönüşebiliyor.
      </p>
    </MakaleLayout>
  );
}
