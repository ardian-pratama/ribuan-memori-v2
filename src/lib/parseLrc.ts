export type Kata = { t: number; w: string };
export type Baris = { n: number; start: number; end: number; words: Kata[] };

export const parseLrc = (
  src: string, koreksi: Record<number, number>, lrcOffset: number, akhir: number,
): Baris[] => {
  // [offset:+ms] pada LRC berarti lirik muncul lebih cepat
  const tag = Number(/\[offset:\s*([+-]?\d+)\]/i.exec(src)?.[1] ?? 0) / 1000;
  const mentah: { t: number; teks: string }[] = [];
  for (const row of src.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const m = /^\s*\[(\d+):(\d+(?:\.\d+)?)\](.*)$/.exec(row);
    if (m) mentah.push({ t: Number(m[1]) * 60 + Number(m[2]) - tag - lrcOffset, teks: m[3].trim() });
  }
  mentah.sort((a, b) => a.t - b.t);
  let n = 0;
  const isi = mentah.map((r) => {
    if (!r.teks) return { ...r, n: 0 };
    n += 1;
    return { ...r, n, t: koreksi[n] ?? r.t };
  });
  return isi.flatMap((r, i) => {
    if (!r.n) return [];
    const end = isi[i + 1]?.t ?? akhir;
    const list = r.teks.split(/\s+/);
    const sebar = Math.min((end - r.t) * 0.8, 3.8); // perkiraan, .lrc tanpa waktu per kata
    return [{ n: r.n, start: r.t, end, words: list.map((w, k) => ({ w, t: r.t + (k * sebar) / list.length })) }];
  });
};
