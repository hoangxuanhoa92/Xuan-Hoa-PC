export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  specs: {
    label: string;
    value: string;
  }[];
  isHot?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'rtx-4090',
    name: 'RTX 4090 OC Edition',
    category: 'Card Đồ Họa',
    price: 1599.99,
    oldPrice: 1899.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtTtJTj9Mks__VgR07oUVNOA8vVzYFO91RGA5UAfbC-Vle4edr-2b-uGYyJ1V91PuaDkxVBMvtkUSqXAvWBrxnidQHYyh-ovRxwzEDSTIDV3-cP6BUmWU3SuTU9NAQFCxfTPrTgjwBoLZQoZluzSBa1qnLuFEf7qixW7m85GUkLl1_RFG0X01ZE_qcc4wp29eeg6M5CCMi14T8Ehezp1pGuvJSCnYbkMCp4KWFzteII-wupd3SqMA8X3Bt-2_KvX-T7M-vXjTJh1I',
    rating: 4.9,
    reviews: 124,
    description: 'Thiết kế cho những ai không chấp nhận sự thỏa hiệp. Bộ nhớ 24GB G6X, DLSS 3.0 và hệ thống tản nhiệt tiên tiến nhất từng được chế tạo.',
    specs: [
      { label: 'Số nhân NVIDIA CUDA', value: '16384' },
      { label: 'Xung nhịp Boost', value: '2.52 GHz' },
      { label: 'Dung lượng bộ nhớ', value: '24 GB GDDR6X' },
      { label: 'Băng thông bộ nhớ', value: '384-bit' },
      { label: 'Giao tiếp', value: 'PCI Express Gen 4' },
      { label: 'Kiến trúc', value: 'Ada Lovelace' }
    ],
    isHot: true
  },
  {
    id: 'i9-14900k',
    name: 'Core i9-14900K Unlocked',
    category: 'Bộ Vi Xử Lý',
    price: 589.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChlHtbo4m3ZreQ0ta7rrmchSEgd2slWtk291uv6HYAQ9e069nT53BPgI-mSVX7EtleYHWfZ3GrfyVc7eCz1fFjxDu2ZtDxNNV2xmhCs25BaOergN2zLot3xm2isOf0Y8XivaR1of_LTNFMpp5H_nrM9bXrFEZWdTogyo8RUA-wV6SkJLToo3vBTGmQR5f-qlbob-XAWH8y7yQlnTpCyu9tnBSm2C_HbA7VjWd9mfDs7996NBH_i1S7xKPVvFI15DDCYTDaxcPbcXs',
    rating: 4.9,
    reviews: 85,
    description: 'Vi xử lý máy bàn LGA 1700 với hiệu năng đa nhân vượt trội.',
    specs: [
      { label: 'Số nhân', value: '24' },
      { label: 'Số luồng', value: '32' },
      { label: 'Xung nhịp tối đa', value: '6.0 GHz' }
    ],
    isHot: true
  },
  {
    id: 'ddr5-64gb',
    name: '32GB DDR5 Dominator Titanium',
    category: 'Bộ Nhớ RAM',
    price: 219.58,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2FLFhqZ4z8sjqpzIc2k_v5Iustk8DICaG27HsdikIlWVPC8RhTybYsZN8mh31yba-19BRYafh3cXt74gW615sQf00NHpiwAajF-5d4sN254ok5FutrR60XTCtOjjMSY59fiCkHPZ-kDZqi4NMD1vk4HtCCVmIGzho55WkubpL38AfCLlUZ5NSpyMiqUNNXahjkQUHDDOsKKIaMkc5wRJCVLzmbMcfIerEW-UgYwhrSHgfPmpLWR7VHtFajt61e0xZwoRuGGDTdQM',
    rating: 5.0,
    reviews: 42,
    description: 'Bộ nhớ RAM DDR5 hiệu năng cao với tản nhiệt Titanium sang trọng.',
    specs: [
      { label: 'Dung lượng', value: '32GB (2x16GB)' },
      { label: 'Tốc độ', value: '6400MHz' },
      { label: 'Độ trễ', value: 'CL32' }
    ]
  },
  {
    id: 'z790-hero',
    name: 'ROG Maximus Z790 Hero',
    category: 'Bo Mạch Chủ',
    price: 629.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9jEjyNMfVknNOYwp40EczHBtrRqvQtHQJjslbezaNw_ObGQ-gNWfaY8Jj2_1TihJRO-B0mVKRi-lcO8FOx5T32_qdB4YfSca6m5Vnis9-trne11u32BjC_HxFaufHBdV4eNgYgFEWrSHwZBYHhVpdx-T_PBL9GeSGSCshyLZ2MrW3kpx0rumQZBrs36LBtXZj02kVmLJqRJNeezzhmyab35P62kxGnQtXous_ARXZOlPEh81-8uc-KgGh81SG3vUw8bxaSKJJXZI',
    rating: 4.8,
    reviews: 56,
    description: 'Bo mạch chủ Z790 cao cấp cho game thủ và người dùng chuyên nghiệp.',
    specs: [
      { label: 'Socket', value: 'LGA 1700' },
      { label: 'Chipset', value: 'Intel Z790' },
      { label: 'Hỗ trợ RAM', value: 'DDR5' }
    ]
  },
  {
    id: 'h9-elite',
    name: 'H9 Elite ATX Mid-Tower',
    category: 'Vỏ Máy Tính',
    price: 199.99,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADep0Cow8oSrn3Y2tD_buk_M861JMEJStkPGNAHLTWAl4ZV-JnoVONlYWDlT8Wyfztuw58jJeAjXbd43UJhqY5T6dvw23bo4Mn-0Kdkz7eNcE5DF30HArDttnqpuXEBcwCTjAaIXhmCbKlA6crryZV5CSvGcz9LRghown9zufuevtWEfzEA2Fa89M-FL_WGd-832O5i5kWR50DrPr3hmc3R_bv2NJMJJ5iNS6S6opUjW8ejHfvEd8gn-5Anw9RFli3R6vNcbHFxgk',
    rating: 4.7,
    reviews: 38,
    description: 'Vỏ máy tính hai khoang với mặt kính cường lực bao quanh.',
    specs: [
      { label: 'Kích thước', value: 'Mid-Tower' },
      { label: 'Hỗ trợ mainboard', value: 'ATX, Micro-ATX, Mini-ITX' }
    ]
  },
  {
    id: 'nvme-2tb',
    name: '2TB NVMe Gen5 SSD',
    category: 'Ổ Cứng Lưu Trữ',
    price: 189.50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBc4ldr4h_1NplbdiwtWbGuQHZXN0uJapOf8r_ACSv692XTLlJfQpayuhHRpOaiy645Z-JqZyrOwBlEyhKljDEj1An9Ud4jT-0Ssq80QWpX9pKH3DOTt-Rqd27hrL2uxqf3RMy_J7zDDvg2pKvbniG-Z1b1D0-Cq_dxliTWflMt6FHsBc2q3Ak1CktL_DFQAOe5qawP4h_5bCBYIXtNzovK_mw3cwCMrY-Ys03WhcBscIQeJSk-VTyopf2Ha5s6_ioTjaaROWuncs8',
    rating: 4.9,
    reviews: 24,
    description: 'Ổ cứng SSD NVMe PCIe Gen5 với tốc độ đọc ghi lên đến 12000MB/s.',
    specs: [
      { label: 'Dung lượng', value: '2TB' },
      { label: 'Giao tiếp', value: 'PCIe Gen5 x4' }
    ]
  }
];

export const CATEGORIES = [
  { name: 'Bộ vi xử lý', icon: 'Cpu', path: '/category/cpu' },
  { name: 'Card đồ họa', icon: 'Monitor', path: '/category/gpu' },
  { name: 'Bộ nhớ RAM', icon: 'MemoryStick', path: '/category/ram' },
  { name: 'Ổ cứng lưu trữ', icon: 'Database', path: '/category/storage' },
  { name: 'Bo mạch chủ', icon: 'CircuitBoard', path: '/category/motherboard' },
  { name: 'Vỏ máy tính', icon: 'Layout', path: '/category/case' }
];
