'use client';

import Link from 'next/link';
import Image from 'next/image';
import '../../app/birthday.css';

// ==========================================
// LETTER PAGE
// Left: Photo frame, Right: Letter text
// White paper card with cute stars/stickers
// Cozy typography for personal message
// NO confetti on this page
// ==========================================

export default function LetterPage() {
  // Replace letter text here - Edit this message for your loved one
  const letterText = `Meri Jaan,

Happpiesttttt 23rd Birthday aapko Prashu munnu, mai chahti hu aap hamesha aise khush raho and mumma papa daadi didi sabko khush rakho healthy rakho aur aise hi life mai succesful hote raho munnu, i love u so much meri jaan, aap mujhe bohot pyaare lagte ho , sabse sundar, sundar sundar aankhein, sundar si nosie aapki, sundar se baal aapke, sundar se lips aapke, pyaari si awaaz aapki, aap bas khush raha kro munnu bas itna hi chaiye nikku ko

Munna kitna jldi time nikal jaata hai na, jab hum mile the tab bas 12 mai the aap aur ab toh ekdum se big hogaya mera popcorn,
mere pyaaru abhi toh mai aapse kitni door hu , but jab mai aapke pass ajaungi na tab hum saath mai mast celebrate karenge aapka bday mai khoob saare decorations karungi, apne betu k liye khoob saare gifts laaungi, aaapki pasand ki cheeze banaungi, aapko apne haatho de khilaungi, aapko khuuub saara pyaar karungi, Mai aapse khoob saara pyaar karti hu meri jaan, mera bacha mera popcorn, mere cutu pookieie, mera handsomeiei, nikku loves u so so much betu  khuub saara haappy birthday mere pookoooo sundar sunar, bhagwaaan aapko life mai sabkuch de jo aapko chaiye ladooo jiii gol mol pyaaru,, kisssieiie you so so much `;

  // Replace signature here
  const signature = "Prashu ki nikku , muaahahhaha ❤️";

  return (
    <div className="letter-page">
      {/* Back button - navigates to homepage */}
      <Link href="/home" className="back-button">
        ←
      </Link>
      
      <div className="letter-container">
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
          src="/images/sunflower.png" 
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
          style={{ bottom: '25%', left: '-8px' }}
        />
        
        
        {/* Replace couple image here */}
        <div className="letter-image">
          {/* 
            HOW TO ADD YOUR IMAGE:
            1. Upload your image to the public folder
            2. Uncomment the img tag below
            3. Replace src with your image path
          */}
          <img src="/images/image-flowers.png" alt="Us" /> 
          
          
          
        </div>
        
        <div className="letter-content">
          {/* Edit letter title here */}
          <h2 className="letter-title">Chotu sa Letter</h2>
          
          {/* Edit letter text here */}
          <p className="letter-text">{letterText}</p>
          
          {/* Edit signature here */}
          <p className="letter-signature">{signature}</p>
        </div>
      </div>
    </div>
  );
}
