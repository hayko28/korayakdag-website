import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "bilge-yerli-yapay-zeka-kobiler-icin-anlami"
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
        Yerli bir büyük dil modelinin varlığı, &quot;kullanılır mı&quot;
        sorusundan önce daha can alıcı bir soruyu gündeme getiriyor: şirketin
        yapay zekaya yapıştırdığı metin, hangi sunucuya gidiyor?
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        11 Aralık&apos;ta sessizce başlayan bir dönüşüm
      </h2>
      <p>
        TÜBİTAK BİLGEM&apos;in geliştirdiği Türkçe büyük dil modeli ailesi
        BİLGE, 11 Aralık 2026 Cuma günü bilge.gov.tr üzerinden fiilen
        kullanıma açıldı. Model ailesindeki beş modelden üçü ücretsiz
        indirilebiliyor ve kullanıcının kendi bilgisayarında ya da kendi
        sunucusunda çalışabiliyor. TÜBİTAK, girilen komut ve belgelerin
        kendi sunucularına hiç aktarılmadığını belirtiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        KOBİ&apos;ler için asıl fark bu satırda saklı
      </h2>
      <p>
        Danışmanlık sürecinde son bir yılda en çok duyulan çekincelerden
        biri, ChatGPT veya benzeri bir araca müşteri sözleşmesi, finansal
        tablo ya da personel dosyası yapıştırmanın KVKK açısından ne kadar
        güvenli olduğu. Bu soru genelde teorik kalıyor, çünkü çoğu bulut
        tabanlı modelde veri şirketin kontrolü dışındaki bir sunucuya
        gidiyor. Kendi sunucusunda çalışabilen bir modelin varlığı, bu
        tartışmayı teorikten çıkarıp somut bir seçeneğe dönüştürüyor:
        mahremiyet artık modelin yeteneğiyle değil, nerede çalıştığıyla
        ölçülebiliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Ama hazır olduğu anlamına gelmiyor
      </h2>
      <p>
        Modelin yayına açılması, kurumsal lisans ve destek koşullarının
        netleştiği anlamına gelmiyor. Büyük bir yazılım sağlayıcısının
        yıllardır verdiği entegrasyon, versiyon güncellemesi ve teknik
        destek güvencesi henüz aynı olgunlukta değil. Bu yüzden Türkçe
        metin işleme veya özetleme ihtiyacı olan bir şirket için en doğru
        adım, kritik bir süreci hemen devretmek değil, düşük riskli bir iç
        işte küçük bir pilot denemesi.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">Kısacası</h2>
      <p>
        BİLGE&apos;nin asıl haberi bir modelin yetenek karşılaştırmasında
        değil, veri mahremiyetinin artık bir seçenek haline gelmiş
        olmasında. Hangi KOBİ&apos;nin bu seçeneği fark edip erken deneyeceği,
        hangisinin bir yıl sonra aynı soruyu yeniden soracağı ise başka bir
        mesele.
      </p>
    </MakaleLayout>
  );
}
