// ubah path sertifikat menjadi tautan yang bisa dibuka
export function toViewLink(path) {
  const fileId = path.includes("drive.google.com") && path.match(/id=([^&]+)/)?.[1];
  if (fileId) return `https://drive.google.com/file/d/${fileId}/view`;
  // file lokal: encode supaya nama dengan spasi tetap bisa diakses
  return path.split("/").map(encodeURIComponent).join("/");
}

// foto sertifikat: public/sertifikat/foto/<nama sertifikat, huruf kecil dan tanda hubung>.webp
export function toPhoto(name) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `/sertifikat/foto/${slug}.webp`;
}
