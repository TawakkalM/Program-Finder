import { ref } from "vue";

// Tiga jawaban pengguna. Kosong ('') artinya belum dipilih.
export const jenjang = ref("");
export const kelas = ref("");
export const tujuan = ref("");

export function resetJawaban() {
  jenjang.value = "";
  kelas.value = "";
  tujuan.value = "";
}
