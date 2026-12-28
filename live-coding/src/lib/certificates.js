// ubah path sertifikat menjadi tautan yang bisa dibuka
export function toViewLink(path) {
  const fileId = path.includes("drive.google.com") && path.match(/id=([^&]+)/)?.[1];
  if (fileId) return `https://drive.google.com/file/d/${fileId}/view`;
  // file lokal: encode supaya nama dengan spasi tetap bisa diakses
  return path.split("/").map(encodeURIComponent).join("/");
}
