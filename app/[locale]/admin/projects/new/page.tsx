import { createProject } from '@/app/actions/projects'
import { ProjectForm } from '../ProjectForm'

export default function NewProjectPage() {
  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold text-white">New project</h1>
      <p className="mt-1 text-sm text-white/40">Fill in the details below.</p>

      <div className="mt-8 max-w-3xl">
        <ProjectForm action={createProject} />
      </div>
    </div>
  )
}
