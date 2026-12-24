import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "yil-sonu-kullan-kaybet-butce-mantiginin-bedeli"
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
        Aralık ayının son haftasında birçok şirkette aynı sahne tekrar eder:
        elinde kullanılmamış bütçesi kalan departmanlar, yıl kapanmadan bu
        tutarı eritmenin yolunu arar. Danışmanlık sürecinde bu tabloyla sık
        karşılaşılıyor; orta ölçekli bir üretim firmasının satın alma
        departmanı geçtiğimiz hafta, gerçek ihtiyacı karşılamayan üç yazılım
        lisansı ve bir danışmanlık raporu siparişi verdi. Gerekçe her zaman
        aynı: harcanmayan bütçe yeni yıla devretmiyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Sorun yöneticide değil, sistemde
      </h2>
      <p>
        Bu davranışı tek bir yöneticinin savurganlığına bağlamak kolay ama
        yanlış. Asıl neden, birçok şirketin hâlâ kullandığı klasik bütçeleme
        mantığı: &quot;geçen yılın bütçesi artı enflasyon zammı.&quot; Bu
        sistemde harcanmayan bütçe bir başarı değil, bir soru işareti olarak
        okunuyor. Finans departmanı &quot;bu yıl kullanmadıysanız demek ki
        ihtiyacınız yokmuş&quot; diye yorumlayıp gelecek yılki tahsisi
        kısıyor. Tasarruf eden yönetici cezalandırılıyor, yıl sonunda hızlıca
        harcayan yönetici ödüllendiriliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Bedel sadece o lisanslar değil
      </h2>
      <p>
        Gerçek maliyet, gereksiz yere alınan birkaç yazılım lisansından çok
        daha büyük. Bu döngü şirket içinde net bir sinyal üretiyor: dikkatli
        harcama planlaması yerine yıl sonu telaşını ödüllendiren bir kültür.
        Zamanla ekipler, bütçeyi ihtiyaca göre değil, &quot;kaybetmemek
        için&quot; yönetmeyi öğreniyor; bu da orta vadede şirketin kaynak
        tahsisini gerçek önceliklerden koparıyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Sıfır tabanlı bütçeleme neden daha zor ama daha doğru
      </h2>
      <p>
        Sıfır tabanlı bütçeleme ilk bakışta daha yorucu görünüyor, çünkü her
        kalemin geçen yılın alışkanlığıyla değil bu yılın gerçek ihtiyacıyla
        savunulmasını şart koşuyor. Ama tam da bu yüzden yıl sonu telaşını
        değil disiplini ödüllendiriyor; harcanmayan bütçe bir ceza değil, iyi
        planlamanın kanıtı haline geliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">Kısacası</h2>
      <p>
        Bir şirketin bütçe tablosuna bakmadan önce sorulması gereken soru, ne
        kadar harcandığı değil hangi davranışın ödüllendirildiği. Yıl sonunda
        tükenen bütçe, çoğu zaman kötü yönetimin değil, yanlış kurgulanmış bir
        teşvik sisteminin sonucu.
      </p>
    </MakaleLayout>
  );
}
