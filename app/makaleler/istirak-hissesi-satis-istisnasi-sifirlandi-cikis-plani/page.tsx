import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "istirak-hissesi-satis-istisnasi-sifirlandi-cikis-plani"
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
        Bir holding, kurduğu bir teknoloji şirketindeki payını satmak için
        görüşmelere oturduğunda, masadaki fiyat kadar önemli bir varsayıma
        daha güveniyordu: satış kazancının yarısı vergiden istisna olacaktı.
        Finans ekibinin net kazanç hesabı, büyük ölçüde bu varsayım üzerine
        kuruluydu.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Karar, yayımlandığı gün yürürlüğe girdi
      </h2>
      <p>
        31 Aralık 2026 tarihli Resmi Gazete&apos;de yayımlanan 12188 sayılı
        Cumhurbaşkanı Kararı, Kurumlar Vergisi Kanunu&apos;nun 5/1-e
        maddesindeki istisna oranını yüzde 50&apos;den yüzde 0&apos;a
        indirdi. İstisna, en az iki tam yıl aktifte tutulan iştirak hissesi,
        kurucu senedi, intifa senedi, rüçhan hakkı ve girişim sermayesi
        yatırım fonu katılma paylarının satış kazancına uygulanıyordu. Karar
        aynı gün yürürlüğe girdiği için satış tarihini birkaç gün kaydırmanın
        bile artık bir karşılığı kalmadı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Fark yalnızca oranda değil
      </h2>
      <p>
        Önceki düzende 10 milyon TL&apos;lik bir satış kazancının 5 milyon
        TL&apos;si hiç vergi matrahına girmiyordu. Yeni düzende aynı kazancın
        tamamı kurumlar vergisine tabi. Yıllar içinde büyüttüğü bir iştiraki
        ya da ortaklık payını satarak değerini nakde çevirmeyi planlayan orta
        ölçekli bir grup için bu fark, satış fiyatı kadar net kazanç
        hesabını da değiştiriyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Çıkış planı artık takvimle de ilgili
      </h2>
      <p>
        Satış kararını yıllar önce veren ama zamanlamayı piyasa koşullarına
        bırakan şirketler için bu değişiklik bir hatırlatma niteliğinde:
        vergi mevzuatındaki istisna ve teşvikler kalıcı değil, bir
        Cumhurbaşkanı kararıyla aynı gün değişebiliyor. Bir iştiraki ya da
        ortaklık payını satışa çıkarmadan önce sorulması gereken soru artık
        yalnızca &quot;kaça satarız&quot; değil, &quot;bugünkü mevzuat bu
        satışı nasıl vergilendiriyor&quot; olmalı.
      </p>
    </MakaleLayout>
  );
}
