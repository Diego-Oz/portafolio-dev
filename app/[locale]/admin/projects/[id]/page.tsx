import { createClient } from '@/lib/supabase/server'
import { updateProject } from '@/app/actions/projects'
import { ProjectForm } from '../ProjectForm'
import { notFound } from 'next/navigation'

type PageProps = {
  params: Promise<{ id: string }>
}

export default async function EditProjectPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (!project) notFound()

  const updateWithId = updateProject.bind(null, id)

  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold text-white">Edit project</h1>
      <p className="mt-1 text-sm text-white/40">{project.title_es}</p>

      <div className="mt-8 max-w-3xl">
        <ProjectForm action={updateWithId} defaultValues={project} />
      </div>
    </div>
  )
}
