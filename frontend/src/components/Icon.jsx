import React from 'react';

const paths = {
  heart: <path d="M20.6 5.3a5.6 5.6 0 0 0-7.9 0l-.7.8-.7-.8a5.6 5.6 0 0 0-8 7.9L12 21l8.6-7.8a5.6 5.6 0 0 0 0-7.9Z" />,
  cart: <><path d="M1.5 3h3l3 13h12l2.3-9H6" /><circle cx="9" cy="20" r="1.15" fill="currentColor" /><circle cx="18" cy="20" r="1.15" fill="currentColor" /></>,
  down: <path d="m5 9 7 7 7-7" />,
  left: <path d="m15 6-6 6 6 6" />,
  grid: <path d="M2.5 2.5h7.2v7.2H2.5zM14.3 2.5h7.2v7.2h-7.2zM2.5 14.3h7.2v7.2H2.5zM14.3 14.3h7.2v7.2h-7.2z" />,
  pin: <><path d="M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  tag: <><path d="M3 3h9l9 9-9 9-9-9Z" /><circle cx="8" cy="8" r="1" /></>,
  twinkle: <path d="M9 4c1.2 6.5 2.3 7.8 8.5 9C11.3 14.3 10.2 15.6 9 22c-1.2-6.4-2.3-7.7-8-9 5.7-1.2 6.8-2.5 8-9ZM18 1v7m-3.5-3.5h7M20 16v5m-2.5-2.5h5" />,
  arrow: <path d="M4 12h16m-7-7 7 7-7 7" />,
  back: <path d="M20 12H4m7 7-7-7 7-7" />,
  chevron: <path d="m9 6 6 6-6 6" />,
  more: <path d="M5 19 19 5M6 5h13v13" />,
  search: <><circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" /></>,
  user: <><circle cx="12" cy="7" r="4" /><path d="M4.5 21v-2a6 6 0 0 1 6-6h3a6 6 0 0 1 6 6v2" /></>,
  bag: <><path d="M4.5 7.5h15l1.1 12c.1 1-.7 2-1.8 2H5.2c-1.1 0-1.9-1-1.8-2l1.1-12Z" /><path d="M8.5 10V6a3.5 3.5 0 0 1 7 0v4" /></>,
  spark: <path fill="currentColor" strokeWidth="1" d="M9.7 3.7C10.9 10.5 12 11.6 18 13c-6 1.4-7.2 2.7-8.3 9.2C8.4 15.7 7.3 14.4 1.5 13c5.8-1.4 7-2.5 8.2-9.3ZM18 1c.7 3.5 1.1 4 4.5 4.8C19.1 6.5 18.7 7 18 10.5c-.8-3.5-1.2-4-4.5-4.7C16.8 5 17.2 4.5 18 1Zm1.6 15c.5 2 .7 2.3 2.7 2.8-2 .5-2.2.8-2.7 2.8-.5-2-.7-2.3-2.7-2.8 2-.5 2.2-.8 2.7-2.8Z" />,
  star: <path fill="currentColor" strokeWidth="1.3" d="m12 2 3 6.3 7 1-5 4.9 1.2 6.9-6.2-3.3-6.2 3.3L7 14.2 2 9.3l7-1Z" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  send: <path d="M12 20V4m-7 7 7-7 7 7" />,
  check: <path d="m4 12 5 5L20 6" />,
  logout: <path d="M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5" />,
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
