'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Confetti from '@/components/birthday/Confetti';
import '../app/birthday.css';

// ==========================================
// SCREEN 1: HAPPY BIRTHDAY CELEBRATION
// First screen with big animated text and heavy confetti
// ==========================================
function HappyBirthdayScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="birthday-screen">
      {/* High density confetti - ONLY on this screen */}
      <Confetti />
      
      {/* Floating hearts and sparkles decoration */}
      <div className="floating-hearts">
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
      </div>
      
      <div className="birthday-content">
        {/* Edit birthday text here */}
        <h2 className="birthday-title">
          Happpppiestt Birthdayy mere cutu Munnu betu ko
          <span className="birthday-heart">&#10084;</span>
        </h2>
        
        {/* Decorative elements */}
        <div className="birthday-decoration">
          <span>🎂</span>
          <span>🎉</span>
          <span>🎈</span>
        </div>
        
        {/* Continue button - moves to next screen */}
        <button className="continue-button" onClick={onContinue}>
          Continue
        </button>
      </div>
    </div>
  );
}

// ==========================================
// SCREEN 2: PLS ACCEPT THE GIFT
// Second screen with gift box and YES/NO buttons
// Minimal or no confetti
// ==========================================
function GiftScreen() {
  const router = useRouter();

  const handleYes = () => {
    // Navigate to homepage when YES is clicked
    router.push('/home');
  };

  const handleNo = () => {
    // Optional: Add fun interaction for NO button
    alert('Are you sure? Please accept the gift! 💕');
  };

  return (
    <div className="intro-screen">
      {/* Minimal floating decorations - NO heavy confetti */}
      <div className="floating-hearts">
        <span className="floating-heart" style={{ top: '10%', left: '8%', animationDelay: '0s' }}>💕</span>
        <span className="floating-heart" style={{ top: '20%', right: '10%', animationDelay: '1s' }}>✨</span>
        <span className="floating-heart" style={{ bottom: '25%', left: '6%', animationDelay: '2s' }}>🌸</span>
        <span className="floating-heart" style={{ bottom: '20%', right: '8%', animationDelay: '0.5s' }}>♡</span>
      </div>
      
      <div className="intro-content">
        <h1 className="intro-title">Maine aapke liye kuch banaya hai dekhenge aap, Sir ji ?</h1>
        {/* Replace intro gif/sticker here */}
        <div className="gift-box-container">
          <div className="gift-box-image">
            {/* Replace gift box image/gif here */}
            <img src="/images/image1.png" alt="Gift Box" className="gift-box-gif" />
          </div>
        </div>
              
        <div className="button-container">
          {/* YES button - navigates to homepage */}
          <button className="intro-button yes" onClick={handleYes}>
            YES
          </button>
          
          {/* NO button - optional fun interaction */}
          <button className="intro-button no" onClick={handleNo}>
            NO
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// MAIN PAGE COMPONENT
// Manages state-based navigation between screens
// ==========================================
export default function IntroPage() {
  // State to track which screen to show
  // 1 = Happy Birthday screen, 2 = Gift acceptance screen
  const [currentScreen, setCurrentScreen] = useState(1);

  const handleContinue = () => {
    // Move from Screen 1 to Screen 2
    setCurrentScreen(2);
  };

  return (
    <>
      {currentScreen === 1 && <HappyBirthdayScreen onContinue={handleContinue} />}
      {currentScreen === 2 && <GiftScreen />}
    </>
  );
}
