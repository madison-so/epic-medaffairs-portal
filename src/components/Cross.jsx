import React, { useId } from 'react';

export default function Cross({ size = 38, white = false }) {
  const id = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3dbded" /><stop offset="1" stopColor="#4f86f7" />
        </linearGradient>
      </defs>
      <path d="M14 2h12v12h12v12H26v12H14V26H2V14h12z" fill={white ? '#fff' : `url(#${id})`} />
    </svg>
  );
}
