import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const calonPeserta = [
    { nama: 'Himeru', nilaiUjian: 100 },
    { nama: 'Arif', nilaiUjian: 90 },
    { nama: 'Ibrahim', nilaiUjian: 93 },
    { nama: 'Ibnu', nilaiUjian: 79 },
    { nama: 'Surya', nilaiUjian: 74 }
  ]

  //Tugas 1

  const daftarPeserta = calonPeserta.filter(
    (peserta) => peserta.nilaiUjian >= 80
  );
  console.log(daftarPeserta);

  //Tugas 2

  const daftarNamaLolos = daftarPeserta.map(peserta => peserta.nama);

  console.log("Daftar Semua Nama", daftarNamaLolos);

  return (
    <>
      <div>
        <h1>Seleksi Lomba</h1>
        <h2>Peserta Lolos</h2>
        <ul>
          {daftarPeserta.map((peserta) => (
            <li>{peserta.nama} - Nilai: {peserta.nilaiUjian}</li>
          ))}
        </ul>

        <h2>Daftar semua nama yang lolos</h2>
        <ul>
          {daftarNamaLolos.map((nama) => (
            <li>{nama}</li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
