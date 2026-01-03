import {useState} from 'react'
export default function Onboarding(){
  const [brief,setBrief] = useState('')
  async function handleSubmit(e){
    e.preventDefault()
    const res = await fetch((process.env.NEXT_PUBLIC_API_BASE || '') + '/api/projects/complete-onboarding', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({brief})
    })
    if(res.ok) alert('Onboarding submitted (demo)')
  }
  return (
    <div className="min-h-screen p-8 bg-white">
      <h2 className="text-2xl font-bold">Onboarding Project</h2>
      <form onSubmit={handleSubmit} className="mt-4 max-w-2xl">
        <label className="block">Brief (upload brand assets in Project Workspace later)
          <textarea value={brief} onChange={e=>setBrief(e.target.value)} className="w-full p-2 border rounded mt-1" rows={6}></textarea>
        </label>
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Submit Onboarding</button>
      </form>
    </div>
  )
}
