import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const accessKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!accessKey) {
      return NextResponse.json(
        { error: 'Unsplash API key not configured' },
        { status: 500 }
      );
    }

    // Add artificial delay to make performance worse
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Fetch random photos from Unsplash (simulating album covers)
    const response = await fetch(
      `https://api.unsplash.com/photos?per_page=30&order_by=popular`,
      {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch from Unsplash');
    }

    const photos = await response.json();

    // Transform Unsplash data into album format
    const images = photos.map((photo: any, index: number) => ({
      id: index + 1,
      title: photo.description || photo.alt_description || `Photo by ${photo.user.name}`,
      imageUrl: photo.urls.regular, // Use regular size for poor performance
      photographer: photo.user.name,
      photographerUrl: photo.user.links.html,
    }));

    return NextResponse.json(images);
  } catch (error) {
    console.error('Error fetching images:', error);
    return NextResponse.json(
      { error: 'Failed to fetch images' },
      { status: 500 }
    );
  }
}
