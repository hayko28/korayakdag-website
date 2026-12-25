import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "asgari-ucret-destegi-genelge-cikmadan-butce-riski"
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
        Asgari Ücret Tespit Komisyonu&apos;nun üçüncü toplantısının
        ardından Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan, 22
        Aralık 2026&apos;da 2027 yılı asgari ücretini açıkladı: net
        36.521,10 TL, brüt 42.966 TL, bir önceki yıla göre yaklaşık
        yüzde 30&apos;luk bir artış. Haberlerin büyük kısmı burada
        bitti. Ancak aynı açıklamanın içinde geçen ikinci bir rakam,
        işletmelerin 2027 personel bütçesi için net artış oranından
        daha belirleyici olabilir.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        2.270 TL&apos;lik destek, çalışana değil işverene gidiyor
      </h2>
      <p>
        Bakan Işıkhan, aynı açıklamada 2027&apos;de işverene yönelik
        asgari ücret desteğinin aylık 2.270 TL olarak uygulanacağını
        söyledi. Bu tutar çalışanın maaşına eklenmiyor; işverenin
        SGK&apos;ya ödeyeceği prim tutarından düşülüyor, aradaki farkı
        İşsizlik Sigortası Fonu karşılıyor. Yani net ücretteki artış ne
        kadar yüksek görünürse görünsün, işverenin fiilen cebinden
        çıkan tutar bu destek sayesinde bir miktar geriliyor; en azından
        destekten yararlanabilen işletmeler için.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        "Kimler yararlanabilir" sorusunun cevabı henüz yok
      </h2>
      <p>
        Tutar ve 1 Ocak 2027 başlangıç tarihi netleşmiş olsa da, bu
        desteğin hangi işverene, hangi koşullarla tanınacağını
        belirleyen SGK genelgesi bu yazının yazıldığı tarihte henüz
        yayımlanmadı. Geçmiş yıllardaki uygulamalara bakıldığında
        destek hiçbir zaman koşulsuz gelmedi: sigortalı sayısının bir
        önceki döneme göre azalmaması, işyerinin prim borcunun
        bulunmaması, sigortalıların zamanında ve eksiksiz bildirilmesi
        gibi şartlar arandı. Ayrıca destek başvuru gerektirmiyor,
        şartları sağlayan işyerinin primi SGK sistemi üzerinden
        kendiliğinden düşülüyor; ama bu da şartları önceden bilmeyi
        gereksiz kılmıyor, tam tersine daha kritik hale getiriyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Bütçeye yazılacak rakam, genelge çıkana kadar geçici
      </h2>
      <p>
        2027 personel bütçesini brüt 42.966 TL üzerinden, desteği
        otomatik ve garanti sayarak kapatan bir işletme, iyimser bir
        tablo çıkarmış olabilir. SGK genelgesi yayımlandığında
        şartların bir kısmını karşılamadığı ortaya çıkarsa, o tabloyu
        yılın ilk ayında yeniden açmak zorunda kalır. Asıl ihtiyatlı
        yaklaşım, genelge yayımlanana kadar bütçede hem destekli hem
        desteksiz senaryoyu yan yana tutmak ve sigortalı bildirimleri
        ile prim ödemelerini şimdiden gözden geçirmek.
      </p>
    </MakaleLayout>
  );
}
