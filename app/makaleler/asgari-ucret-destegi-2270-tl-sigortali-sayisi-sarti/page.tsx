import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "asgari-ucret-destegi-2270-tl-sigortali-sayisi-sarti"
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
        Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan, 2027 yılı
        asgari ücret desteğini 22 Aralık 2026&apos;da açıkladı: aylık
        2.270 TL. Bir önceki yıla göre yaklaşık yüzde 79&apos;luk bir
        artış ve haber başlıklarının çoğu burada duruyor. Ancak bu
        rakam, işverenin fiilen bu destekten yararlanıp
        yararlanamayacağı konusunda hiçbir şey söylemiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Destek otomatik gelir, ama koşulsuz değildir
      </h2>
      <p>
        SGK&apos;nın 2026 yılı için yayımladığı 2026/8 sayılı
        genelgede destek mekanizmasının mantığı netti: işveren ayrıca
        başvuru yapmıyor, destek SGK tarafından otomatik olarak prim
        borcundan mahsup ediliyor. Ama bu otomatikliğin arkasında sıkı
        bir kıyaslama var. Destekten yararlanılacak ayda, bir önceki
        yılın aynı ayındaki uzun vadeli sigortalı sayısının altında
        bildirim yapan işyeri, o ay için desteğin tamamını
        kaybediyor. İndirim küçülmüyor, sıfırlanıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Küçülen kadro, kaybedilen destek anlamına gelebilir
      </h2>
      <p>
        Bu kural en çok, personel sayısını optimize eden ya da
        mevsimsel daralmaya giden işletmeleri vuruyor. Üç kişiyi işten
        çıkarıp yerine iki kişi alan bir işletme, verimliliğini
        artırmış olabilir; ama SGK&apos;nın baktığı tek şey, geçen
        yılın aynı ayına göre sigortalı sayısının düşüp düşmediği.
        Düştüyse, teşvik o ay için devreye girmiyor. Prim borcu olan
        ama yapılandırmasını düzenli ödeyen işveren desteği almaya
        devam edebiliyor; eksik bildirimini Kurumun ihtarı üzerine 15
        gün içinde düzelten işveren de kaybetmiyor. Asıl risk,
        kadrosunu küçültürken bu kıyas ayını hiç hesaba katmamak.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        2027 genelgesi çıkmadan önce kontrol edilmesi gereken satır
      </h2>
      <p>
        2027 yılına özel SGK genelgesi henüz yayımlanmadı, ancak
        geçmiş yılların uygulama mantığının değişmesini gerektirecek
        bir işaret de yok. Bu nedenle bordro ve insan kaynakları
        ekiplerinin yeni yıla girerken kontrol etmesi gereken ilk
        rakam, 2.270 TL&apos;lik destek tutarı değil; 2026&apos;nın
        aynı ayındaki uzun vadeli sigortalı sayısı. Personel
        planlaması bu kıyasa göre yapılmazsa, yıl ortasında fark edilen
        kayıp yalnızca o ayın değil, geriye dönük talep
        edilemeyen aylarınkinin de kaybı olur.
      </p>
    </MakaleLayout>
  );
}
