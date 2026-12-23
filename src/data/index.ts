export const FPS = 30, W = 1080, H = 1920, TOTAL = 1303, LRC_OFFSET = 0, AKHIR = 43.43;
// Vokal L02 terdengar 0,5 dtk lebih awal daripada timestamp di .lrc
export const KOREKSI: Record<number, number> = { 2: 5.42 };
export const WARNA = { bg: '#1B1512', kertas: '#F4EBDD', jingga: '#E89B4C', bata: '#B5523B', biru: '#7C93A8' };

export type Ukuran = 'besar' | 'sedang' | 'kecil';
export type Posisi = 'atas' | 'tengah' | 'bawah';
export type Rasa = 'tanya' | 'hangat' | 'pedih' | 'ikhlas';
export type Foto = 'berdua' | 'rombongan' | 'jendela' | 'lambaian' | 'apiUnggun' | 'jalan' | 'hujan';
export type Transisi = 'larut' | 'rana' | 'whip' | 'geser' | 'zoomKeluar' | 'cahaya' | 'kilat' | 'tutup';
export type Pasang = [number, number];
export type Scene = {
  id: string; from: number; to: number; baris: number; ukuran: Ukuran; posisi: Posisi;
  rasa: Rasa; foto: Foto; s: Pasang; x: Pasang; y: Pasang; r: Pasang; goyang: Pasang; keluar: Transisi;
};

const sc = (id: string, from: number, to: number, baris: number, ukuran: Ukuran, posisi: Posisi,
  rasa: Rasa, foto: Foto, s: Pasang, keluar: Transisi,
  x: Pasang = [0, 0], y: Pasang = [0, 0], r: Pasang = [0, 0], goyang: Pasang = [0, 0]): Scene =>
  ({ id, from, to, baris, ukuran, posisi, rasa, foto, s, x, y, r, goyang, keluar });

export const SCENES: Scene[] = [
  sc('S01', 0, 88, 1, 'besar', 'tengah', 'tanya', 'berdua', [1.0, 1.18], 'larut', [0, 0], [0, -30]),
  sc('S02', 88, 162, 1, 'kecil', 'bawah', 'tanya', 'rombongan', [1.12, 1.12], 'rana', [40, -40], [0, 0], [-1, 1]),
  sc('S03', 162, 238, 2, 'besar', 'atas', 'tanya', 'rombongan', [1.15, 1.05], 'whip', [0, -20]),
  sc('S04', 238, 312, 2, 'kecil', 'bawah', 'tanya', 'jendela', [1.05, 1.12], 'geser'),
  sc('S05', 312, 388, 3, 'besar', 'tengah', 'tanya', 'berdua', [1.0, 1.04], 'larut'),
  sc('S06', 388, 463, 3, 'sedang', 'atas', 'tanya', 'jendela', [1.12, 0.94], 'zoomKeluar'),
  sc('S07', 463, 538, 4, 'besar', 'bawah', 'tanya', 'lambaian', [1.14, 1.14], 'larut', [0, 0], [120, -120]),
  sc('S08', 538, 608, 4, 'kecil', 'bawah', 'tanya', 'berdua', [1.02, 1.08], 'larut'),
  sc('S09', 608, 650, 5, 'besar', 'tengah', 'tanya', 'rombongan', [1.35, 0.8], 'zoomKeluar'),
  sc('S10', 650, 735, 6, 'besar', 'tengah', 'hangat', 'rombongan', [1.0, 1.16], 'cahaya'),
  sc('S11', 735, 801, 6, 'kecil', 'bawah', 'hangat', 'apiUnggun', [1.1, 1.06], 'geser', [-25, 25]),
  sc('S12', 801, 875, 7, 'sedang', 'atas', 'hangat', 'jalan', [1.18, 1.24], 'larut', [90, -90], [60, -60]),
  sc('S13', 875, 949, 7, 'besar', 'tengah', 'hangat', 'jalan', [1.0, 1.2], 'whip'),
  sc('S14', 949, 1025, 8, 'besar', 'bawah', 'pedih', 'hujan', [1.1, 1.14], 'larut', [0, 0], [0, 0], [0, 0], [6, 6]),
  sc('S15', 1025, 1100, 8, 'kecil', 'atas', 'pedih', 'hujan', [1.14, 1.04], 'kilat', [0, 0], [0, 0], [0, 0], [6, 0]),
  sc('S16', 1100, 1213, 9, 'besar', 'tengah', 'ikhlas', 'jalan', [1.45, 1.0], 'larut'),
  sc('S17', 1213, 1303, 9, 'kecil', 'bawah', 'ikhlas', 'lambaian', [1.02, 0.92], 'tutup'),
];

// setengah lebar jendela transisi (frame); 'tutup' = panjang pudar di akhir
export const SETENGAH: Record<Transisi, number> =
  { larut: 8, rana: 4, whip: 5, geser: 7, zoomKeluar: 7, cahaya: 10, kilat: 4, tutup: 30 };
