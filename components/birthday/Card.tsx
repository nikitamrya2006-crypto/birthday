'use client';

import Link from 'next/link';

// ==========================================
// REUSABLE GIFT CARD COMPONENT
// Used on homepage for navigation cards
// ==========================================

interface CardProps {
  href: string;
  // Replace icon here (emoji or image)
  icon: string;
  title: string;
}

export default function Card({ href, icon, title }: CardProps) {
  return (
    <Link href={href} className="gift-card">
      <div className="gift-icon">
        {/* Replace gift icon image here */}
        <span>{icon}</span>
      </div>
      <span className="gift-card-title">{title}</span>
    </Link>
  );
}
