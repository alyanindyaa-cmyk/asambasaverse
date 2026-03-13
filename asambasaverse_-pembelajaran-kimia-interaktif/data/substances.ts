
import { ChemicalSubstance } from "../types";

export const SUBSTANCES: ChemicalSubstance[] = [
  {
    id: 0,
    name: 'Baterai',
    formula: 'H2SO4',
    ph: 0,
    type: 'strong-acid',
    desc: 'Asam sulfat pekat yang digunakan dalam aki kendaraan.',
    usage: 'Penyimpanan energi listrik.',
    color: '#e81c24'
  },
  {
    id: 1,
    name: 'Asam Lambung',
    formula: 'HCl',
    ph: 1,
    type: 'strong-acid',
    desc: 'Asam kuat yang diproduksi di lambung untuk membantu pencernaan protein.',
    usage: 'Pencernaan makanan, aktivasi enzim pepsin.',
    color: '#f05a28'
  },
  {
    id: 2,
    name: 'Lemon',
    formula: 'C6H8O7',
    ph: 2,
    type: 'weak-acid',
    desc: 'Mengandung asam sitrat yang memberikan rasa asam khas buah sitrus.',
    usage: 'Bahan makanan, pengawet alami, pembersih.',
    color: '#f7941d'
  },
  {
    id: 3,
    name: 'Cuka',
    formula: 'CH3COOH',
    ph: 3,
    type: 'weak-acid',
    desc: 'Larutan asam asetat encer yang dihasilkan melalui fermentasi etanol.',
    usage: 'Penyedap masakan, pengawet, pembersih rumah tangga.',
    color: '#fbc00e'
  },
  {
    id: 4,
    name: 'Tomat',
    formula: 'C6H8O7',
    ph: 4,
    type: 'weak-acid',
    desc: 'Mengandung asam sitrat dan asam malat.',
    usage: 'Sumber nutrisi, bahan masakan.',
    color: '#fff200'
  },
  {
    id: 5,
    name: 'Kopi Hitam',
    formula: 'C8H10N4O2',
    ph: 5,
    type: 'weak-acid',
    desc: 'Minuman yang mengandung kafein dan berbagai asam organik.',
    usage: 'Minuman penyegar.',
    color: '#d9e021'
  },
  {
    id: 6,
    name: 'Susu',
    formula: 'C3H6O3',
    ph: 6,
    type: 'weak-acid',
    desc: 'Cairan bergizi yang mengandung asam laktat dalam jumlah kecil.',
    usage: 'Sumber kalsium dan protein.',
    color: '#8cc63f'
  },
  {
    id: 7,
    name: 'Air Murni',
    formula: 'H2O',
    ph: 7,
    type: 'neutral',
    desc: 'Zat netral sempurna pada suhu 25 derajat Celcius.',
    usage: 'Pelarut universal, kebutuhan dasar makhluk hidup.',
    color: '#00a651'
  },
  {
    id: 8,
    name: 'Darah Manusia',
    formula: 'Buffer',
    ph: 8,
    type: 'weak-base',
    desc: 'Sedikit basa dan dijaga ketat oleh sistem penyangga tubuh.',
    usage: 'Transportasi oksigen dan nutrisi.',
    color: '#00a99d'
  },
  {
    id: 9,
    name: 'Baking Soda',
    formula: 'NaHCO3',
    ph: 9,
    type: 'weak-base',
    desc: 'Natrium bikarbonat, sering digunakan sebagai pengembang kue.',
    usage: 'Memasak, antasida, pembersih.',
    color: '#0072bc'
  },
  {
    id: 10,
    name: 'Obat Maag',
    formula: 'Mg(OH)2',
    ph: 10,
    type: 'weak-base',
    desc: 'Magnesium hidroksida, digunakan untuk menetralkan asam lambung berlebih.',
    usage: 'Kesehatan pencernaan.',
    color: '#2e3192'
  },
  {
    id: 11,
    name: 'Amonia',
    formula: 'NH3',
    ph: 11,
    type: 'weak-base',
    desc: 'Gas tak berwarna dengan bau menyengat, larutannya bersifat basa.',
    usage: 'Pembersih kaca, pupuk.',
    color: '#662d91'
  },
  {
    id: 12,
    name: 'Air Sabun',
    formula: 'C17H35COONa',
    ph: 12,
    type: 'strong-base',
    desc: 'Larutan garam dari asam lemak yang bersifat basa.',
    usage: 'Kebersihan, emulsifikasi lemak.',
    color: '#92278f'
  },
  {
    id: 13,
    name: 'Pemutih Pakaian',
    formula: 'NaClO',
    ph: 13,
    type: 'strong-base',
    desc: 'Natrium hipoklorit, zat oksidator kuat yang bersifat sangat basa.',
    usage: 'Disinfektan, pemutih tekstil.',
    color: '#b05b9e'
  },
  {
    id: 14,
    name: 'Pembersih Saluran',
    formula: 'NaOH',
    ph: 14,
    type: 'strong-base',
    desc: 'Natrium hidroksida (soda api), basa sangat kuat yang korosif.',
    usage: 'Melarutkan sumbatan lemak di pipa.',
    color: '#c373a8'
  }
];
