export const links = [
  { path: "/", title: "Laman Utama" },
  { path: "/korporat/", title: "Korporat" },
  { path: "/kerjasama-koperasi/", title: "Kerjasama Koperasi" },
  { path: "/pendidikan-emas/", title: "Pendidikan Emas" },
];

export const pages = {
  "/korporat/": {
    introduction: "Koperasi Serbaguna Dinar Berhad membina jaringan untuk meneroka peluang ekonomi dan memperkasa anggota melalui pendidikan serta kerjasama.",
    sections: [
      {
        title: "Visi dan misi",
        cards: [
          ["Visi", "Menjadi koperasi yang progresif dan dipercayai dalam membangunkan jaringan kerjasama serta peluang ekonomi yang memberi manfaat bersama."],
          ["Misi", "Mengukuhkan hubungan antara koperasi, meneroka peluang yang sesuai dan memperkasa anggota melalui pendidikan serta maklumat yang jelas."],
        ],
      },
      {
        title: "Bidang tumpuan",
        cards: [
          ["Jaringan koperasi", "Membina hubungan dengan koperasi dan rakan strategik yang berminat meneroka kerjasama."],
          ["Peluang ekonomi", "Menilai inisiatif yang sesuai dengan matlamat dan kemampuan koperasi."],
          ["Pemerkasaan anggota", "Menggalakkan pendidikan kewangan dan kesedaran emas supaya anggota dapat membuat keputusan berdasarkan kefahaman."],
          ["Teknologi", "Meneroka platform digital yang boleh memudahkan penyampaian maklumat dan pelaksanaan inisiatif."],
        ],
      },
      {
        title: "Nilai teras",
        introduction: "Integriti, kerjasama, amanah, inovasi dan manfaat bersama membentuk cara KODINAR menilai peluang dan membina hubungan.",
      },
    ],
    callToAction: links[2],
  },
  "/kerjasama-koperasi/": {
    introduction: "KODINAR membuka ruang perbincangan untuk koperasi yang mahu menilai peluang kerjasama dalam pendidikan dan penggunaan platform emas.",
    sections: [
      {
        title: "Peranan dalam ekosistem",
        cards: [
          ["KODINAR", "Menyelaras jaringan koperasi dan memudah cara perbincangan awal mengenai kerjasama."],
          ["MarhakimGold", "Menyokong pendidikan, latihan dan bimbingan melalui SedarEMAS, FahamEMAS dan SimpanEMAS."],
          ["KABGold", "Menyediakan platform produk dan transaksi emas. Caj, pemilikan dan proses transaksi tertakluk kepada dokumen rasmi penyedia."],
        ],
      },
      {
        title: "Bagaimana kerjasama diteroka",
        introduction: "Inisiatif ini berada pada peringkat penerokaan. Pelaksanaan tertakluk kepada penilaian, kelulusan koperasi dan syarat pihak berkaitan.",
        steps: [
          ["Perbincangan awal", "Kenal pasti matlamat, keperluan dan soalan koperasi."],
          ["Penilaian dalaman", "Koperasi menilai kesesuaian, kos, risiko dan keperluan kelulusan Lembaga."],
          ["Keputusan dan penerangan", "Jika diluluskan, koperasi menjelaskan pilihan dan syarat kepada anggota. Penyertaan anggota adalah sukarela."],
        ],
      },
    ],
    callToAction: links[3],
  },
  "/pendidikan-emas/": {
    introduction: "Fahami cara harga berubah, hak pemilikan dan kos urus niaga sebelum membuat keputusan berkaitan emas.",
    sections: [
      {
        title: "Tiga langkah pembelajaran",
        cards: [
          ["SedarEMAS", "Kenali peranan emas sebagai salah satu pilihan simpan nilai dan faktor yang mempengaruhi harganya."],
          ["FahamEMAS", "Teliti perbezaan emas fizikal dan digital, cara pemilikan direkodkan, caj, pengeluaran dan jual balik."],
          ["SimpanEMAS", "Rancang penyimpanan mengikut matlamat dan kemampuan. Beri diri masa untuk menilai pilihan dan elakkan berhutang untuk membeli emas."],
        ],
      },
      {
        title: "Soalan lazim",
        questions: [
          ["Adakah harga emas boleh turun?", "Ya. Harga boleh naik atau turun. Nilai jual balik turut dipengaruhi oleh beza harga beli dan jual serta kos berkaitan."],
          ["Apakah perkara yang perlu disemak sebelum membeli?", "Semak harga beli dan jual, caj, cara pemilikan direkodkan, syarat pengeluaran, proses jual balik dan risiko platform."],
          ["Adakah anggota wajib membeli emas?", "Penyertaan dalam program dan pembelian adalah sukarela. Luangkan masa untuk membaca dokumen rasmi dan menilai kemampuan sendiri."],
        ],
      },
    ],
    callToAction: links[2],
  },
};
