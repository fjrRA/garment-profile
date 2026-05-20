import type { OrderFlowItem } from "@/types";

export const orderFlow: OrderFlowItem[] = [
  {
    step: "01",
    title: "Konsultasi Kebutuhan",
    description:
      "Diskusikan jenis produk, jumlah pesanan, bahan, desain, ukuran, dan kebutuhan produksi melalui WhatsApp.",
  },
  {
    step: "02",
    title: "Kirim Desain atau Referensi",
    description:
      "Customer dapat mengirim file desain, logo, contoh produk, atau referensi model yang ingin dibuat.",
  },
  {
    step: "03",
    title: "Estimasi Harga & Waktu",
    description:
      "Kami bantu hitungkan estimasi biaya dan waktu pengerjaan berdasarkan jenis produk dan detail pesanan.",
  },
  {
    step: "04",
    title: "Proses Produksi",
    description:
      "Pesanan masuk ke tahap produksi sesuai detail yang telah disepakati bersama customer.",
  },
  {
    step: "05",
    title: "Quality Control",
    description:
      "Produk dicek kembali dari sisi jahitan, ukuran, finishing, dan kesesuaian detail produksi.",
  },
  {
    step: "06",
    title: "Pengiriman / Pengambilan",
    description:
      "Pesanan siap dikirim ke alamat customer atau diambil langsung sesuai kesepakatan.",
  },
];