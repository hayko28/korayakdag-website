import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "sirket-birlesmesinde-ttk-155-kolayligi"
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
        Bir şirketler topluluğu, zaman içinde ayrı ayrı kurduğu iki alt
        şirketi tek çatı altında toplamaya karar verdiğinde, yönetim kurulunun
        aklına ilk gelen genelde aylar süren bir süreç oluyor: birleşme
        raporu, bağımsız denetim, ortaklara tebliğ edilecek kalın bir
        sözleşme, sonunda bir genel kurul. Danışmanlık ekibinin sorduğu tek
        soru bu tabloyu değiştirebiliyor: devralan şirket, devrolunan
        şirketin oy hakkı veren tüm paylarına sahip mi?
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Yüzde 100 hisseye sahip olmak süreci nasıl kısaltıyor
      </h2>
      <p>
        Türk Ticaret Kanunu&apos;nun 155. maddesi, tam da bu durumu
        düzenliyor. Devralan şirket, devrolunan şirketin oy hakkı veren tüm
        paylarına sahipse birleşme raporu hazırlanmıyor, bağımsız denetim
        istenmiyor, genel kurul onayı aranmıyor; karar yönetim kurulunun
        kendi kararıyla alınabiliyor. Pay oranı yüzde 90&apos;a düştüğünde de
        aynı kolaylığın büyük bölümü geçerliliğini koruyor, tek fark azınlık
        paydaşlara tescilden otuz gün önce inceleme hakkı tanınması
        gerekliliği.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Kolaylık her şirket türüne uygulanmıyor
      </h2>
      <p>
        Bu kısayol yalnızca sermaye şirketleri arasında geçerli; anonim ve
        limited şirketler bu maddeden yararlanabilirken, bir kolektif ya da
        adi komandit şirket aynı maddeye dayanarak kısa yolu kullanamıyor.
        Şirketler topluluğu içindeki yapı, hangi şirketin hangi türde
        kurulduğuna bakılmadan planlanırsa, birleşme aşamasında beklenmedik
        bir sürpriz çıkabiliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Rekabet Kurulu ayrı bir kapı
      </h2>
      <p>
        Şirket içi süreç ne kadar sadeleşirse sadeleşsin, tarafların ciroları
        4054 sayılı Kanun&apos;daki eşikleri aşıyorsa Rekabet Kurulu&apos;na
        bildirim yükümlülüğü ayrıca devam ediyor; bu onay, iç karar
        mekanizmasından bağımsız bir süreç olarak tescilden önce tamamlanmak
        zorunda. Holding yapısını sadeleştirmek isteyen bir grup için asıl
        soru artık sürecin ne kadar süreceği değil, hangi adımın zaten
        atlanabilir olduğu.
      </p>
    </MakaleLayout>
  );
}
