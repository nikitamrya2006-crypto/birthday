'use client';

import Link from 'next/link';
import Image from 'next/image';
import '../../app/birthday.css';

// ==========================================
// VIDEO MESSAGE PAGE
// Left: Bouquet image, Right: Video in frame
// Cute stickers around, white paper card container
// NO confetti on this page
// ==========================================

export default function VideoPage() {
  return (
    <div className="video-page">
      {/* Back button - navigates to homepage */}
      <Link href="/home" className="back-button">
        ←
      </Link>
      
      <div className="video-container">
        {/* Sticker decorations - Replace sticker images here */}
        {/* Sticker decorations - Replace sticker images here */}
                <Image 
                  src="/images/sunflower.png" 
                  alt="star"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ top: '-18px', left: '12%' }}
                />
                <Image 
                  src="/images/white.png" 
                  alt="sparkles"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ top: '3%', right: '8%' }}
                />
                <Image 
                  src="/images/rose.png" 
                  alt="dizzy"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ bottom: '-12px', left: '22%' }}
                />
                <Image 
                  src="/images/rose.png" 
                  alt="glowing star"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ bottom: '8%', right: '3%' }}
                />
                <Image 
                  src="/images/white.png" 
                  alt="heart"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ top: '35%', left: '-12px' }}
                />
                <Image 
                  src="/images/rose.png" 
                  alt="ribbon"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ top: '-15px', right: '30%' }}
                />
                <Image 
                  src="/images/rose.png" 
                  alt="heart outline"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ bottom: '-25%', left: '-8px' }}
                />
                <Image 
                  src="/images/white.png" 
                  alt="heart outline"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ bottom: '18%', left: '-8px' }}
                />
                <Image 
                  src="/images/sunflower.png" 
                  alt="heart outline"
                  width={40}
                  height={40}
                  className="letter-sticker"
                  style={{ bottom: '23%', left: '-8px' }}
                />
        
        <div className="video-frame">
          {/* Edit video title here */}
          <h2 className="video-title">Chotu sa Video</h2>
          
          <div className="video-player">
            {/* Replace video URL here */}
            <video 
              controls 
              poster="" // Replace with video thumbnail image
            >
              {/* Replace video source URL here */}
              <source src="/images/Video.mp4" type="video/mp4" />
              {/* 
                HOW TO ADD YOUR VIDEO:
                1. Upload your video file to the public folder
                2. Replace the src with your video path, e.g., "/my-video.mp4"
                3. Add a poster image for the thumbnail
              */}
            </video>
            
            {/* Placeholder message when no video */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              color: '#8b6b65',
              padding: '20px',
            }}>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
