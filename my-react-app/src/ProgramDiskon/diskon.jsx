import React, { useState } from "react";
import "./diskon.css";

const ProgramDiskon = () => {
  const [totalBeli, setTotalBeli] = useState("");
  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [panjangNama, setPanjangNama] = useState(0);
  const [diskonPersen, setDiskonPersen] = useState(0);
  const [diskonRupiah, setDiskonRupiah] = useState(0);
  const [totalBayar, setTotalBayar] = useState(0);
  const [jenisDiskon, setJenisDiskon] = useState("");

  // fungsi umum untuk hitung diskon
  const hitungDiskon = (kelipatan) => {
    if (namaPelanggan.trim() === "" || totalBeli === "") {
      alert("Isi dulu total pembelian dan nama pelanggan!");
      return;
    }

    const panjang = namaPelanggan.replace(/\s+/g, "").length;
    const persen = panjang * kelipatan;
    const total = parseFloat(totalBeli);
    const potongan = (persen / 100) * total;
    const bayar = total - potongan;

    setPanjangNama(panjang);
    setDiskonPersen(persen);
    setDiskonRupiah(potongan);
    setTotalBayar(bayar);
    setJenisDiskon(`Diskon ${kelipatan}`);
  };

  return (
    <div className="diskon-container">
      <div className="diskon-card">
        <h2>Program Diskon Berdasarkan Panjang Nama</h2>

        <div className="diskon-form">
          <div className="form-group">
            <label>Total Pembelian (Rp):</label>
            <input
              type="number"
              value={totalBeli}
              onChange={(e) => setTotalBeli(e.target.value)}
              placeholder="Masukkan total pembelian"
            />
          </div>

          <div className="form-group">
            <label>Nama Pelanggan:</label>
            <input
              type="text"
              value={namaPelanggan}
              onChange={(e) => setNamaPelanggan(e.target.value)}
              placeholder="Masukkan nama pelanggan"
            />
          </div>

          <div className="button-group">
            <button type="button" onClick={() => hitungDiskon(1)}>
              Diskon 1
            </button>
            <button type="button" onClick={() => hitungDiskon(2)}>
              Diskon 2
            </button>
          </div>
        </div>

        <div className="hasil">
          <h3>Hasil Perhitungan</h3>
          <p><strong>Nama:</strong> {namaPelanggan || "-"}</p>
          <p><strong>Panjang Nama:</strong> {panjangNama} huruf</p>
          <p><strong>Jenis Diskon:</strong> {jenisDiskon || "-"}</p>
          <p>
            <strong>Total Diskon:</strong> {diskonPersen}% (Rp{" "}
            {diskonRupiah.toLocaleString("id-ID")})
          </p>
          <p>
            <strong>Total Bayar Setelah Diskon:</strong> Rp{" "}
            {totalBayar.toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProgramDiskon;
