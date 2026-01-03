import Link from 'next/link'
const PACKAGES = [
  {id: 'basic', name: 'Paket Digitalisasi UMKM', price: 1500000, duration_days:30, revision_limit:2},
  {id: 'content', name: 'Paket Konten Hemat', price:750000, duration_days:30, revision_limit:1},
  {id: 'ecommerce', name: 'Pembuatan Website Toko Online', price:2500000, duration_days:14, revision_limit:3}
]
export default function Packages(){
  return (
    <div className="min-h-screen p-8 bg-slate-50">
      <h2 className="text-3xl font-bold">Paket GrowUpYuk!</h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {PACKAGES.map(p=>(
          <div key={p.id} className="p-4 border rounded-lg bg-white">
            <h3 className="text-xl font-semibold">{p.name}</h3>
            <p className="mt-2">Harga: Rp {p.price.toLocaleString()}</p>
            <p>Durasi: {p.duration_days} hari</p>
            <p>Revisi: {p.revision_limit} kali</p>
            <Link href={{pathname:'/checkout', query:{packageId:p.id}}}><a className="mt-4 inline-block px-4 py-2 bg-blue-600 text-white rounded">Beli Paket</a></Link>
          </div>
        ))}
      </div>
    </div>
  )
}
