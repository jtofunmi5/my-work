import React from 'react'

const Men = () => {
  return (
    <div>
      <svg width="550" height="370" viewBox="0 0 550 370" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#E9FFF2"/>
      <stop offset="1" stop-color="#D7F7E6"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0f3b25" flood-opacity="0.25"/>
    </filter>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>

  
  <rect width="550" height="370" fill="url(#bg)"/>


  <g font-family="Inter, Arial, Helvetica, sans-serif" fill="#0B6B3A">
    <text x="28" y="66" font-size="42" font-weight="800">RESPONSIVE</text>
    <text x="28" y="106" font-size="42" font-weight="800">WEBSITE</text>

    <text x="28" y="156" font-size="26" font-weight="800">HTML, CSS,</text>
    <text x="28" y="186" font-size="26" font-weight="800">JAVASCRIPT, REACT</text>

    <text x="28" y="230" font-size="26" font-weight="800">FAST &amp; SEO</text>
    <text x="28" y="260" font-size="26" font-weight="800">FRIENDLY</text>
  </g>

 
  <rect x="24" y="284" rx="14" ry="14" width="285" height="60" fill="#1DBF73" filter="url(#shadow)"/>
  <text x="42" y="323" font-family="Inter, Arial, Helvetica, sans-serif" font-size="24" font-weight="900" fill="#FFFFFF" letter-spacing="0.5">
    PROFESSIONAL FRONT END
  </text>

  <g transform="translate(310,130) skewX(-5)" filter="url(#shadow)">
   
    <rect x="-6" y="126" width="210" height="12" rx="6" fill="#6b6f76"/>
    
    <rect x="0" y="0" width="210" height="130" rx="10" fill="#1c1f24"/>
    <rect x="8" y="10" width="194" height="110" rx="6" fill="#0f1419"/>
    
    <rect x="8" y="10" width="194" height="110" rx="6" fill="#0f1419" opacity="0.3" filter="url(#glow)"/>
   
    <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12">
      <text x="16" y="34" fill="#29ddaa">&lt;header&gt;</text>
      <text x="16" y="50" fill="#e5e7eb">Front‑End Dev</text>
      <text x="16" y="70" fill="#5fc4ff">.container</text>
      <text x="90" y="70" fill="#e5e7eb"></text>
      <text x="26" y="86" fill="#e5e7eb">width</text>
      <text x="66" y="86" fill="#bfbfbf">:100%;</text>
      <text x="26" y="102" fill="#e5e7eb">display</text>
      <text x="74" y="102" fill="#bfbfbf">:grid; gap</text>
      <text x="130" y="102" fill="#bfbfbf">:1rem;</text>
      <text x="16" y="118" fill="#e5e7eb"></text>
    </g>
  </g>
</svg>
    </div>
  )
};

export default Men;