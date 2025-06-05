import { IconType } from "react-icons";
import {
  FaClock,
  FaCrown,
  FaDiscord,
  FaFacebook,
  FaGamepad,
  FaGithub,
  FaGoogle,
  FaInstagram,
  FaStar,
  FaTiktok,
  FaTrophy,
  FaUsers,
  FaWhatsapp,
} from "react-icons/fa";
import { FaShield } from "react-icons/fa6";

interface PricingItem {
  rank: string;
  price: string;
}

interface ServiceData {
  title: string;
  subtitle: string;
  description: string;
  icon: IconType;
  gradient: string;
  features: string[];
  pricing: PricingItem[];
  estimatedTime: string;
  guarantee: string;
}

type ServiceDataRecord = Record<string, ServiceData>;

export const socialMediaLink = [
  {
    name: "WhatsApp",
    path: "https://wa.me/62895392141031?text=Halo%20kak%2C%20mau%20joki%20mlbb",
    icon: FaWhatsapp,
    color: "bg-green-600 hover:bg-green-700",
  },
  {
    name: "Tiktok",
    path: "https://www.tiktok.com/@ramajokimlbb",
    icon: FaTiktok,
    color: "bg-gray-800 hover:bg-black",
  },
  {
    name: "Instagram",
    path: "https://www.instagram.com/ramajokimlbb",
    icon: FaInstagram,
    color:
      "bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700",
  },
];

interface ServiceList {
  keyword: string;
  href: string;
}

export const serviceList: ServiceList[] = [
  { keyword: "eceran", href: "/service/joki-eceran" },
  { keyword: "paket", href: "/service/joki-paketan" },
  { keyword: "gendong", href: "/service/joki-gendong" },
];

export const serviceData: ServiceDataRecord = {
  "joki-eceran": {
    title: "Joki Eceran",
    subtitle: "Joki per match dengan harga fleksibel",
    description:
      "Joki eceran adalah layanan joki per match dengan sistem pembayaran per game yang dimainkan. Cocok untuk yang ingin naik rank secara bertahap tanpa komitmen paket besar.",
    icon: FaGamepad,
    gradient: "from-blue-500 to-purple-600",
    features: [
      "Pembayaran fleksibel per match",
      "Bisa request hero tertentu",
      "Proses cepat dan mudah",
      "Live update progress",
    ],
    pricing: [
      { rank: "Master", price: "Rp 2.000/🌟" },
      { rank: "GrandMaster", price: "Rp 3.000/🌟" },
      { rank: "Epic", price: "Rp 4.000/🌟" },
      { rank: "Legend", price: "Rp 5.000/🌟" },
      { rank: "Mythic", price: "Rp 8.000/🌟" },
      { rank: "Mythic Honor", price: "Rp 10.000/🌟" },
      { rank: "Mythic Glory", price: "Rp 12.000/🌟" },
    ],
    estimatedTime: "10-15 menit per match",
    guarantee: "100% garansi sampai target rank",
  },

  "joki-paketan": {
    title: "Joki Paketan",
    subtitle: "Paket joki hemat untuk rank tertentu",
    description:
      "Joki paketan adalah layanan joki dengan sistem paket dari rank tertentu ke rank target. Lebih hemat dan efisien untuk kenaikan rank yang signifikan.",
    icon: FaCrown,
    gradient: "from-green-500 to-teal-600",
    features: [
      "Harga lebih hemat untuk paket",
      "Target rank yang jelas",
      "Prioritas pengerjaan",
      "Garansi sampai target",
    ],
    pricing: [
      { rank: "Master → Grandmaster", price: "Rp 20.000" },
      { rank: "Grandmaster → Epic", price: "Rp 45.000" },
      { rank: "Epic → Legend", price: "Rp 80.000" },
      { rank: "Legend → Mythic", price: "Rp 120.000" },
      { rank: "Mythic → Mythic Honor", price: "Rp 200.000" },
      { rank: "Mythic Honor → Mythic Glory", price: "Rp 250.000" },
    ],
    estimatedTime: "1-3 hari tergantung target",
    guarantee: "100% garansi sampai target rank",
  },

  "joki-gendong": {
    title: "Joki Gendong",
    subtitle: "Joki sambil main bareng dengan penjoki",
    description:
      "Joki gendong adalah layanan di mana Anda bisa ikut bermain bersama joki profesional kami. Sambil naik rank, Anda juga bisa belajar gameplay yang lebih baik.",
    icon: FaUsers,
    gradient: "from-red-500 to-pink-600",
    features: [
      "Main bareng dengan joki pro",
      "Belajar gameplay langsung",
      "Sharing tips dan trik",
      "Pengalaman bermain yang menyenangkan",
    ],
    pricing: [
      { rank: "Epic", price: "Rp 6.000/match" },
      { rank: "Legend", price: "Rp 8.000/match" },
      { rank: "Mythic", price: "Rp 10.000/match" },
      { rank: "Mythic Honor", price: "Rp 12.000/match" },
      { rank: "Mythic Glory", price: "Rp 15.000/match" },
    ],
    estimatedTime: "10-20 menit per match",
    guarantee: "100% garansi sampai target rank",
  },
};

interface ServiceCard {
  title: string;
  subtitle: string;
  icon: IconType;
  gradient: string;
  href: string;
}

export const serviceCards: ServiceCard[] = Object.entries(serviceData).map(
  ([slug, data]) => ({
    ...data,
    href: `service/${slug}`,
  })
);

export const features = [
  {
    icon: FaGamepad,
    title: "Player Profesional",
    description: "Joki dilakukan oleh player berpengalaman dengan skill tinggi",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: FaTrophy,
    title: "Rank Terjamin",
    description: "Garansi naik rank sesuai target yang diinginkan",
    color: "from-yellow-500 to-amber-600",
  },
  {
    icon: FaShield,
    title: "100% Aman",
    description: "Account aman, tidak ada resiko banned atau suspend",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: FaClock,
    title: "Pengerjaan Cepat",
    description: "Proses joki cepat dengan waktu yang telah disepakati",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: FaStar,
    title: "Harga Terjangkau",
    description: "Tarif kompetitif dengan kualitas service terbaik",
    color: "from-orange-500 to-red-600",
  },
  {
    icon: FaUsers,
    title: "Trusted Service",
    description: "Sudah dipercaya ratusan customer di seluruh Indonesia",
    color: "from-indigo-500 to-purple-600",
  },
];

export const testimonials = [
  {
    name: "Kevin Sanjaya",
    profession: "Programmer",
    review:
      "Service bagus banget! Dari Epic langsung naik ke Mythic dalam 2 hari. Recommended!",
    rating: 5,
    avatar: "K",
    rank: "Epic → Mythic",
  },
  {
    name: "Budi Santoso",
    profession: "Mahasiswa",
    review:
      "Pelayanan ramah, joki cepat, dan harga terjangkau. Pasti order lagi!",
    rating: 5,
    avatar: "B",
    rank: "Legend → Mythic",
  },
  {
    name: "Sari Dewi",
    profession: "Karyawan",
    review: "Sudah 3x order disini, selalu puas dengan hasilnya. Terima kasih!",
    rating: 5,
    avatar: "S",
    rank: "Master → Mythic",
  },
];

export const faqData = [
  {
    question: "Berapa lama waktu pengerjaan joki?",
    answer: "Waktu pengerjaan bervariasi tergantung rank awal dan target.",
  },
  {
    question: "Apakah akun saya aman?",
    answer:
      "100% aman! Kami bermain secara natural tanpa cheat/script. Tidak ada riwayat akun customer yang kena banned selama beroperasi.",
  },
  {
    question: "Bagaimana cara pembayaran?",
    answer:
      "Kami menerima pembayaran melalui transfer bank, e-wallet (OVO, DANA, GoPay), dan pulsa. Pembayaran 50% di muka, sisanya setelah target tercapai.",
  },
  {
    question: "Bisakah saya memantau progress joki?",
    answer:
      "Tentu! Kami akan memberikan update progress harian melalui WhatsApp berupa screenshot rank dan match history terbaru.",
  },
  {
    question: "Apakah joki dilakukan 24 jam?",
    answer:
      "Ya. Kami bermain sampai target tercapai dengan waktu istirahat yang wajar untuk menjaga performa.",
  },
  {
    question: "Minimal rank berapa untuk bisa joki?",
    answer:
      "Kami menerima joki mulai dari rank Warrior hingga Mythical Glory. Tidak ada batasan rank minimal.",
  },
  {
    question: "Bagaimana jika akun saya sudah punya skin mahal?",
    answer:
      "Tidak masalah! Justru kami lebih hati-hati dengan akun yang memiliki aset berharga. Akun dengan skin mahal akan ditangani oleh joki profesional kami.",
  },
];

export const providers = [
  {
    name: "Google",
    icon: FaGoogle,
    color:
      "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800",
    description: "Login dengan akun Google",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    color:
      "bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black",
    description: "Login dengan akun GitHub",
  },
  {
    name: "Discord",
    icon: FaDiscord,
    color:
      "bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800",
    description: "Login dengan akun Discord",
  },
  {
    name: "Facebook",
    icon: FaFacebook,
    color:
      "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800",
    description: "Login dengan akun Facebook",
  },
];
