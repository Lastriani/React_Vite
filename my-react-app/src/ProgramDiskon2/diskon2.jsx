import React, { useState } from "react";
import "./diskon2.css";

const ProgramDiskon2 = () => {
   const [totalBeli, setTotalBeli] = useState("");
   const [namaPelanggan, setNamaPelanggan] = useState("");
   const [panjangNama, setPanjangNama] = useState(0);
   const [jumlahVokal, setJumlahVokal] = useState(0);
   const [diskon, setDiskon] = useState(0);
   const [totalBayar, setTotalBayar] = useState(0);

   const handleSubmit = (e) => {
      e.preventDefault();

      // Menghapus spasi dari nama
      const namaTanpaSpasi = namaPelanggan.replace(/\s+/g, "");

      // Hitung panjang nama
      const panjangNamaBaru = namaTanpaSpasi.length;

      // Hitung jumlah huruf vokal (a, i, u, e, o)
      const jumlahVokalBaru = (namaTanpaSpasi.match(/[aiueoAIUEO]/g) || [])
         .length;

      // Diskon = 1% per huruf vokal, maksimal 10%
      let diskonPersen = jumlahVokalBaru * 1;
      if (diskonPersen > 10) diskonPersen = 10;

      // Hitung harga akhir
      const hargaTotal = parseFloat(totalBeli);
      const potongan = (diskonPersen / 100) * hargaTotal;
      const totalAkhir = hargaTotal - potongan;

      // Update state
      setPanjangNama(panjangNamaBaru);
      setJumlahVokal(jumlahVokalBaru);
      setDiskon(diskonPersen);
      setTotalBayar(totalAkhir);
   };

   return (
      <div className="diskon2-container">
         <div className="diskon2-card">
            <h2>Program Diskon Berdasarkan Panjang Nama 2</h2>

            <form onSubmit={handleSubmit} className="diskon2-form">
               <div className="form-group">
                  <label>Total Pembelian (Rp):</label>
                  <input
                     type="number"
                     value={totalBeli}
                     onChange={(e) => setTotalBeli(e.target.value)}
                     required
                     min="0"
                  />
               </div>

               <div className="form-group">
                  <label>Nama Pelanggan:</label>
                  <input
                     type="text"
                     value={namaPelanggan}
                     onChange={(e) => setNamaPelanggan(e.target.value)}
                     required
                  />
               </div>

               <button type="submit" className="btn-hitung">
                  Hitung Diskon
               </button>
            </form>

            <div className="hasil">
               <p>
                  <strong>Nama:</strong> {namaPelanggan || "-"}
               </p>
               <p>
                  <strong>Panjang Nama:</strong> {panjangNama} huruf
               </p>
               <p>
                  <strong>Huruf Vokal:</strong> {jumlahVokal} huruf
               </p>
               <p>
                  <strong>Total Diskon:</strong> {diskon}%
               </p>
               <p>
                  <strong>Total Bayar Setelah Diskon:</strong> Rp{" "}
                  {totalBayar.toFixed(2)}
               </p>
            </div>
         </div>
      </div>
   );
};

export default ProgramDiskon2;
