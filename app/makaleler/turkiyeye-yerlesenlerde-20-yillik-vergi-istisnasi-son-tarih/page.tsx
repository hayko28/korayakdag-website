import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "turkiyeye-yerlesenlerde-20-yillik-vergi-istisnasi-son-tarih"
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
        Yurt dışından Türkiye&apos;ye yerleşmeyi planlayan bir girişimci ya da
        yönetici bana genelde tek bir soruyla geliyor: &quot;Yurt dışındaki
        şirketimden gelen kâr payı burada vergilendirilecek mi?&quot;
        7582 sayılı Kanun&apos;la Gelir Vergisi Kanunu&apos;na eklenen
        mükerrer 20/D maddesi, bu soruya oldukça cömert bir cevap veriyor:
        Türkiye&apos;de yerleşmiş sayılmadan önceki son üç takvim yılında
        Türkiye&apos;de ikametgahı ve vergi mükellefiyeti bulunmayan bir
        gerçek kişinin yurt dışından elde ettiği kazanç ve iratlar, tam 20 yıl
        boyunca gelir vergisinden istisna. Ama bu hakkın otomatik geldiğini
        düşünenler, yıl sonuna doğru beklenmedik bir sürprizle karşılaşıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Hak otomatik değil, başvuruyla kazanılıyor
      </h2>
      <p>
        333 seri no&apos;lu Gelir Vergisi Genel Tebliği&apos;nin usul ve
        esasları ortaya koyması, bu istisnayı bana göre sıradan bir muafiyet
        maddesinden ayıran asıl yer. İstisnadan yararlanmak isteyen kişinin,
        Türkiye&apos;de yerleşmiş sayıldığı takvim yılının sonuna kadar bağlı
        bulunduğu vergi dairesine başvurup &quot;Yurt Dışından Elde Edilen
        Kazanç ve İratlar İçin İstisna Belgesi&quot;ni alması gerekiyor.
        Tebliğdeki örnek açık: 2028&apos;de yerleşen biri 2030&apos;da
        başvurursa, süre 2028 sonunda dolduğu için belge hiç verilmiyor.
        Yani gerçek şartları taşımak yetmiyor, takvimi kaçırmamak da ayrı bir
        şart.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        31 Aralık neden bu yıl yerleşenler için kritik
      </h2>
      <p>
        Madde 1 Ocak 2026&apos;dan itibaren yerleşmiş sayılanlara uygulandığı
        için, bu yıl ilk kez gerçek bir vade geliyor: 2026 içinde, son iki ay
        hariç yerleşmiş sayılan biri için başvuru süresi 31 Aralık
        2026&apos;da bitiyor. Kasım-Aralık ayında yerleşenlere ise bir
        nefeslik ek süre tanınmış; onlar için son tarih 2027&apos;nin şubat
        ayı sonu. Aradaki iki aylık fark küçük görünse de, yılın son
        haftasında fark edilince telaşla halledilecek bir evrak işi değil,
        önceden planlanması gereken bir takvim meselesi.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Mükellefiyetin türü de en az tarih kadar belirleyici
      </h2>
      <p>
        Danışmanlık sürecinde gözden kaçan bir başka ayrıntı daha var:
        yerleşmeden önce Türkiye&apos;de gayrimenkul ya da menkul sermaye
        iradı nedeniyle mükellef olmak istisnaya engel sayılmıyor, ama ücret
        geliri veya ticari kazanç nedeniyle mükellefiyeti olanlara belge
        verilmiyor. Aynı ay aynı şehre taşınan, görünüşte benzer iki kişi,
        geçmişteki mükellefiyetinin türüne göre birbirinden tamamen farklı
        bir vergi faturasıyla karşılaşabiliyor. Takvimi doğru okumak, şartları
        bilmekten bazen daha değerli.
      </p>
    </MakaleLayout>
  );
}
