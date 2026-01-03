import Link from 'next/link'
export default function Home(){
  return (
    <div className="min-h-screen bg-[#0f2a5a] text-white flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-white/5 rounded-2xl p-8 shadow-lg">
        <header className="flex items-center gap-4">
          <img src="/assets/logo.png" alt="GrowUpYuk!" className="w-20 h-20 object-contain"/>
          <div>
            <h1 className="text-4xl font-bold">Bawa UMKM Anda ke Dunia Digital — Mudah, Terukur, Terjangkau.</h1>
            <p className="mt-2 text-gray-200">GrowUpYuk! — Agency digital marketing untuk UMKM</p>
          </div>
        </header>
        <main className="mt-8">
          <Link href="/packages"><a className="inline-block px-5 py-3 bg-blue-500 rounded-lg">Lihat Paket & Harga</a></Link>
        </main>
      </div>
    </div>
  )
}
