import React from 'react';

export const PrivacyNotice = () => (
  <details className="rounded border border-black bg-[#1D1D1F] p-2 text-left text-xs leading-relaxed text-[#C7C7CC]">
    <summary className="cursor-pointer font-semibold text-[#F5F5F7] underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
      Privasi & penggunaan
    </summary>
    <div className="mt-2 max-w-md space-y-2">
      <p>Sistem ini ditujukan untuk latihan dan penyusunan aba-aba PBB bagi pengguna yang diberi akses.</p>
      <p>Racikan otomatis dan riwayat disimpan pada browser perangkat ini; status akses menggunakan penyimpanan sesi. Cache aplikasi mendukung pemakaian luring. Hapus riwayat dari menu Sajian Lawas atau bersihkan data situs di pengaturan browser bila diperlukan.</p>
      <p>Fitur Bagi Tautan membawa isi racikan di alamat tautan, bukan dokumen terenkripsi. Hindari data pribadi/rahasia dan bagikan hanya kepada penerima yang dituju. Ekspor dan salin digunakan atas pilihan pengguna.</p>
      <p>Font Google dan dokumen eksternal dapat menghubungi penyedianya. Pertanyaan: <a className="underline" href="https://www.instagram.com/tontimuallimin/" target="_blank" rel="noreferrer">admin Tonti Mu’allimin</a>.</p>
    </div>
  </details>
);
