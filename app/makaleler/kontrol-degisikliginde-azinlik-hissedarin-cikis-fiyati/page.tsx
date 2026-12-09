import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "kontrol-degisikliginde-azinlik-hissedarin-cikis-fiyati"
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
        Sermaye Piyasası Kurulu&apos;nun 1 Aralık 2026 tarihli bülteninde
        teknik görünen ama arka planında sade bir soru barındıran bir
        onay vardı. Corex Ports and Terminals Dilovası Liman
        İşletmeleri, Polisan Holding&apos;in yüzde 77,7268&apos;lik
        payını devralıp şirketin yönetim kontrolünü ele geçirdi. Bu
        devrin hemen ardından, geri kalan pay sahiplerine zorunlu bir
        çıkış teklifi hazırlandı ve kurul bu teklifin bilgi formunu
        onayladı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Fiyatı kim, nasıl belirledi
      </h2>
      <p>
        Teklif fiyatı iki ayrı hesaptan yüksek olanı esas alıyor: pay
        başına 25,27 TL ile, işlem tarihinden önceki iş günü TCMB döviz
        alış kuruyla hesaplanacak 0,54026945 ABD doları karşılığı TL
        tutarı. Yani azınlık pay sahibi, kontrol değişikliği sırasında
        sadece şirketin değerine karşı değil, kur hareketine karşı da
        korunmuş oluyor. Bu formülü kurul değil, sermaye piyasası
        mevzuatının zorunlu pay alım teklifi rejimi belirliyor;
        şirketin veya yeni kontrol sahibinin bu konuda bir tercih hakkı
        yok.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Halka açık olmayan bir ortaklıkta aynı soru farklı cevaplanıyor
      </h2>
      <p>
        Danışmanlık sürecinde en sık karşılaşılan durum, iki veya üç
        ortaklı bir şirkette ortaklardan birinin payını üçüncü bir
        tarafa satmak istemesi. Halka açık şirketlerdeki gibi bir
        yasal çıkış fiyatı formülü burada yok. Sözleşmede
        &quot;birlikte satış hakkı&quot; (tag-along) veya
        &quot;birlikte satışa zorlama&quot; (drag-along) maddesi
        önceden yazılmamışsa, kalan ortağın elindeki payın fiyatını
        hangi yöntemle, hangi tarihte ve kime göre hesaplayacağı
        sorusu, satış anında müzakere masasına bırakılıyor; genelde de
        satan tarafın değil, alan tarafın önerdiği rakamdan başlanıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Asıl mesele kontrol değişikliğinin kendisi değil
      </h2>
      <p>
        Polisan örneğinde azınlık pay sahibinin elini güçlendiren şey,
        bir krizden sonra alınan bir karar değil, mevzuatın kontrol
        değişikliğinden önce zaten var olan bir güvencesi. Halka açık
        olmayan bir şirkette bu güvenceyi kanun vermiyor; ortaklar
        sözleşmesine kim, ne zaman yazarsa o geçerli oluyor. Bu maddeyi
        şirket kurulurken değil, bir satış teklifi masaya geldiğinde
        yazmaya çalışan ortak, o anda artık tarafsız bir pazarlık
        pozisyonunda değil.
      </p>
    </MakaleLayout>
  );
}
