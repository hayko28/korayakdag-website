import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "asgari-ucret-karari-oncesi-butce-senaryosu"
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
        Elli kişilik bir üretim şirketinde Aralık ortasında yapılan bütçe
        toplantısında, 2027 tablosunun personel gideri satırı hâlâ boş
        duruyordu. Finans ekibi diğer tüm kalemleri kapatmıştı, tek bir
        rakam eksikti: asgari ücretteki artış oranı. Asgari Ücret Tespit
        Komisyonu&apos;nun kararı henüz açıklanmamıştı ve toplantı,
        &quot;karar çıkınca tekrar toplanırız&quot; notuyla kapandı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Takvim her yıl aynı noktaya sıkışıyor
      </h2>
      <p>
        Komisyon her yıl Aralık ayında, genellikle dört toplantıyla bir
        araya geliyor; nihai karar genellikle ayın son haftasına, 31
        Aralık&apos;a kadar olan sürece sarkıyor. Yeni tutar ise 1
        Ocak&apos;tan itibaren doğrudan yürürlüğe giriyor. Aradaki üç dört
        haftalık pencerede işletmeler bir yandan yıl sonu işlemlerini
        kapatmaya, bir yandan da gelecek yılın bütçesini kurmaya çalışıyor;
        personel gideri en büyük kalemlerden biri olduğu için bu
        belirsizlik bütçenin tamamını askıda bırakıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Tek rakamı beklemek yerine üç senaryo kurmak
      </h2>
      <p>
        Danışmanlık sürecinde işe yarayan yöntem, kararı beklemek değil,
        üç ayrı senaryoyla bütçeyi önceden kurmak oluyor. Düşük artış
        senaryosunda nakit akışı ve kâr marjı üzerindeki etki sınırlı
        kalıyor. Orta senaryoda hangi ürün veya hizmetin fiyatına ne zaman
        yansıtılacağı netleştiriliyor. Yüksek senaryoda ise hangi gider
        kaleminden ne kadar tasarruf edileceği, hangi yatırımın bir
        çeyreklik ertelenebileceği önceden işaretleniyor. Üç tablo da
        hazırlandığında şirket, kararın hangi aralıkta çıkacağını tahmin
        etmeye değil, hangi aralıkta ne yapacağını bilmeye odaklanıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Karar günü geldiğinde fark netleşiyor
      </h2>
      <p>
        Komisyon kararını açıkladığı gün, elinde üç senaryosu olan bir
        şirket için iş, doğru senaryoyu seçip ilgili rakamı tabloya
        işlemekten ibaret kalıyor. Böyle bir hazırlığı olmayan şirket ise
        bütçeyi o günden itibaren sıfırdan kurmaya başlıyor ve Ocak
        ayının ilk haftasını, yılın on birinci ayında yapılması gereken
        bir işi tamamlamaya çalışarak geçiriyor.
      </p>
    </MakaleLayout>
  );
}
