import { projects } from '@/data/projects';
import { notFound } from 'next/navigation';

export default async function ProjectPage({ params }: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const project = projects.find((proj) => proj.slug === slug);

  if (!project) {
    console.log(`Project with slug '${slug}' not found.`);
    notFound();
  }

  return (
    <div className="flex flex-col bg-card rounded-2xl container my-8 mx-auto gap-4 font-mono p-8">
      <h1 className="text-6xl font-bold">{project.name}</h1>
      <p className="text-lg">{project.description}</p>
    </div>
  );
}
