import {useRouter} from 'next/router'
import {useEffect, useState} from 'react'
export default function Workspace(){
  const router = useRouter()
  const { id } = router.query
  const [project, setProject] = useState(null)
  useEffect(()=>{
    if(!id) return
    fetch((process.env.NEXT_PUBLIC_API_BASE || '') + '/api/projects/'+id).then(r=>r.json()).then(setProject)
  }, [id])
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h2 className="text-2xl font-bold">Project Workspace</h2>
      {!project && <p>Loading (demo)...</p>}
      {project && (
        <div className="mt-4">
          <h3 className="text-xl">{project.title}</h3>
          <p>Status: {project.status}</p>
          <div className="mt-4">
            <h4 className="font-semibold">Deliverables</h4>
            <ul className="mt-2 space-y-2">
              {project.deliverables.map(d=>(
                <li key={d.id} className="p-3 border rounded bg-white">{d.title} — Status: {d.status}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}
