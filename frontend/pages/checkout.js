import {useRouter} from 'next/router'
import {useState} from 'react'
export default function Checkout(){
  const router = useRouter()
  const { packageId } = router.query
  const [name,setName] = useState('')
  async function handlePay(e){
    e.preventDefault()
    const res = await fetch((process.env.NEXT_PUBLIC_API_BASE || '') + '/api/checkout', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({packageId, name})
    })
    const data = await res.json()
    if(data && data.paymentUrl){
      window.location.href = data.paymentUrl
    } else {
      alert('Payment link not available in this demo.')
    }
  }
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <h2 className="text-2xl font-bold">Checkout</h2>
      <form onSubmit={handlePay} className="mt-4 max-w-md">
        <label className="block">Nama Pemesan<input value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 border rounded mt-1"/></label>
        <button className="mt-4 px-4 py-2 bg-green-600 text-white rounded">Bayar</button>
      </form>
    </div>
  )
}
