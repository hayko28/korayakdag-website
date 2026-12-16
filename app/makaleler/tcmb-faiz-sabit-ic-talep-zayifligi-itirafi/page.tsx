import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "tcmb-faiz-sabit-ic-talep-zayifligi-itirafi"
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
        Merkez Bankası&apos;nın 10 Aralık&apos;ta açıkladığı kararla
        politika faizi beklendiği gibi yüzde 36&apos;da sabit kaldı.
        Reuters anketine katılan on yedi ekonomistin tamamı zaten bu
        sonucu öngörmüştü; piyasalar için burada bir sürpriz yoktu.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Sürpriz, karar metninin kendisinde
      </h2>
      <p>
        TCMB&apos;nin karar metninde enflasyondaki düşüşün nedeni ilk
        kez bu kadar açık şekilde iç talepteki zayıf seyire bağlandı.
        İktisadi faaliyet verilerinin ve arz şoklarının yurt içi
        fiyatlara sınırlı yansıdığı, bunun da iç talebin zayıflığına
        işaret ettiği belirtildi. Bir önceki Enflasyon Raporu&apos;nda
        da benzer bir tespit vardı: yurt içi talep koşulları
        dezenflasyon sürecine katkı sağlamaya devam ediyor. Yani
        fiyatlar sadece sıkı para politikası yüzünden değil, tüketicinin
        ve işletmenin harcama gücü daraldığı için de yavaşlıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        &quot;Faiz düşerse talep geri gelir&quot; varsayımının riski
      </h2>
      <p>
        Birçok şirketin 2027 bütçesi, faiz indirimiyle birlikte talebin
        kendiliğinden canlanacağı varsayımı üzerine kuruluyor. Ama
        Merkez Bankası&apos;nın kendi teşhisi bu varsayımı zayıflatıyor:
        talep zaten faiz yüksekken de düşüktü, talebin düşük kalması
        bizzat enflasyonun gerilemesinin sebeplerinden biri sayılıyor.
        Faiz indirildiğinde finansman maliyeti düşer, bu doğru; ama
        müşterinin harcama isteği otomatik olarak geri gelmeyebilir.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        2027 bütçesinde gözden geçirilmeye değer üç varsayım
      </h2>
      <p>
        Fiyatlama stratejisi faiz kararından bağımsız kurgulanmalı;
        indirim beklentisiyle ertelenen zam ya da iskonto kararları,
        talep zayıfken geri tepebilir. Mevcut müşteriyi elde tutmanın
        maliyeti yeni müşteri kazanmanın maliyetinden ayrı
        bütçelenmeli, çünkü zayıf talep ortamında müşteri kaybı daha
        pahalıya mal oluyor. Stok ve üretim planı da &quot;talep geri
        gelecek&quot; beklentisi yerine mevcut sipariş hızına göre
        kurulmalı. Bir sonraki PPK toplantısı 21 Ocak 2027&apos;de; o
        güne kadar geçecek altı haftayı faiz kararını beklemekle değil,
        bu üç varsayımı gözden geçirmekle geçirmek daha değerli
        olabilir.
      </p>
    </MakaleLayout>
  );
}
