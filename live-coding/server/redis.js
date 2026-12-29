// Upstash Redis lewat REST; variabelnya terisi otomatis saat database dihubungkan di Vercel.
const url = () => process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = () => process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

export const hasRedis = () => Boolean(url() && token());

// jalankan beberapa perintah sekaligus dan kembalikan hasilnya berurutan
export async function redis(...commands) {
  const response = await fetch(`${url()}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token()}` },
    body: JSON.stringify(commands),
  });
  if (!response.ok) throw new Error(`Redis menjawab ${response.status}`);
  return (await response.json()).map(({ result, error }) => {
    if (error) throw new Error(error);
    return result;
  });
}
