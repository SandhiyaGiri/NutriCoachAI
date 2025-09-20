import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        fill="currentColor"
        d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm-48 104a48 48 0 0 1 91.45-21.32l-64.13 64.13A48 48 0 0 1 80 128Zm53.4-29.31L197.53 34.57a94.41 94.41 0 0 1 23.9 31.06L143.1 143.95a48.53 48.53 0 0 1-9.7-15.26Zm-15.26 65.26 78.32 78.32a94.41 94.41 0 0 1-31.06 23.9L82.14 188.88a48.53 48.53 0 0 1 15.26 9.7Z"
      />
    </svg>
  );
}
