import paddyImg from '../assets/sambha_paddy.png';
import groundnutImg from '../assets/groundnut.png';
import toordalImg from '../assets/toordal.png';

export const listings = [
  { id: 'IND-2047', type: 'direct', crop: 'Samba Paddy',
    emoji: '🌾', image: paddyImg, category: 'Grains', grade: 'A', price: 38,
    qty: 600, moisture: 12, district: 'Karnal',
    farmer: 'Murugesan K.', harvestDate: '3 Jun',
    shelfLifeDays: 11, totalShelfLife: 14,
    certified: true, certId: 'IND-CERT-04821' },

  { id: 'IND-2048', type: 'direct', crop: 'Groundnut',
    emoji: '🥜', image: groundnutImg, category: 'Oilseeds', grade: 'A', price: 95,
    qty: 280, moisture: 8, district: 'Rajkot',
    farmer: 'Selvi R.', harvestDate: '5 Jun',
    shelfLifeDays: 9, totalShelfLife: 14, certified: true,
    certId: 'IND-CERT-04822' },

  { id: 'IND-2049', type: 'direct', crop: 'Toor Dal',
    emoji: '🫘', image: toordalImg, category: 'Pulses', grade: 'B', price: 112,
    qty: 150, moisture: 10, district: 'Latur',
    farmer: 'Arumugam P.', harvestDate: '1 Jun',
    shelfLifeDays: 18, totalShelfLife: 30, certified: true,
    certId: 'IND-CERT-04823' },

  { id: 'IND-AUC-031', type: 'auction', crop: 'Samba Paddy',
    emoji: '🌾', image: paddyImg, category: 'Grains', grade: 'A',
    reservePrice: 68, currentBid: 74.50, minLot: 200,
    qty: 800, moisture: 9, district: 'Guntur',
    farmer: 'Rajan M.', harvestDate: '28 May',
    shelfLifeDays: 20, totalShelfLife: 30,
    bidders: 12, endsInSeconds: 8040, certified: true,
    certId: 'IND-CERT-04824' },

  { id: 'IND-AUC-032', type: 'auction', crop: 'Groundnut',
    emoji: '🥜', image: groundnutImg, category: 'Oilseeds', grade: 'A',
    reservePrice: 24, currentBid: 27.00, minLot: 200,
    qty: 1200, moisture: 11, district: 'Junagadh',
    farmer: 'Kavitha S.', harvestDate: '30 May',
    shelfLifeDays: 8, totalShelfLife: 14,
    bidders: 7, endsInSeconds: 20400, certified: true,
    certId: 'IND-CERT-04825' },

  { id: 'IND-CLR-007', type: 'clearance', crop: 'Tomato',
    emoji: '🍅', category: 'Vegetables', grade: 'B',
    originalPrice: 24, currentBid: 19.50, minLot: 100,
    qty: 400, moisture: 90, district: 'Nashik',
    farmer: 'Priya D.', harvestDate: '4 Jun',
    shelfLifeDays: 4, totalShelfLife: 10,
    idleDays: 8, bidders: 3, endsInSeconds: 22920,
    certified: true, certId: 'IND-CERT-04826' },

  { id: 'IND-CLR-008', type: 'clearance', crop: 'Banana',
    emoji: '🍌', category: 'Fruits', grade: 'A',
    originalPrice: 32, currentBid: 26.00, minLot: 150,
    qty: 600, moisture: 75, district: 'Jalgaon',
    farmer: 'Senthil K.', harvestDate: '6 Jun',
    shelfLifeDays: 2, totalShelfLife: 7,
    idleDays: 9, bidders: 1, endsInSeconds: 6480,
    certified: true, certId: 'IND-CERT-04827' }
];
