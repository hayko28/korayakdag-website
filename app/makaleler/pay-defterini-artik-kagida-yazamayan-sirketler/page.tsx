import { Metadata } from "next";
import MakaleLayout from "@/components/MakaleLayout";
import { MAKALELER } from "@/lib/makale-data";

const meta = MAKALELER.find(
  (m) => m.slug === "pay-defterini-artik-kagida-yazamayan-sirketler"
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
        2026&apos;da kurulan bir girişimin avukatı, ilk ortaklar kurulu
        toplantısına hazırlanırken alışılmış bir refleksle hareket ediyor:
        pay defterini bastırıp ciltletmek için matbaayı arıyor. Cevap kısa
        geliyor, bu şirket için artık böyle bir defter yok.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Kağıt defter değil, elektronik sistem
      </h2>
      <p>
        Ticaret Bakanlığı&apos;nın düzenlemesiyle 1 Ocak 2026&apos;dan sonra
        ticaret siciline tescil edilen tüm şirketler, pay defterini ve genel
        kurul toplantı ve müzakere defterini kağıt yerine Elektronik Ticari
        Defter Sistemi (ETDS) üzerinden tutmak zorunda. Sistemde oluşturulan
        genel kurul kararları ve pay defteri kayıtları için noter onayı da
        aranmıyor. Zorunluluğun dışında bırakılan tek defter, hâlâ isteğe
        bağlı kalan yönetim kurulu karar defteri.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Eski şirketler için seçimlik, yeniler için zorunlu
      </h2>
      <p>
        2025 ve öncesinde kurulan şirketler için bu geçiş hâlâ ihtiyari;
        Mersis üzerinden bir kutucuğu işaretlemek, defterleri ETDS&apos;ye
        taşımak için yetiyor. Asıl fark bu yıl kuruluşunu tamamlayan
        şirketlerde ortaya çıkıyor: onlar için seçenek yok, defterler
        baştan itibaren elektronik sistemde açılmak zorunda.
      </p>

      <h2 className="mt-2 text-2xl font-bold text-[#071A2F]">
        Soru genel kurul gününde değil, kuruluş anında sorulmalı
      </h2>
      <p>
        Bu yıl kurulan binlerce şirket şimdi, ilk genel kurullarına
        hazırlanırken bu zorunluluğu matbaadan değil sicil memurundan
        öğreniyor. Bir şirketin kuruluş evrakı ne kadar eksiksiz
        hazırlanmış olursa olsun, ortaklık yapısının resmi kaydının artık
        nerede tutulduğu sorusu, genel kurul gününden önce cevaplanmalı.
      </p>
    </MakaleLayout>
  );
}
