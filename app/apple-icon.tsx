import { ImageResponse } from 'next/og';

// 180×180 touch icon generated at build time from the brand mark (same paths as app/icon.svg).
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#FBFBFA' }}>
        <svg width="132" height="134" viewBox="138 38 446 450">
          <path fill="#292D30" d="M138 175c0-76 61-137 137-137h218c55 0 91 37 91 92v42L267 488c-22 22-57 22-79 0-31-31-50-57-50-99z" />
          <path fill="#8297A0" d="m322 468 224-224v160c0 40-27 64-67 64z" />
        </svg>
      </div>
    ),
    size,
  );
}
