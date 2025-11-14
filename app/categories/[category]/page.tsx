import { notFound, redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../lib/auth'
import Image from 'next/image'

const placeholders: Record<string, string[]> = {
  birthday: [
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop',
  ],
  oldies: [
    'https://images.unsplash.com/photo-1517341720772-85d4e2d9fbb5?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1501527459-2f3bff2aaab1?w=800&h=600&fit=crop',
  ],
  children: [
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1477332552946-cfb384aeaf1c?w=800&h=600&fit=crop',
  ],
  nature: [
    'https://images.unsplash.com/photo-1464822759844-d150b343c800?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&h=600&fit=crop',
  ],
  abstract: [
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&h=600&fit=crop',
  ],
}

export default async function CategoryPage({ params }: { params: { category: string } }) {
  // Protect page - only admin can access
  const session = await getServerSession(authOptions)
  
  if (!session || session.user?.role !== 'admin') {
    redirect('/login')
  }

  const images = placeholders[params.category]
  if (!images) return notFound()

  const title = params.category.charAt(0).toUpperCase() + params.category.slice(1).replace('-', ' ')

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-8">
          {title}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, idx) => (
            <div key={idx} className="card overflow-hidden">
              <Image src={src} alt={title} width={800} height={600} className="w-full h-64 object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


