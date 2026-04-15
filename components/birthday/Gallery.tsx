'use client';

import Image from 'next/image';

// ==========================================
// GALLERY COMPONENT
// Collage-style photo gallery with scrapbook feel
// ==========================================

interface GalleryImage {
  // Replace image URL here
  src: string;
  alt: string;
}

interface GalleryProps {
  // Replace gallery images here
  images?: GalleryImage[];
}

export default function Gallery({ images }: GalleryProps) {
  // Default placeholder images - Replace these with your own images
  const defaultImages: GalleryImage[] = [
    { src: '', alt: 'Memory 1' }, // Replace image 1 here
    { src: '', alt: 'Memory 2' }, // Replace image 2 here
    { src: '', alt: 'Memory 3' }, // Replace image 3 here
    { src: '', alt: 'Memory 4' }, // Replace image 4 here
  ];

  const galleryImages = images || defaultImages;

  // Replace sticker images/emojis here
  const stickers = [
    <Image 
                    key="sticker-1"
                    src="/images/sunflower.png" 
                    alt="star"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ top: '-18px', left: '12%' }}
                  />,
                  <Image 
                    key="sticker-2"
                    src="/images/white.png" 
                    alt="sparkles"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ top: '3%', right: '8%' }}
                  />,
                  <Image 
                    key="sticker-3"
                    src="/images/rose.png" 
                    alt="dizzy"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ bottom: '-12px', left: '22%' }}
                  />,
                  <Image 
                    key="sticker-4"
                    src="/images/rose.png" 
                    alt="glowing star"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ bottom: '8%', right: '3%' }}
                  />,
                  <Image 
                    key="sticker-5"
                    src="/images/white.png" 
                    alt="heart"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ top: '35%', left: '-12px' }}
                  />,
                  <Image 
                    key="sticker-6"
                    src="/images/rose.png" 
                    alt="ribbon"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ top: '-15px', right: '30%' }}
                  />,
                  <Image 
                    key="sticker-7"
                    src="/images/rose.png" 
                    alt="heart outline"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ bottom: '-25%', left: '-8px' }}
                  />,
                  <Image 
                    key="sticker-8"
                    src="/images/white.png" 
                    alt="heart outline"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ bottom: '18%', left: '-8px' }}
                  />,
                  <Image 
                    key="sticker-9"
                    src="/images/sunflower.png" 
                    alt="heart outline"
                    width={40}
                    height={40}
                    className="letter-sticker"
                    style={{ bottom: '23%', left: '-8px' }}
                  />,
  ]

  return (
    <div className="gallery-collage">
      <h2 className="gallery-title">Celebrate with me</h2>
      
      {/* Gallery Images - Replace images here */}
      {galleryImages.map((image, index) => (
        <div key={index} className={`gallery-image image-${index + 1}`}>
          {image.src ? (
            <img src={image.src} alt={image.alt} />
          ) : (
            // Placeholder - Replace with actual images
            <div style={{
              width: '100%',
              height: '100%',
              background: `linear-gradient(135deg, #ffe4e1 0%, #ffc1c1 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '40px',
              borderRadius: '5px',
            }}>
              
            </div>
          )}
        </div>
      ))}
      
      {/* Replace sticker images here */}
      {stickers.map((sticker, index) => {
        // Scatter stickers around the gallery with varied positions
        const positions = [
          { top: '5%', left: '3%' },
          { top: '15%', right: '5%' },
          { top: '45%', left: '2%' },
          { top: '55%', right: '3%' },
          { bottom: '25%', left: '5%' },
          { bottom: '15%', right: '4%' },
          { top: '30%', right: '8%' },
          { bottom: '40%', left: '8%' },
        ];
        const pos = positions[index % positions.length];
        return (
          <span
            key={index}
            className="gallery-sticker"
            style={{
              ...pos,
              animationDelay: `${index * 0.4}s`,
            }}
          >
            {sticker}
          </span>
        );
      })}
    </div>
  );
}
