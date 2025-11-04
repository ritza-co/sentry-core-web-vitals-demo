import Image from 'next/image';
import Link from "next/link";

interface Album {
  userId: number;
  id: number;
  title: string;
  imageUrl: string;
  photographer: string;
  photographerUrl: string;
}

async function getImages(): Promise<Album[]> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;

  if (!accessKey) {
    console.error('Unsplash API key not configured');
    return [];
  }

  try {
    const response = await fetch(
      `https://api.unsplash.com/photos?per_page=30&order_by=popular`,
      {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
        cache: 'no-store', // Disable caching to demonstrate server-side fetch
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch from Unsplash');
    }

    const photos = await response.json();

    const images = photos.map((photo: any, index: number) => ({
      id: index + 1,
      title: photo.description || photo.alt_description || `Photo by ${photo.user.name}`,
      imageUrl: photo.urls.regular,
      photographer: photo.user.name,
      photographerUrl: photo.user.links.html,
    }));

    return images;
  } catch (error) {
    console.error('Error fetching images:', error);
    return [];
  }
}

export default async function Images() {
  const images = await getImages();

  return (
    <div className="min-h-screen bg-white">
      <div className="relative">
        <div className="absolute top-100 left-1/2 transform -translate-x-1/2 z-10 text-6xl font-bold text-white drop-shadow-lg tracking-wide">
          Image Gallery
        </div>
        <Image
          src="/hero-large.jpg"
          alt="Hero"
          width={1500}
          height={1500}
          style={{ margin: '0 auto' }}
        />
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((album) => (
            <div key={album.id} className="border rounded-lg p-4 shadow-lg hover:shadow-md transition-shadow border-gray-100">
              <Image
                src={album.imageUrl}
                alt={album.title}
                width={324}
                height={324}
                className="w-full mb-4 rounded aspect-square object-cover"
              />
              <h2 className="text-sm font-semibold line-clamp-2">{album.title}</h2>
              <p className="text-xs text-gray-500 mt-2">
                by <a href={album.photographerUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {album.photographer}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
      <Link href="/">Return to home</Link>
    </div>
  );
}
