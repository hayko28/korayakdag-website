import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "isyeri-kirasinda-15-gunluk-bildirim-suresi"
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
        Bir perakende zinciri, üç yıl önce imzaladığı mağaza kira
        sözleşmesinin Aralık sonunda bittiğini biliyordu ve o tarihe kadar
        hem kirayı yeniden pazarlığa açmayı hem de alternatif bir lokasyonu
        değerlendirmeyi planlıyordu. Sözleşme bitim tarihine on gün kala
        mülk sahibine yazılı bildirim göndermeyi düşündüğünde, hukuk
        danışmanının verdiği cevap planı tamamen değiştirdi: o tarih çok
        geçti, sözleşme kendiliğinden bir yıl daha uzamıştı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Kanun, sessizliği kiracının aleyhine yorumluyor
      </h2>
      <p>
        Türk Borçlar Kanunu&apos;nun 347. maddesi, çatılı işyeri
        kiralarında belirli süreli bir sözleşmenin süresinin bitiminden en
        az 15 gün önce kiracı tarafından yazılı bildirimde bulunulmadıkça,
        sözleşmenin aynı koşullarla bir yıl için uzatılmış sayılacağını
        düzenliyor. Kiracı hiçbir şey yapmazsa kanun susmuyor, tam tersine
        sözleşmeyi otomatik olarak yeniliyor; bildirim yükümlülüğü
        kiraya verenden değil kiracıdan bekleniyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        15 gün, takvimde sanıldığından önce geliyor
      </h2>
      <p>
        Çoğu işletme bu süreyi sözleşmenin bitim tarihine yakın bir hatırlatma
        olarak zihninde tutuyor, oysa yazılı bildirimin karşı tarafa
        ulaşması, hazırlanması ve varsa noter kanalıyla gönderilmesi zaman
        alıyor. Taşınma, yeniden pazarlık veya başka bir lokasyona geçme
        kararı sözleşme bitiminden bir ay öncesine kadar netleşmemişse, 15
        günlük pencere fiilen çok daha dar bir sürede kapanıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Uzayan sözleşme aynı koşullarla devam ediyor
      </h2>
      <p>
        Bildirim yapılmadığında kira, önceki sözleşmedeki bedel ve şartlarla
        bir yıl daha geçerli kalıyor; bu süre içinde yalnızca kira artış
        oranı güncellenebiliyor, sözleşmenin diğer koşulları değişmiyor.
        Kiracı için bu durum, piyasa koşulları veya işletmenin büyüme planı
        ne olursa olsun bir yıl boyunca aynı lokasyona ve aynı sözleşmeye
        bağlı kalmak anlamına geliyor.
      </p>
    </MakaleLayout>
  );
}
