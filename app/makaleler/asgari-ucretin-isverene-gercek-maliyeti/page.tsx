import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "asgari-ucretin-isverene-gercek-maliyeti"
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
        2027 yılı asgari ücretini belirleyecek Asgari Ücret Tespit
        Komisyonu&apos;nun ikinci toplantısı 15 Aralık 2026&apos;da
        Çalışma ve Sosyal Güvenlik Bakanlığı ev sahipliğinde yapılıyor.
        Gündemde tek bir soru var: net ücret yüzde kaç artacak? Ama bir
        işletme için bütçeye yazılacak asıl rakam, net ücret değil;
        işverenin o çalışan için fiilen cebinden çıkan toplam tutar.
        İkisi aynı şey değil ve aradaki fark göründüğünden büyük.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        28.075 TL değil, 40.875 TL
      </h2>
      <p>
        2026 yılında asgari ücretli bir çalışanın eline geçen net tutar
        28.075,50 TL. Ancak işveren bu çalışan için sadece bu tutarı
        değil, SGK primi ve işsizlik sigortası işveren payını da
        ödüyor. Resmî tabloya göre teşviksiz toplam maliyet 40.874,63
        TL&apos;ye çıkıyor; yani işveren, çalışanın eline geçen her 100
        TL için ek olarak yaklaşık 45,6 TL daha ödüyor. Bu fark, yeni
        bir işe alım kararı verirken ya da mevcut kadroyu bütçelerken
        çoğu zaman gözden kaçan kalem.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Teşvik, farkı küçültüyor ama ortadan kaldırmıyor
      </h2>
      <p>
        İmalat sektöründe faaliyet gösteren ve şartları sağlayan
        işverenler için 2026 sonuna kadar uygulanan 5 puanlık SGK prim
        indirimi, bu toplam maliyeti 39.223,13 TL&apos;ye, farkı ise
        yüzde 39,7&apos;ye kadar indiriyor. Yine de bu indirimden
        otomatik olarak yararlanılmıyor; sektör kodu, prim borcu
        durumu ve sigortalı bildirim şartları gibi kriterlerin önceden
        kontrol edilmesi gerekiyor. Teşvikten habersiz olan ya da
        şartları karşılamadığını sonradan fark eden işletme, bütçesine
        baştan yanlış bir rakam koymuş oluyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Bütçeye yazılacak satır, komisyonun açıklayacağı rakam değil
      </h2>
      <p>
        Komisyon kararını 31 Aralık&apos;a kadar açıkladığında
        manşetlerde yine net ücretteki artış oranı konuşulacak. Ancak
        işletmelerin 2027 personel bütçesinde doğru planlama
        yapabilmesi için takip etmesi gereken rakam, o net artışın
        toplam işveren maliyetine ne kadar yansıyacağı ve hangi
        teşviklerin bu maliyeti ne ölçüde azaltabileceği. Karar
        açıklanmadan önce bu hesabı netleştirmiş bir işletme, yeni yılın
        ilk bordrosunu sürprizle değil, önceden hazırlanmış bir
        tabloyla karşılıyor.
      </p>
    </MakaleLayout>
  );
}
