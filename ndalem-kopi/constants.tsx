import React from 'react';
import { 
  Utensils, 
  Music, 
  Wind, 
  ShoppingBag, 
  Car, 
  ChevronRight, 
  DoorOpen,
  UserX
} from 'lucide-react';
import { MenuCategory, MenuItem, Testimonial, Feature } from './types';

export const FEATURES: Feature[] = [
  { id: '1', label: 'Prasmanan', icon: <Utensils size={24} /> },
  { id: '2', label: 'Live Music', icon: <Music size={24} /> },
  { id: '3', label: 'Outdoor', icon: <Wind size={24} /> },
  { id: '4', label: 'Oleh-oleh', icon: <ShoppingBag size={24} /> },
  { id: '5', label: 'Parkir Luas', icon: <Car size={24} /> },
  { id: '6', label: 'Joglo', icon: <DoorOpen size={24} /> },
  { id: '7', label: 'Private Room', icon: <UserX size={24} /> },
];

export const POPULAR_FOR: string[] = [
  'Makan Siang Keluarga',
  'Kopi Sore',
  'Acara Kantor',
  'Reuni',
  'Oleh-oleh Khas Solo',
  'Suasana Desa'
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Tengkleng Solo',
    description: 'Olahan tulang kambing khas Solo dengan kuah rempah gurih yang meresap.',
    price: 'Rp 45.000',
    category: MenuCategory.MAKAN_SIANG,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400',
    isPopular: true
  },
  {
    id: '2',
    name: 'Nasi Liwet',
    description: 'Nasi gurih dengan sayur labu siam, ayam suwir, dan areh santan kental.',
    price: 'Rp 25.000',
    category: MenuCategory.SARAPAN,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh3FeTfdAdMXFH_tW6qriQKUlC0wlrBfwnJg&s',
    isPopular: true
  },
  {
    id: '3',
    name: 'Kopi nDalem',
    description: 'Kopi robusta pilihan dengan racikan tradisional yang mantap.',
    price: 'Rp 15.000',
    category: MenuCategory.KOPI_TEH,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXJFk0fhKhOzPoBrmPpXiJghXqe7wC4eVAjQ&s',
    isPopular: false
  },
  {
    id: '4',
    name: 'Serabi Solo',
    description: 'Camilan manis dari tepung beras dan santan, lembut di tengah.',
    price: 'Rp 10.000',
    category: MenuCategory.HIDANGAN_PENUTUP,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=400',
    isPopular: true
  },
  {
    id: '5',
    name: 'Ayam Goreng Kampung',
    description: 'Ayam kampung ungkep bumbu kuning, digoreng garing dengan kremesan.',
    price: 'Rp 35.000',
    category: MenuCategory.MAKAN_MALAM,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '6',
    name: 'Es Teh Kampul',
    description: 'Teh khas Solo dengan irisan jeruk nipis yang segar.',
    price: 'Rp 8.000',
    category: MenuCategory.KOPI_TEH,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '7',
    name: 'Bakmi Jawa',
    description: 'Bakmi rebus bumbu tradisional dengan telur bebek dan ayam kampung.',
    price: 'Rp 28.000',
    category: MenuCategory.MAKAN_MALAM,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '8',
    name: 'Pisang Goreng Madu',
    description: 'Pisang raja pilihan yang digoreng dengan lapisan madu manis.',
    price: 'Rp 12.000',
    category: MenuCategory.HIDANGAN_PENUTUP,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtDI2i1_6vbb1FNsrkxxlbXlLcAvVDBxiAIg&s',
  },
  {
    id: '9',
    name: 'Wedang Ronde',
    description: 'Minuman jahe hangat dengan bola-bola ketan berisi kacang dan kolang-kaling.',
    price: 'Rp 18.000',
    category: MenuCategory.HIDANGAN_PENUTUP,
    image: 'https://i.pinimg.com/736x/74/2e/42/742e42e3ceaa74bb3a2c1b415d6f9552.jpg',
  },
  {
    id: '10',
    name: 'Dawet Ayu',
    description: 'Es dawet khas Banjarnegara dengan cendol kenyal, santan, dan gula merah cair.',
    price: 'Rp 15.000',
    category: MenuCategory.HIDANGAN_PENUTUP,
    image: 'https://images.unsplash.com/photo-1553881781-4c55163dc5fd?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '11',
    name: 'Wedang Uwuh',
    description: 'Minuman herbal khas Yogyakarta dengan aneka rempah dan secang yang menyehatkan.',
    price: 'Rp 12.000',
    category: MenuCategory.KOPI_TEH,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlJfIlG2O3DUJUDhoBPvf48qCNb39SE5Ofmw&s',
  },
  {
    id: '12',
    name: 'Wedang Rempah',
    description: 'Perpaduan jahe, serai, dan rempah pilihan untuk menghangatkan tubuh.',
    price: 'Rp 12.000',
    category: MenuCategory.KOPI_TEH,
    image: 'https://i.pinimg.com/736x/94/a0/42/94a042a14984f9c540066472b06c20c2.jpg',
  },
  {
    id: '13',
    name: 'Zuppa Soup',
    description: 'Sup krim kental yang gurih ditutup dengan pastry renyah di atasnya.',
    price: 'Rp 22.000',
    category: MenuCategory.SARAPAN,
    image: 'https://i.pinimg.com/736x/d9/13/4e/d9134ef0b91f4574af1e1d5dca135beb.jpg',
  },
  {
    id: '14',
    name: 'Sop Iga',
    description: 'Iga sapi empuk dalam kuah bening yang kaya rempah dan sayuran segar.',
    price: 'Rp 55.000',
    category: MenuCategory.MAKAN_SIANG,
    image: 'https://i.pinimg.com/736x/be/c6/98/bec698d1b7f0b4ea9ad2a48c014d7b00.jpg',
    isPopular: true
  },
  {
    id: '15',
    name: 'Mie Godhok',
    description: 'Mie rebus khas Jawa dengan telur bebek, suwiran ayam, dan kekian.',
    price: 'Rp 25.000',
    category: MenuCategory.MAKAN_MALAM,
    image: 'https://i.pinimg.com/1200x/6a/d3/f7/6ad3f78f1991f00990b961163ecf8d0e.jpg',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Andi Pratama',
    rating: 5,
    comment: 'Tempatnya sangat asri dan kental nuansa Jawanya. Makanannya juga enak-enak, prasmanannya sangat variatif.',
    role: 'Local Guide'
  },
  {
    id: 2,
    name: 'Siti Aminah',
    rating: 4,
    comment: 'Cocok sekali untuk acara keluarga. Anak-anak senang karena ada area outdoor. Tengklengnya juara!',
    role: 'Ibu Rumah Tangga'
  },
  {
    id: 3,
    name: 'Bambang Sudjatmiko',
    rating: 5,
    comment: 'Kopi nDalem-nya mantap, pas banget dinikmati sore hari sambil melihat pemandangan sawah di belakang.',
    role: 'Pencinta Kopi'
  }
];

export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/ndalemkopi',
  instagram: 'https://instagram.com/ndalemkopi'
};

export const AMBIANCE_IMAGES = [
  { url: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/c6/e5/e8/ndalem-kopi.jpg?w=1100&h=1100&s=1', title: 'Fasilitas Joglo' },
  { url: 'https://assets.espos.id/images/2024/03/Resize_20240309_114111_1237-560x315.jpg', title: 'Teras nDalem' },
  { url: 'https://scontent.fsoc2-1.fna.fbcdn.net/v/t1.6435-9/131035956_1072686499913964_6829619755278420509_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=3a1ebe&_nc_eui2=AeETOiuAZqPFonNgrEBlAXoKa6RLK8orHH5rpEsryiscfieDYK8O7DHD0nC5JAY_p3zDi_KD-6js848QwgQCqUov&_nc_ohc=DsJF2yPEICoQ7kNvwEYxzeq&_nc_oc=AdlDQuGNJq2Z73shStEO1McuQv0oxbn9X6Mpl8o7yAhETixeLJ_SU_LVL1Yh7Woi5gMR-qiTyjzVl_RL98qPnt-P&_nc_zt=23&_nc_ht=scontent.fsoc2-1.fna&_nc_gid=NldF0tSxzbIEudU61OTwoQ&oh=00_AfpGs7EcgmNap8-pEielOLhCofkactak2t70hYv062aPvg&oe=6991ED15', title: 'Suasana Malam' },
  { url: 'https://imgcdn.espos.id/@espos/images/2024/03/Resize_20240309_114110_0848.jpg?quality=60', title: 'Area Prasmanan' }
];