'use client';

import Link from 'next/link';
import MusicPlayer from '@/components/birthday/MusicPlayer';
import Gallery from '@/components/birthday/Gallery';
import '../../app/birthday.css';

// ==========================================
// GALLERY PAGE
// Music player at top, collage-style gallery below
// Scrapbook feel with overlapping images and stickers
// NO confetti on this page
// ==========================================

export default function GalleryPage() {
  // Replace gallery images here
  const galleryImages = [
    { src: '/images/picture1.png', alt: 'Memory 1' }, // Replace image 1 URL
    { src: '/images/picture2.jpg', alt: 'Memory 2' }, // Replace image 2 URL
    { src: '/images/picture3.jpg', alt: 'Memory 3' }, // Replace image 3 URL
    { src: '/images/picture4.png', alt: 'Memory 4' }, // Replace image 4 URL
  ];

  return (
    <div className="gallery-page">
      {/* Back button - navigates to homepage */}
      <Link href="/home" className="back-button">
        ←
      </Link>
      
          
      <MusicPlayer
        audioSrc="/images/song.mp3"
        albumImage="/images/cover.png"
        songTitle="Song Appke liye"
        artistName="Muahhh bbbyyy"
        autoPlay={true}
        loop={true}
        playsInline={true}
      />
        
        {/* Photo Gallery - Collage Style */}
        <Gallery images={galleryImages} />
      </div>
  );
}
