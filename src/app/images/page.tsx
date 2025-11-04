'use client';

import { useState, useEffect } from 'react';

interface Album {
  userId: number;
  id: number;
  title: string;
}

export default function Albums() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlbums = async () => {
      // Simulate slow network with 3 second delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      const response = await fetch('https://jsonplaceholder.typicode.com/albums');
      const data = await response.json();
      setAlbums(data);
      setLoading(false);
    };

    fetchAlbums();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-xl">Loading albums...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero image without dimensions - causes CLS */}
      <img
        src="/hero-large.jpg"
        alt="Hero"
        className="w-full"
      />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-center">Album Gallery</h1>

        {/* Gallery grid with unoptimized images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {albums.map((album) => (
            <div key={album.id} className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
              {/* Unoptimized img tag - no lazy loading */}
              <img
                src="/album-cover.jpg"
                alt={album.title}
                className="w-full mb-4 rounded"
              />
              <h2 className="text-sm font-semibold line-clamp-2">{album.title}</h2>
              <p className="text-xs text-gray-500 mt-2">Album #{album.id}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
