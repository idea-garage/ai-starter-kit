import bgAurora from "@/assets/bg-aurora.jpg";
import bgSea from "@/assets/bg-sea.jpg";
import bgSky from "@/assets/bg-sky.jpg";
import bgWind from "@/assets/bg-wind.jpg";
import heroImage from "@/assets/hero-bg.jpg";

export interface PublicImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  likes: number;
  isLiked: boolean;
  author: {
    name: string;
    avatar?: string;
  };
  featured?: boolean;
}

export const mockPublicImages: PublicImage[] = [
  // Featured Images
  {
    id: "1",
    url: bgAurora,
    prompt: "光るキノコと幻想的な照明がある魔法の森",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 47,
    isLiked: false,
    author: { name: "Misaki Sakurai", avatar: "🌸" },
    featured: true,
  },
  {
    id: "2", 
    url: bgSky,
    prompt: "サイバーパンクの未来都市、ネオンライトが輝く夜景",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    likes: 32,
    isLiked: true,
    author: { name: "Yuta Tanaka", avatar: "🚀" },
    featured: true,
  },
  {
    id: "3",
    url: bgWind,
    prompt: "古代の神殿に差し込む神秘的な光",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 28,
    isLiked: false,
    author: { name: "Hanako Yamada", avatar: "⛩️" },
    featured: true,
  },
  {
    id: "4",
    url: bgSea,
    prompt: "星空の下で踊る妖精たち、月明かりの森",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    likes: 63,
    isLiked: false,
    author: { name: "Hikari Sato", avatar: "✨" },
    featured: true,
  },
  // Regular Images
  {
    id: "5",
    url: heroImage,
    prompt: "深海の神秘的な生物、光るクラゲの群れ",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    likes: 19,
    isLiked: false,
    author: { name: "Taro Umino", avatar: "🌊" },
  },
  {
    id: "6",
    url: bgAurora,
    prompt: "雪山の頂上に立つ孤独な城、オーロラの夜",
    timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000),
    likes: 41,
    isLiked: true,
    author: { name: "Yukie Kitayama", avatar: "❄️" },
  },
  {
    id: "7",
    url: bgSky,
    prompt: "虹色の羽を持つドラゴンが飛ぶ雲海",
    timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000),
    likes: 72,
    isLiked: false,
    author: { name: "Taro Ryujin", avatar: "🐉" },
  },
  {
    id: "8",
    url: bgWind,
    prompt: "水晶の洞窟で瞑想する僧侶",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    likes: 35,
    isLiked: false,
    author: { name: "Isshin Zenda", avatar: "🧘" },
  },
  {
    id: "9",
    url: bgSea,
    prompt: "宇宙ステーションから見た地球の美しい朝",
    timestamp: new Date(Date.now() - 28 * 60 * 60 * 1000),
    likes: 58,
    isLiked: true,
    author: { name: "Uchu Hoshino", avatar: "🚀" },
  },
  {
    id: "10",
    url: heroImage,
    prompt: "炎のフェニックスが舞い上がる火山の夜",
    timestamp: new Date(Date.now() - 32 * 60 * 60 * 1000),
    likes: 94,
    isLiked: false,
    author: { name: "Akira Higuchi", avatar: "🔥" },
  },
  {
    id: "11",
    url: bgAurora,
    prompt: "時空を歪ませる魔法陣、紫の光",
    timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000),
    likes: 45,
    isLiked: false,
    author: { name: "Rin Mahou", avatar: "🔮" },
  },
  {
    id: "12",
    url: bgSky,
    prompt: "桜吹雪の中で舞う舞妓さん",
    timestamp: new Date(Date.now() - 40 * 60 * 60 * 1000),
    likes: 67,
    isLiked: true,
    author: { name: "Hanako Kyoto", avatar: "🌸" },
  },
];
