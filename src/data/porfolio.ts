import type { PortfolioItem } from "@/types";
import communityUniform from "@/assets/community-uniform.png";
import eventShirt from "@/assets/event-shirt.png";
import jersey from "@/assets/jersey.png";
import poloShirt from "@/assets/polo-shirt.png";
import hoodie from "@/assets/hoodie.png";
import customJacket from "@/assets/custom-jacket.png";

export const portfolios: PortfolioItem[] = [
  {
    title: "Seragam Komunitas",
    category: "Seragam",
    technique: "Sablon Custom",
    description:
      "Produksi seragam komunitas dengan desain custom, bahan nyaman, dan hasil jahitan rapi.",
    image: communityUniform,
  },
  {
    title: "Kaos Event",
    category: "Kaos Custom",
    technique: "Sablon",
    description:
      "Kaos custom untuk kebutuhan event, promosi, gathering, dan kegiatan komunitas.",
    image: eventShirt,
  },
  {
    title: "Jersey Tim",
    category: "Jersey",
    technique: "Printing Custom",
    description:
      "Jersey custom untuk tim olahraga dengan desain, nama, dan nomor yang bisa disesuaikan.",
    image: jersey,
  },
  {
    title: "Polo Shirt Kantor",
    category: "Polo Shirt",
    technique: "Bordir Logo",
    description:
      "Polo shirt untuk kebutuhan kantor, organisasi, dan identitas perusahaan.",
    image: poloShirt,
  },
  {
    title: "Hoodie Komunitas",
    category: "Hoodie",
    technique: "Sablon/Bordir",
    description:
      "Hoodie custom untuk komunitas, brand lokal, merchandise, dan kebutuhan promosi.",
    image: hoodie,
  },
  {
    title: "Jaket Custom",
    category: "Jaket",
    technique: "Custom Design",
    description:
      "Produksi jaket custom dengan pilihan bahan, warna, dan detail desain sesuai kebutuhan.",
    image: customJacket,
  },
];