
'use client';

import { useState, useEffect } from 'react';

export function ReadingProgressBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      
      if (scrollHeight === clientHeight) {
        setWidth(0);
        return;
      }
      
      const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
      setWidth(scrollPercent);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Call handler once to set initial state
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1">
      <div
        className="h-full bg-primary transition-all duration-150 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
