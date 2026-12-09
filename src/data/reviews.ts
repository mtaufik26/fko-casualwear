import { Review } from "@/types";
import { products } from "./products";

// 2-4 curated realistic seed reviews per product with realistic fashion feedback
export const seedReviews: Review[] = [
  // TS-01 (Avg: 4.67)
  {
    id: "rev-ts01-1",
    productId: "TS-01",
    rating: 5,
    authorName: "Reza Pratama",
    body: {
      id: "Kain katun 24s-nya punya ketebalan yang pas, tidak terawang tapi tetap sejuk dipakai di cuaca panas. Jahitan kerahnya kokoh setelah beberapa kali cuci.",
      en: "The 24s cotton weight is spot on—not transparent yet comfortably breathable in warm weather. Collar ribbing stays crisp after repeated washes.",
    },
    createdAt: "2026-02-01T10:15:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts01-2",
    productId: "TS-01",
    rating: 5,
    authorName: "David K.",
    body: {
      id: "Potongan drop shoulder-nya sangat proporsional. Warna charcoal terlihat sangat elegan dan mudah dipadukan dengan celana apa pun.",
      en: "The drop shoulder silhouette looks very refined. Charcoal shade is versatile and pairs seamlessly with any bottoms.",
    },
    createdAt: "2026-02-08T14:30:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts01-3",
    productId: "TS-01",
    rating: 4,
    authorName: "Arif Setiawan",
    body: {
      id: "Panjang kaos sedikit lebih panjang dari yang saya kira, tapi saat dimasukkan ke dalam celana atau dibiarkan keluar jatuhnya tetap rapi.",
      en: "Slightly longer in the torso than expected, but drapes neatly whether worn untucked or tucked into trousers.",
    },
    createdAt: "2026-02-15T09:00:00Z",
    isDemo: true,
    source: "seed",
  },

  // TS-02 (Avg: 4.5)
  {
    id: "rev-ts02-1",
    productId: "TS-02",
    rating: 5,
    authorName: "Kevin Wijaya",
    body: {
      id: "Siluet boxy-nya benar-benar tegas. Kain 200 gsm memberi struktur yang kokoh pada tubuh tanpa terasa kaku.",
      en: "The boxy silhouette holds its shape exceptionally well. The 200 gsm fabric provides crisp structure without feeling stiff.",
    },
    createdAt: "2026-02-10T11:20:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts02-2",
    productId: "TS-02",
    rating: 4,
    authorName: "Aditya N.",
    body: {
      id: "Kelim bawahnya lurus bersih. Bagus untuk gaya kasual modern.",
      en: "Clean straight hem. Great for an understated contemporary street look.",
    },
    createdAt: "2026-02-18T16:45:00Z",
    isDemo: true,
    source: "seed",
  },

  // TS-03 (Avg: 4.67) - Tied with TS-01 for tie-break testing
  {
    id: "rev-ts03-1",
    productId: "TS-03",
    rating: 5,
    authorName: "Bima Santoso",
    body: {
      id: "Kaos dalaman paling nyaman yang pernah saya pakai. Lembut dan kerahnya rapi saat dipakai di balik kemeja.",
      en: "Most comfortable base tee. Soft texture and the collar sits perfectly flat under button-down shirts.",
    },
    createdAt: "2026-02-03T08:10:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts03-2",
    productId: "TS-03",
    rating: 4,
    authorName: "Fajar H.",
    body: {
      id: "Kain katun combed 30s-nya sangat sejuk. Ukuran M pas di badan saya yang bertinggi 175 cm.",
      en: "Very breathable 30s combed jersey. Size M fits true to size for my 175 cm frame.",
    },
    createdAt: "2026-02-12T13:40:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts03-3",
    productId: "TS-03",
    rating: 5,
    authorName: "Marcus T.",
    body: {
      id: "Pilihan warna netralnya sangat bagus. Kualitas jahitan luar dan dalam sangat rapi.",
      en: "Excellent neutral palette. Stitching density both inside and out is top notch.",
    },
    createdAt: "2026-02-20T17:00:00Z",
    isDemo: true,
    source: "seed",
  },

  // TS-04 (Avg: 4.0)
  {
    id: "rev-ts04-1",
    productId: "TS-04",
    rating: 4,
    authorName: "Denny Kurnia",
    body: {
      id: "Saku dada minimalis tanpa logo atau jahitan aneh. Sederhana dan tepat guna.",
      en: "Minimalist chest pocket without unnecessary branding. Simple and functional.",
    },
    createdAt: "2026-02-22T10:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts04-2",
    productId: "TS-04",
    rating: 4,
    authorName: "Yudi P.",
    body: {
      id: "Warna olive-nya sangat tenang di mata. Nyaman untuk pemakaian santai di akhir pekan.",
      en: "The olive tone is earthy and restrained. Comfortable for casual weekend wear.",
    },
    createdAt: "2026-02-26T15:20:00Z",
    isDemo: true,
    source: "seed",
  },

  // TS-05 (Avg: 4.5)
  {
    id: "rev-ts05-1",
    productId: "TS-05",
    rating: 5,
    authorName: "Gerry Pratama",
    body: {
      id: "Manset rajut di pergelangan tangan memeluk pas tanpa terasa mencekik. Bahan katun pima-nya terasa halus.",
      en: "Ribbed wrist cuffs hold securely without pinching. The pima cotton texture feels exceptionally smooth.",
    },
    createdAt: "2026-02-24T11:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts05-2",
    productId: "TS-05",
    rating: 4,
    authorName: "Ian Tan",
    body: {
      id: "Sangat cocok untuk malam hari saat udara mulai dingin. Potongan lehernya tidak mudah melar.",
      en: "Ideal for cool evenings. Neck ribbing preserves its tight shape after washing.",
    },
    createdAt: "2026-02-28T18:15:00Z",
    isDemo: true,
    source: "seed",
  },

  // TS-06 (Avg: 4.67)
  {
    id: "rev-ts06-1",
    productId: "TS-06",
    rating: 5,
    authorName: "Surya K.",
    body: {
      id: "Bagi yang mencari kaos tebal ala streetwear Jepang, ini pilihannya. Berat 240 gsm benar-benar kokoh.",
      en: "For those looking for Japanese-style heavy tees, this is it. 240 gsm density holds architectural drape.",
    },
    createdAt: "2026-02-27T09:30:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts06-2",
    productId: "TS-06",
    rating: 4,
    authorName: "Budi Utomo",
    body: {
      id: "Kain tebal tapi tidak bikin gerah karena sirkulasi tenunannya baik. Sangat puas.",
      en: "Substantial thickness yet comfortable air permeability. Highly satisfied with construction.",
    },
    createdAt: "2026-03-01T14:10:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts06-3",
    productId: "TS-06",
    rating: 5,
    authorName: "Christian L.",
    body: {
      id: "Kerah tebalnya memberikan aksen tegas di leher. Menjadi salah satu kaos favorit saya.",
      en: "Thick collar rib adds strong definition around the neckline. Easily one of my go-to shirts.",
    },
    createdAt: "2026-03-04T16:20:00Z",
    isDemo: true,
    source: "seed",
  },

  // TS-07 (Avg: 4.5)
  {
    id: "rev-ts07-1",
    productId: "TS-07",
    rating: 5,
    authorName: "Bayu A.",
    body: {
      id: "Detail ringer pada kerah dan manset terlihat sangat clean. Tidak norak dan nuansa vintage-nya pas.",
      en: "Subdued ringer trim looks clean and well-balanced. Captures vintage spirit without loud contrast.",
    },
    createdAt: "2026-03-06T10:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts07-2",
    productId: "TS-07",
    rating: 4,
    authorName: "Rian S.",
    body: {
      id: "Bahannya lembut dan lentur. Potongan regulernya sangat nyaman dipakai seharian.",
      en: "Soft and flexible hand feel. Regular cut fits comfortably all day long.",
    },
    createdAt: "2026-03-07T12:30:00Z",
    isDemo: true,
    source: "seed",
  },

  // TS-08 (Avg: 4.5)
  {
    id: "rev-ts08-1",
    productId: "TS-08",
    rating: 5,
    authorName: "Ilham F.",
    body: {
      id: "Potongan oversized-nya pas tanpa terlihat kebesaran secara canggung. Kain katun organiknya adem.",
      en: "Oversized silhouette falls naturally without looking sloppy. Organic cotton feels breathable.",
    },
    createdAt: "2026-03-08T09:15:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ts08-2",
    productId: "TS-08",
    rating: 4,
    authorName: "Sandy W.",
    body: {
      id: "Warna sand-nya sangat netral dan bagus. Sangat cocok dengan celana shorts atau chino.",
      en: "Sand colorway is versatile and pairs well with shorts or relaxed chinos.",
    },
    createdAt: "2026-03-09T14:40:00Z",
    isDemo: true,
    source: "seed",
  },

  // SH-01 (Avg: 4.67)
  {
    id: "rev-sh01-1",
    productId: "SH-01",
    rating: 5,
    authorName: "Dimas Anggara",
    body: {
      id: "Kemeja oxford terbaik di kelas harga ini. Tekstur kainnya kokoh tapi nyaman, kerah button-down tegak sempurna.",
      en: "Best oxford shirt in this price band. Substantial cloth texture with a button-down collar that rolls nicely.",
    },
    createdAt: "2026-02-05T11:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-sh01-2",
    productId: "SH-01",
    rating: 5,
    authorName: "Eko Prasetyo",
    body: {
      id: "Jatuhan kain rapi baik saat dimasukkan ke celana maupun dibiarkan keluar. Kancing matte-nya terkesan mewah.",
      en: "Drapes cleanly whether tucked into tailored trousers or worn untucked. The matte buttons feel elevated.",
    },
    createdAt: "2026-02-14T15:30:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-sh01-3",
    productId: "SH-01",
    rating: 4,
    authorName: "Tommy H.",
    body: {
      id: "Warna sky blue-nya pas, tidak terlalu terang. Menjadi kemeja kerja andalan saya.",
      en: "The sky blue shade is soft and workplace appropriate. My current everyday rotation staple.",
    },
    createdAt: "2026-02-23T08:45:00Z",
    isDemo: true,
    source: "seed",
  },

  // SH-02 (Avg: 4.0)
  {
    id: "rev-sh02-1",
    productId: "SH-02",
    rating: 4,
    authorName: "Rizky Ramadhan",
    body: {
      id: "Kerah camp collar-nya santai dan adem. Bahan campuran Tencel-nya sangat lembut dan jatuh bebas.",
      en: "Relaxed camp collar and lightweight hand. The Tencel blend is exceptionally fluid and cool.",
    },
    createdAt: "2026-02-08T10:10:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-sh02-2",
    productId: "SH-02",
    rating: 4,
    authorName: "Leo Chandra",
    body: {
      id: "Kelim bawahnya lurus membuat kemeja ini ideal dipakai santai di luar celana.",
      en: "Straight bottom hem makes it ideal for untucked casual wear on warm afternoons.",
    },
    createdAt: "2026-02-19T13:25:00Z",
    isDemo: true,
    source: "seed",
  },

  // SH-03 (Avg: 4.33)
  {
    id: "rev-sh03-1",
    productId: "SH-03",
    rating: 5,
    authorName: "Agus M.",
    body: {
      id: "Poplin katunnya padat dan licin. Mudah disetrika dan tidak mudah kusut parah saat beraktivitas.",
      en: "Crisp, dense poplin weave. Easy to iron and resists severe wrinkling throughout office hours.",
    },
    createdAt: "2026-02-18T09:20:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-sh03-2",
    productId: "SH-03",
    rating: 4,
    authorName: "Hendri S.",
    body: {
      id: "Plaket kancingnya rapi minimalis. Potongan regular fit-nya pas di dada dan bahu.",
      en: "Minimalist placket construction. Regular cut sits smoothly around chest and shoulder line.",
    },
    createdAt: "2026-02-25T14:15:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-sh03-3",
    productId: "SH-03",
    rating: 4,
    authorName: "Adrian W.",
    body: {
      id: "Warna cool grey sangat serbaguna untuk gaya smart casual.",
      en: "Cool grey shade is great for understated smart-casual dressing.",
    },
    createdAt: "2026-03-01T16:50:00Z",
    isDemo: true,
    source: "seed",
  },

  // SH-04 (Avg: 4.5)
  {
    id: "rev-sh04-1",
    productId: "SH-04",
    rating: 5,
    authorName: "Farhan Z.",
    body: {
      id: "Kain flanel disikat halus di kedua sisi. Motif kotaknya monokrom dan tidak mencolok.",
      en: "Double-brushed flannel with a plush touch. Understated monochrome pattern avoids visual noise.",
    },
    createdAt: "2026-02-24T11:40:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-sh04-2",
    productId: "SH-04",
    rating: 4,
    authorName: "Wahyu D.",
    body: {
      id: "Cukup hangat untuk dipakai sebagai jaket kemeja di atas kaos putih.",
      en: "Substantial warmth. Functions effectively as an overshirt layered over a white t-shirt.",
    },
    createdAt: "2026-03-02T15:30:00Z",
    isDemo: true,
    source: "seed",
  },

  // SH-05 (Avg: 4.0)
  {
    id: "rev-sh05-1",
    productId: "SH-05",
    rating: 4,
    authorName: "Galih P.",
    body: {
      id: "Saku samping tersembunyinya sangat berguna untuk menyimpan kunci tanpa merusak bentuk kemeja.",
      en: "In-seam hidden side pockets are a smart touch for holding small keys without bulging.",
    },
    createdAt: "2026-03-05T10:30:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-sh05-2",
    productId: "SH-05",
    rating: 4,
    authorName: "Taufik R.",
    body: {
      id: "Bahannya cepat kering dan kerahnya tetap tegak meski dicuci berkali-kali.",
      en: "Fabric dries quickly and collar maintains shape through repeated laundering.",
    },
    createdAt: "2026-03-08T17:10:00Z",
    isDemo: true,
    source: "seed",
  },

  // HD-01 (Avg: 4.67)
  {
    id: "rev-hd01-1",
    productId: "HD-01",
    rating: 5,
    authorName: "Alvin Gunawan",
    body: {
      id: "Hoodie tanpa tali serut ini memberikan estetika minimalis yang sangat modern. Tudungnya tegak sempurna.",
      en: "Drawstring-free hood gives this a clean architectural edge. The hood stands up structured and full.",
    },
    createdAt: "2026-02-09T09:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-hd01-2",
    productId: "HD-01",
    rating: 5,
    authorName: "Yoga P.",
    body: {
      id: "Kain French terry 360 gsm tebal dan hangat tapi bagian dalamnya tidak berbulu rontok. Sangat berkualitas.",
      en: "Heavy 360 gsm French terry is warm without shedding lint on inner layers. True premium build.",
    },
    createdAt: "2026-02-17T14:15:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-hd01-3",
    productId: "HD-01",
    rating: 4,
    authorName: "Bambang S.",
    body: {
      id: "Rib pinggang dan pergelangan tangannya kuat menahan angin. Ukuran L pas untuk tinggi 178 cm.",
      en: "Ribbed waist and cuffs seal against the wind. Size L fits comfortably on a 178 cm frame.",
    },
    createdAt: "2026-02-27T16:00:00Z",
    isDemo: true,
    source: "seed",
  },

  // HD-02 (Avg: 4.33)
  {
    id: "rev-hd02-1",
    productId: "HD-02",
    rating: 5,
    authorName: "Satria D.",
    body: {
      id: "Sweatshirt loopback yang sangat nyaman untuk kerja di ruangan dingin. Jahitannya rapi tanpa cacat.",
      en: "Comfortable loopback sweatshirt for air-conditioned workspaces. Flatlock seams eliminate friction.",
    },
    createdAt: "2026-02-20T10:30:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-hd02-2",
    productId: "HD-02",
    rating: 4,
    authorName: "Niko R.",
    body: {
      id: "Warna cool grey-nya netral dan tidak mudah pudar. Sangat layak untuk harganya.",
      en: "Cool grey colorway is easy to pair and holds color fastness. Great value.",
    },
    createdAt: "2026-02-28T13:45:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-hd02-3",
    productId: "HD-02",
    rating: 4,
    authorName: "Felix M.",
    body: {
      id: "Potongannya reguler santai, cocok dipakai di atas kaos maupun langsung menyentuh kulit.",
      en: "Regular relaxed cut works well over t-shirts or directly against skin.",
    },
    createdAt: "2026-03-05T11:20:00Z",
    isDemo: true,
    source: "seed",
  },

  // HD-03 (Avg: 4.5)
  {
    id: "rev-hd03-1",
    productId: "HD-03",
    rating: 5,
    authorName: "Samuel H.",
    body: {
      id: "Ritsleting dua arahnya sangat halus dan praktis saat berkendara atau duduk santai. Bahan fleece 380 gsm sangat hangat.",
      en: "The two-way zipper glides smoothly and avoids bunching when seated. 380 gsm fleece provides solid insulation.",
    },
    createdAt: "2026-03-06T15:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-hd03-2",
    productId: "HD-03",
    rating: 4,
    authorName: "Hendra B.",
    body: {
      id: "Saku depan terbagi rapi dengan jahitan kuat di sudut-sudutnya. Sangat puas.",
      en: "Split kangaroo pockets are neatly bartacked at stress corners. Very pleased with build.",
    },
    createdAt: "2026-03-08T09:40:00Z",
    isDemo: true,
    source: "seed",
  },

  // HD-04 (Avg: 4.0)
  {
    id: "rev-hd04-1",
    productId: "HD-04",
    rating: 4,
    authorName: "Rio Dewanto",
    body: {
      id: "Kerah tingginya berdiri tegak dan ritsleting seperempatnya memberi aksen rapi di dada.",
      en: "Stand collar stays upright and the concealed quarter zipper gives a sharp finish to the neckline.",
    },
    createdAt: "2026-03-07T14:15:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-hd04-2",
    productId: "HD-04",
    rating: 4,
    authorName: "Andre V.",
    body: {
      id: "Warna dark navy-nya pekat dan elegan. Pas untuk gaya kasual perkotaan.",
      en: "Deep dark navy colorway looks refined. Fits comfortably for urban commutes.",
    },
    createdAt: "2026-03-09T16:30:00Z",
    isDemo: true,
    source: "seed",
  },

  // PN-01 (Avg: 4.67)
  {
    id: "rev-pn01-1",
    productId: "PN-01",
    rating: 5,
    authorName: "Pandu Wijaya",
    body: {
      id: "Celana potongan lurus terbaik. Garisnya jatuh lurus dari pinggul ke pergelangan kaki, membuat siluet kaki tampak tinggi dan rapi.",
      en: "Superb straight-leg cut. Falls straight from hip to hem, creating a clean elongated leg line.",
    },
    createdAt: "2026-02-04T12:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-pn01-2",
    productId: "PN-01",
    rating: 5,
    authorName: "Rian Pratama",
    body: {
      id: "Kain katun twill 260 gsm sangat awet dan tahan gesekan. Saku sampingnya dalam, aman untuk dompet dan ponsel.",
      en: "260 gsm twill holds up to daily wear. Slash pockets are deep enough to secure larger phones.",
    },
    createdAt: "2026-02-16T11:25:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-pn01-3",
    productId: "PN-01",
    rating: 4,
    authorName: "Doni K.",
    body: {
      id: "Ukuran pinggang 34 pas akurat sesuai size guide. Sangat merekomendasikan warna charcoal.",
      en: "Waist size 34 matches the size chart accurately. Charcoal colorway is versatile.",
    },
    createdAt: "2026-02-26T17:10:00Z",
    isDemo: true,
    source: "seed",
  },

  // PN-02 (Avg: 4.5)
  {
    id: "rev-pn02-1",
    productId: "PN-02",
    rating: 5,
    authorName: "Gilang R.",
    body: {
      id: "Sedikit elastisitas dari elastane membuat chino ini nyaman sekali untuk naik tangga dan duduk lama.",
      en: "Subtle elastane stretch makes these chinos incredibly comfortable for stairs and extended desk sitting.",
    },
    createdAt: "2026-02-11T13:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-pn02-2",
    productId: "PN-02",
    rating: 4,
    authorName: "Ilham T.",
    body: {
      id: "Bagian paha leluasa dan meruncing lembut di betis. Sangat rapi dengan sepatu sneakers putih.",
      en: "Relaxed thigh with a gentle calf taper. Pairs neatly with low-profile white sneakers.",
    },
    createdAt: "2026-02-22T15:40:00Z",
    isDemo: true,
    source: "seed",
  },

  // PN-03 (Avg: 4.5)
  {
    id: "rev-pn03-1",
    productId: "PN-03",
    rating: 5,
    authorName: "Ardiansyah",
    body: {
      id: "Saku kargo yang flat membuat celana ini tidak tampak bulky. Bahan ripstop-nya kuat dan tangguh.",
      en: "Flat cargo pockets eliminate unsightly bulk. Heavy ripstop weave feels nearly indestructible.",
    },
    createdAt: "2026-02-21T09:10:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-pn03-2",
    productId: "PN-03",
    rating: 4,
    authorName: "Jerry L.",
    body: {
      id: "Jahitan lutut berartikulasi memudahkan bergerak jongkok maupun bersepeda santai.",
      en: "Articulated knee darts provide ease of motion when bending or cycling casually.",
    },
    createdAt: "2026-03-01T11:50:00Z",
    isDemo: true,
    source: "seed",
  },

  // PN-04 (Avg: 4.5)
  {
    id: "rev-pn04-1",
    productId: "PN-04",
    rating: 5,
    authorName: "Danu Kusuma",
    body: {
      id: "Lipit tunggal depan memberikan ruang paha yang nyaman tanpa membuat celana terlihat gombrong. Jatuh kainnya sangat mewah.",
      en: "Forward single pleats add room through the seat without bagginess. Fabric drapes impeccably.",
    },
    createdAt: "2026-03-05T12:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-pn04-2",
    productId: "PN-04",
    rating: 4,
    authorName: "Wisnu B.",
    body: {
      id: "Tahan kusut seharian dipakai meeting. Meruncing halus di pergelangan kaki.",
      en: "Crease resistant after full days of meetings. Tapers gracefully to the ankles.",
    },
    createdAt: "2026-03-08T18:00:00Z",
    isDemo: true,
    source: "seed",
  },

  // PN-05 (Avg: 4.33)
  {
    id: "rev-pn05-1",
    productId: "PN-05",
    rating: 5,
    authorName: "Bagus Setia",
    body: {
      id: "Panjang 7 inci tepat di atas lutut, tidak terlalu pendek atau terlalu panjang. Pinggang karetnya nyaman.",
      en: "7-inch inseam lands right above the knee. The covered elastic waistband feels soft on skin.",
    },
    createdAt: "2026-03-06T10:45:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-pn05-2",
    productId: "PN-05",
    rating: 4,
    authorName: "Ari Wibowo",
    body: {
      id: "Tali serut internal menjaga tampilan depan tetap bersih tanpa tali menggantung keluar.",
      en: "Internal drawcord keeps the front waist smooth without loose dangling cords.",
    },
    createdAt: "2026-03-08T13:10:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-pn05-3",
    productId: "PN-05",
    rating: 4,
    authorName: "Gading M.",
    body: {
      id: "Saku belakang beritsleting aman untuk kartu saat jalan-jalan santai.",
      en: "Zippered rear pocket is secure for cards during weekend walks.",
    },
    createdAt: "2026-03-09T15:20:00Z",
    isDemo: true,
    source: "seed",
  },

  // OW-01 (Avg: 4.67)
  {
    id: "rev-ow01-1",
    productId: "OW-01",
    rating: 5,
    authorName: "Raffi Ahmad P.",
    body: {
      id: "Jaket coach paling bersih yang pernah saya lihat. Kancing jepit matte dan kerah lipatnya sangat tajam.",
      en: "Cleanest coach jacket design on the market. Matte snap buttons and crisp collar line look razor sharp.",
    },
    createdAt: "2026-02-12T11:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ow01-2",
    productId: "OW-01",
    rating: 5,
    authorName: "Harris Tan",
    body: {
      id: "Lapisan DWR efektif menahan gerimis ringan. Furing katun di dalam membuatnya tidak lengket saat berkeringat.",
      en: "DWR finish repels light drizzles effortlessly. Cotton lining keeps it comfortable against bare arms.",
    },
    createdAt: "2026-02-21T16:30:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ow01-3",
    productId: "OW-01",
    rating: 4,
    authorName: "Surya D.",
    body: {
      id: "Tali serut kelim bawah memungkinkan jaket disesuaikan bentuknya saat berangin.",
      en: "Hem cinch cord allows easy silhouette tightening when wind picks up.",
    },
    createdAt: "2026-03-02T09:15:00Z",
    isDemo: true,
    source: "seed",
  },

  // OW-02 (Avg: 4.5)
  {
    id: "rev-ow02-1",
    productId: "OW-02",
    rating: 5,
    authorName: "Lukman Hakim",
    body: {
      id: "Kerah tegak berkancing ganda ala Harrington klasik. Ventilasi payung di punggung membantu udara bersirkulasi.",
      en: "Classic Harrington dual-button stand collar. The umbrella back vent works nicely for air ventilation.",
    },
    createdAt: "2026-02-25T14:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ow02-2",
    productId: "OW-02",
    rating: 4,
    authorName: "Rudy K.",
    body: {
      id: "Potongan tailored rapi. Pas untuk dipakai harian di atas kemeja atau kaos crewneck.",
      en: "Smart tailored fit. Versatile over oxford shirts or simple crew tees.",
    },
    createdAt: "2026-03-03T17:20:00Z",
    isDemo: true,
    source: "seed",
  },

  // OW-03 (Avg: 4.33)
  {
    id: "rev-ow03-1",
    productId: "OW-03",
    rating: 5,
    authorName: "Irfan Maulana",
    body: {
      id: "Kanvas duck 280 gsm sangat kokoh. Saku dada ganda fungsional dan muat banyak barang kecil.",
      en: "Heavy 280 gsm duck canvas feels rugged. Dual chest pockets are roomy and sturdy.",
    },
    createdAt: "2026-02-28T10:10:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ow03-2",
    productId: "OW-03",
    rating: 4,
    authorName: "Toni B.",
    body: {
      id: "Bagus sebagai lapisan luar di musim hujan. Jatuhan boxy-nya sangat pas.",
      en: "Excellent outer layer for transitional weather. Boxy cut accommodates knitwear underneath.",
    },
    createdAt: "2026-03-04T13:40:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ow03-3",
    productId: "OW-03",
    rating: 4,
    authorName: "Erik S.",
    body: {
      id: "Jahitan ganda di seluruh bagian jaket memberi rasa aman akan durabilitasnya.",
      en: "Double-needle stitching across key seams gives reassurance of long-term durability.",
    },
    createdAt: "2026-03-07T16:00:00Z",
    isDemo: true,
    source: "seed",
  },

  // OW-04 (Avg: 4.5)
  {
    id: "rev-ow04-1",
    productId: "OW-04",
    rating: 5,
    authorName: "Ferry Salim",
    body: {
      id: "Vest empuk yang sangat ringan tapi memberi kehangatan dada yang cukup. Desain quilting horizontalnya modern.",
      en: "Lightweight padded vest with substantial core warmth. Wide horizontal baffles look sleek and architectural.",
    },
    createdAt: "2026-03-06T11:30:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ow04-2",
    productId: "OW-04",
    rating: 4,
    authorName: "Dion W.",
    body: {
      id: "Saku samping ritsleting tersembunyi dengan lapisan penghangat tangan yang lembut.",
      en: "Concealed zip handwarmer pockets lined with soft fleece. Practical and discreet.",
    },
    createdAt: "2026-03-09T14:00:00Z",
    isDemo: true,
    source: "seed",
  },

  // AC-01 (Avg: 4.67)
  {
    id: "rev-ac01-1",
    productId: "AC-01",
    rating: 5,
    authorName: "Vicky Prasetya",
    body: {
      id: "Kanvas 16oz-nya sangat tebal dan bisa berdiri sendiri saat ditaruh di lantai. Muat laptop 15 inci tanpa sesak.",
      en: "Heavy 16oz canvas stands upright on its own. Accommodates 15-inch laptop and essentials easily.",
    },
    createdAt: "2026-02-15T09:40:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ac01-2",
    productId: "AC-01",
    rating: 5,
    authorName: "Arya S.",
    body: {
      id: "Jahitan kotak silang pada tali pegangan sangat kuat. Saku kecil di bagian dalam berguna untuk kartu transportasi.",
      en: "Box-X reinforced handle stitching is ultra solid. Small inner pocket holds keys and travel passes neatly.",
    },
    createdAt: "2026-02-23T15:10:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ac01-3",
    productId: "AC-01",
    rating: 4,
    authorName: "Chandra M.",
    body: {
      id: "Warna off-white-nya bersih dengan bintik serat katun alami yang otentik.",
      en: "Off white shade showcases authentic natural unbleached cotton specks. Simple and purposeful.",
    },
    createdAt: "2026-03-03T11:50:00Z",
    isDemo: true,
    source: "seed",
  },

  // AC-02 (Avg: 4.5) - Note: Out of stock intentional in seedInventory
  {
    id: "rev-ac02-1",
    productId: "AC-02",
    rating: 5,
    authorName: "Kevin Sanjaya",
    body: {
      id: "Bentuk topi washed 6-panel ini pas di kepala tanpa bagian mahkota yang terlalu tinggi. Gesper kuningan kokoh.",
      en: "Low-crown 6-panel silhouette fits snug without awkward cone shape. Antique brass clasp feels sturdy.",
    },
    createdAt: "2026-02-26T10:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ac02-2",
    productId: "AC-02",
    rating: 4,
    authorName: "Nanda P.",
    body: {
      id: "Visor melengkung alami melindungi mata dengan baik. Semoga cepat restock!",
      en: "Natural pre-curved brim provides good shade. Hope it restocks soon!",
    },
    createdAt: "2026-03-02T16:20:00Z",
    isDemo: true,
    source: "seed",
  },

  // AC-03 (Avg: 4.5)
  {
    id: "rev-ac03-1",
    productId: "AC-03",
    rating: 5,
    authorName: "Rudi Hartono",
    body: {
      id: "Gesper jepit tanpa lubang sangat presisi, bisa dikencangkan tepat sesuai kenyamanan perut sepanjang hari.",
      en: "Hole-less compression buckle adjusts with millimetric precision throughout the day.",
    },
    createdAt: "2026-03-07T12:00:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ac03-2",
    productId: "AC-03",
    rating: 4,
    authorName: "Zaky M.",
    body: {
      id: "Anyaman kanvas katun padat tidak mudah terpuntir di kolong celana. Ujung logamnya rapi.",
      en: "Dense webbing doesn't twist through belt loops. Metal end cap prevents fraying.",
    },
    createdAt: "2026-03-09T17:30:00Z",
    isDemo: true,
    source: "seed",
  },

  // AC-04 (Avg: 4.5)
  {
    id: "rev-ac04-1",
    productId: "AC-04",
    rating: 5,
    authorName: "Glenn F.",
    body: {
      id: "Bantalan terry empuk di telapak kaki sangat nyaman untuk seharian jalan kaki. Karet rib di betis tidak merosot.",
      en: "Plush bottom cushioning is a lifesaver for days with high step counts. Stay-up ribbing stays put.",
    },
    createdAt: "2026-03-08T11:15:00Z",
    isDemo: true,
    source: "seed",
  },
  {
    id: "rev-ac04-2",
    productId: "AC-04",
    rating: 4,
    authorName: "Tomi W.",
    body: {
      id: "Paket 2 pasang bernuansa monokrom ini sangat hemat untuk kualitas katun combed berbobot tebal.",
      en: "2-pack coordinated monochrome tones offer solid value for dense combed cotton socks.",
    },
    createdAt: "2026-03-09T18:00:00Z",
    isDemo: true,
    source: "seed",
  },
];

