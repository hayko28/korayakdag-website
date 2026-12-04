import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "e-ihracat-destegi-500-bin-dolar-esigi-yuzde-50-tavani"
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
        Yıllık e-ihracatı 700 bin dolar seviyesinde kalan bir ev tekstili
        üreticisi, geçen yıl Çevrim İçi Mağaza ve Hedef Ülke e-Ticaret
        Paydaşlarından Alınan Hizmetler Desteği&apos;ne başvurmak istediğinde
        şartın en başında elendi. Eşik 1 milyon dolardı, firmanın hacmi
        oraya ulaşmıyordu. Yurt dışı pazar yeri komisyonları, lojistik ve
        dijital pazarlama kalemlerinin bir kısmı devletten geri alınamadan
        firmanın kendi bütçesinde kaldı.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Eşik yarı yarıya düştü
      </h2>
      <p>
        Ticaret Bakanlığı&apos;nın 1 Aralık 2026&apos;da duyurduğu e-İhracat
        Desteklerine İlişkin Genelge güncellemesiyle bu eşik 1 milyon
        dolardan 500 bin dolara indirildi. Aynı firma bu yıl aynı destek
        kalemine artık başvurabiliyor; yıllık e-ihracat hacmi 500 bin ile 1
        milyon dolar arasında kalan, önceki yıl kapıdan geri çevrilen pek
        çok küçük ve orta ölçekli e-ihracatçı için başvuru ekranı yeniden
        açıldı. Genelgeyle ayrıca destek ödemesi talep edilmeyen yıllar, bir
        defaya mahsus olmak üzere destek süresinin sonuna eklenebiliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Ama bir tavan da geldi
      </h2>
      <p>
        Genelgenin daha az konuşulan maddesi, 1 Ocak 2027&apos;den itibaren
        geçerli olacak yeni bir sınır. Bir firmanın bir yıl içinde
        alabileceği toplam e-ihracat destek tutarı, o yılki e-ihracat
        değerinin yüzde 50&apos;sini aşamıyor. Hızlı büyüyen küçük bir
        e-ihracatçı için bu, destek kapısı genişlerken aynı anda bir üst
        sınırın da devreye girdiği anlamına geliyor.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        2027 bütçesi iki rakamla kurulmalı
      </h2>
      <p>
        Düşen eşik sayesinde bugün ilk kez başvuru yapabilir hale gelen bir
        firma, 2027 destek bütçesini sadece beklenen destek tutarıyla değil,
        kendi e-ihracat hacmiyle de birlikte hesaplamak zorunda. Hacim
        beklenenin altında kalırsa, alınabilecek destek de otomatik olarak
        o yüzde 50&apos;lik tavana çekiliyor.
      </p>
    </MakaleLayout>
  );
}
