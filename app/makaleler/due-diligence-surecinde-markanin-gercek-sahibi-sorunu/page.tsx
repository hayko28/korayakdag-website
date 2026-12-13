import { Metadata } from "next";
import Link from "next/link";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "due-diligence-surecinde-markanin-gercek-sahibi-sorunu"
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
        Bir şirket satın alma görüşmesinde fiyatta anlaşmak, çoğu zaman
        sürecin en kolay kısmı sanılır. Asıl zorluk, hedef şirketin
        anlattığı tablonun arkasında başka bir şey olup olmadığını
        doğrulamakta, yani{" "}
        <Link
          href="/blog/due-diligence-nedir-sirket-satin-alma-birlesme-oncesi-durum-tespiti-2026"
          className="text-orange-600 underline"
        >
          due diligence
        </Link>{" "}
        sürecinde ortaya çıkar.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Bilançoda değil, marka sorgusunda çıkan risk
      </h2>
      <p>
        Due diligence raporlarında tekrar eden bulgulardan biri, gizli
        borçlardan ya da dava dosyalarından çok daha sessiz ilerliyor.
        Hedef şirket yıllardır aynı isimle, aynı logoyla piyasada
        tanınıyor olabilir. Ama Türk Patent ve Marka Kurumu&apos;ndaki
        tescil kaydına bakıldığında, markanın sahibi çoğu zaman şirketin
        kendisi değil; kurucu ortaklardan biri, eski bir iştirak ya da
        yıllar önce kapanmış başka bir şirket çıkabiliyor.
      </p>
      <p>
        Bu durum, şirketin kuruluş sürecinde kimsenin fark etmeden
        bıraktığı sıradan bir eksiklik gibi görünür. Ama bir satın alma
        işleminde aynı eksiklik, alıcının asıl satın almak istediği
        değerin elinden kayması anlamına gelebilir.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Değer markadaysa, risk de oradadır
      </h2>
      <p>
        Özellikle marka değeri yüksek, tüketiciye yakın sektörlerde hedef
        şirketin değerinin büyük kısmı zaten o isimden geliyordur. Marka
        hukuken şirkete değil bir şahsa aitse, alıcı işlemi kapattıktan
        sonra o ismi kullanmaya devam edip etmeyeceğini garanti
        edemeyebilir; satıcı tarafın iyi niyetine bağlı kalır. Mülkiyeti
        netleştirmeden kapanan bir işlemde, sözleşmedeki fiyat üzerinde
        anlaşmak, aslında sahibi olunmayan bir varlığı devralmak anlamına
        gelebilir.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Soru pazarlık masasında değil, sorgu ekranında sorulur
      </h2>
      <p>
        Bu yüzden hukuki due diligence listesinin en başında, genelde en
        az konuşulan ama en çok maliyet taşıyan bir soru durur: marka,
        patent, alan adı gibi görünmeyen varlıkların tescil kaydı
        gerçekten kimin üzerine? Cevap, pazarlık masasında değil, işlem
        kapanmadan önce TÜRKPATENT sorgu ekranında aranmalı.
      </p>
    </MakaleLayout>
  );
}
