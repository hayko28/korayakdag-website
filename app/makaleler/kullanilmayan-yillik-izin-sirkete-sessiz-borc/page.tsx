import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "kullanilmayan-yillik-izin-sirkete-sessiz-borc"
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
        Aralığın son haftasında bir ofise uğrayan, genelde hep aynı sahneyle
        karşılaşır. Toplantı odaları boş, e-posta otomatik yanıtlarında
        &quot;izindeyim&quot; mesajları art arda sıralanmış, kahve
        makinesinin başında normalde beş kişi varken bir kişi duruyor. Çoğu
        kişi bu manzarayı yılbaşı tembelliğine bağlar. Asıl sebep ise
        İK&apos;nın her Aralık ayında yaptığı, görünenden çok daha ciddi bir
        hesaplamada saklı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        İK neden izin kullandırmak için ısrar ediyor
      </h2>
      <p>
        Aralık ayı geldiğinde birçok şirkette aynı mesaj dolaşır:
        &quot;Kullanılmayan izinlerinizi yıl bitmeden planlayın.&quot; Bu
        nezaketten çok, bilanço disiplininden kaynaklanır. Çünkü kullanılmayan
        her izin günü, kurumun defterinde bir yere yazılması gereken bir
        yükümlülüktür ve bu yük yıldan yıla sessizce büyür.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Yıllık izin neden kendiliğinden &quot;yanmıyor&quot;
      </h2>
      <p>
        İş Kanunu&apos;nun 59. maddesine göre bir çalışanın hak kazanıp
        kullanmadığı yıllık izin süreleri, iş sözleşmesi herhangi bir
        nedenle sona erdiğinde ücrete dönüşüp ödenmek zorundadır. Önemli
        olan ayrıntı şu: bu alacak, çalışan şirkette çalışmaya devam ettiği
        sürece zamanaşımına uğramaz. Zamanaşımı saati ancak iş sözleşmesi
        sona erdiğinde işlemeye başlar. Yani on yıl önce birikmiş, hiç
        kullanılmamış izin günleri bile, çalışan bugün işten ayrılırsa tek
        seferde ücrete dönüşür.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Boş toplantı odalarının arkasındaki risk yönetimi
      </h2>
      <p>
        Çalışan sayısı arttıkça bu birikim bir şirket için küçük bir ayrıntı
        olmaktan çıkar. Onlarca çalışanın yıllardır biriktirdiği kullanılmamış
        izin günleri, toplu bir ayrılma ya da yeniden yapılanma durumunda tek
        seferde nakit akışına yansıyan ciddi bir kalemdir. Aralık ayında
        İK&apos;nın çalışanları izne yönlendirmesi, bu birikimi her yıl
        törpüleyip bir sonraki yıla daha hafif bir yükle girme çabasıdır. Bir
        dahaki Aralıkta boş bir toplantı odasına bakınca, orada tatilden
        fazlası, aslında işletilmiş bir risk yönetimi olduğunu hatırlamakta
        fayda var.
      </p>
    </MakaleLayout>
  );
}
