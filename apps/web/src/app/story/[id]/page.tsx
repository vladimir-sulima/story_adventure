export default function StoryPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Story {params.id}</h1>
        <p className="text-muted-foreground">Story detail page coming soon...</p>
      </div>
    </div>
  );
}
