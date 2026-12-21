import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "kidem-tazminati-tavaninin-gercek-maliyeti"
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
        Anayasa Mahkemesi&apos;nin 30 Kasım 2026&apos;da Resmi Gazete&apos;de
        yayımlanan kararı, kıdem tazminatı tavanının anayasaya uygun
        olduğunu teyit etti. Karar kendisi sürpriz değildi; asıl dikkat
        çekici olan, üç üyenin muhalefet şerhinde verdiği örnekti, çünkü bu
        örnek yüksek maaşlı yöneticilerin çoğunun fark etmediği bir hesabı
        açık ediyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Maaşa göre değil, memur ikramiyesine göre
      </h2>
      <p>
        Kıdem tazminatı tavanı, çalışanın kendi maaşına değil, en yüksek
        devlet memuruna bir hizmet yılı için ödenecek azami emeklilik
        ikramiyesine bağlı. 2026&apos;nın ikinci yarısında bu tavan, bir
        hizmet yılı için 73.729,87 TL brüt. Aylık brüt maaşı 180 bin TL olan
        ve aynı şirkette 20 yıldır çalışan bir genel müdürü düşünmek yeterli:
        maaşına göre hesapladığında aklındaki rakam 3,6 milyon TL, tavana
        göre gerçek rakam ise 1,47 milyon TL. Aradaki fark işverene kalıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Muhalefet şerhinin verdiği örnek
      </h2>
      <p>
        Davayı Anayasa Mahkemesi&apos;ne taşıyan iş mahkemesinin gerekçesi
        de tam buydu: maaşı tavanın iki katı olan ve 30 yıl çalışan bir
        çalışan, sanki yarısı kadar, yani 15 yıl çalışmış gibi tazminat
        alıyor. Mahkeme çoğunluğu bunu eşitlik ilkesine aykırı bulmadı;
        tavanın her çalışana eşit uygulanmasını yeterli gördü. Üç üyenin
        karşı oyu ise bu eşitliğin, yüksek gelirli çalışan için fiilen bir
        kayba dönüştüğünü vurguladı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">Kısacası</h2>
      <p>
        Tavan her altı ayda bir memur zammıyla güncelleniyor ve çoğu dönem
        enflasyonun gerisinde kalıyor; bu da aradaki farkın yıllar içinde
        kapanmak yerine büyüdüğü anlamına geliyor. Üst düzey bir pozisyonda
        asıl kritik soru, kıdem tazminatının kaç lira olacağı değil, bu
        farkın ikramiye yapısında, hisse planında ya da ayrılma
        anlaşmasında önceden nasıl telafi edildiği.
      </p>
    </MakaleLayout>
  );
}
