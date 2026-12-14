import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "yapay-zekada-kobi-ile-buyuk-sirket-arasindaki-ucurum"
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
        TÜİK&apos;in Aralık ayında yayımladığı Girişimlerde Bilişim
        Teknolojileri Kullanım Araştırması, tek başına güzel bir manşete
        sahip: Türkiye&apos;de en az bir yapay zekâ teknolojisi kullanan
        girişimlerin oranı 2021&apos;de yüzde 2,7 iken 2026&apos;da yüzde
        14&apos;e çıkmış. Beş yılda beş kata yakın bir artış. Ama rakamın
        altına inildiğinde manşetin anlattığından çok daha farklı bir
        tablo çıkıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Aynı beş yıl, ikiye katlanan uçurum
      </h2>
      <p>
        TÜİK verisi işletmeleri büyüklüğüne göre de ayırıyor. 10-49
        çalışanlı küçük işletmelerde yapay zekâ kullanım oranı
        2021&apos;de yüzde 2,3&apos;ten 2026&apos;da yüzde 12,8&apos;e
        çıkmış. 250 ve üzeri çalışanı olan büyük şirketlerde ise aynı
        dönemde yüzde 9,6&apos;dan yüzde 37,1&apos;e. Sayılar tek başına
        okunduğunda her iki grup da büyümüş görünüyor. Ama aradaki farka
        bakıldığında başka bir şey ortaya çıkıyor: 2021&apos;de küçük ve
        büyük işletme arasındaki fark 7,3 puandı, 2026&apos;da bu fark
        24,3 puana çıkmış. Yani herkes aynı yöne koşuyor olabilir, ama
        büyük şirketler arayı üç kattan fazla açmış durumda.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Fark teknolojide değil, kullanım amacında
      </h2>
      <p>
        Aynı araştırmaya göre yapay zekâyı kullanan girişimlerin yüzde
        51&apos;i bunu pazarlama ve satışta, yüzde 46,3&apos;ü Ar-Ge ve
        inovasyonda, yüzde 43,4&apos;ü üretim ya da hizmet süreçlerinde
        kullanıyor. Büyük şirketlerin avantajı genelde araca erişimde
        değil, bu üç alanı aynı anda yürütecek ekip ve bütçeye sahip
        olmasında. Bir KOBİ&apos;de yapay zekâ projesi çoğu zaman tek bir
        kişinin mesai dışı denemesi olarak kalıyor; büyük şirkette ise
        pazarlamadan üretime kadar birden fazla ekibin aynı anda
        üzerinde çalıştığı bir dönüşüm planına dönüşüyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Geç kalmak, bu kez farklı bir maliyet taşıyor
      </h2>
      <p>
        Geçmişteki teknoloji dönüşümlerinde KOBİ&apos;ler genelde birkaç
        yıl gecikmeli de olsa büyük şirketleri yakalayabiliyordu.
        TÜİK&apos;in verisi, yapay zekâda bu kuralın işlemediğini
        gösteriyor: oran herkeste yükseliyor ama fark kapanmak yerine
        büyüyor. Bir sektörde rakiplerinin çoğu hâlâ yapay zekâyı
        denemiyorsa, bu durum bir fırsat gibi görünebilir. Ama aynı
        sektörde bir ya da iki büyük oyuncu süreçlerini hızlandırmaya
        başladıysa, geriden gelenin kapatması gereken mesafe her yıl
        biraz daha açılıyor demektir.
      </p>
    </MakaleLayout>
  );
}
