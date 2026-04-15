'use client';

import Link from 'next/link';
import Image from 'next/image';
import '../../app/birthday.css';

// ==========================================
// HOMEPAGE - PRESENT FOR YOU
// Three clickable images: Video Message, Photos, Letter
// NO confetti on this page
// ==========================================

export default function HomePage() {
  return (
    <div className="homepage">
      <Image 
        src="/images/sunflower.png" 
        alt="sparkles decoration"
        width={100}
        height={100}
        className="letter-sticker"
        style={{ top: '3%', right: '8%' }}
      />
      <Image 
        src="/images/rose.png" 
        alt="dizzy decoration"
        width={100}
        height={100}
        className="letter-sticker"
        style={{ bottom: '8%', right: '6%' }}
      />
      <Image 
        src="/images/sunflower.png" 
        alt="glowing star decoration"
        width={100}
        height={100}
        className="letter-sticker"
        style={{ bottom: '10%', left: '20%' }}
      />
      {/* Edit title text here */}
      <h2 className="homepage-title">Aapke liye tofhe, Sir ji , Muahhh</h2>
      
      <div className="cards-container">
        {/* Image 1: Video Message / Bouquet */}
        <Link href="/video" className="image-link">
          <Image 
            src="/images/camera.png" 
            alt="Bouquet" 
            width={300}
            height={300}
            className="card-image"
          />
          <h3 className="card-title">Ye Kholo</h3>
        </Link>
        
        {/* Image 2: Photos Gallery */}
        <Link href="/gallery" className="image-link">
          <Image 
            src="/images/bouquet.png" 
            alt="Photos" 
            width={300}
            height={300}
            className="card-image"
            
          />
          <h3 className="card-title">Ya ye Kholo</h3>
        </Link>
        
        {/* Image 3: Letter */}
        <Link href="/letter" className="image-link">
          <Image 
            src="/images/enveloper.png" 
            alt="Letter" 
            width={300}
            height={300}
            className="card-image"
          />
          <h3 className="card-title">Ya ye Kholo</h3>
        </Link>
      </div>
    </div>
  );
}
