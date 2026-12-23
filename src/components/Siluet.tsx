import type { FC } from 'react';
import { Img, staticFile } from 'remotion';
import type { Foto, Rasa } from '../data';

// Isi dengan nama file di public/, misal { berdua: 'foto-01.jpg' }. Varian kosong tetap memakai siluet.
export const FOTO_ASLI: Partial<Record<Foto, string>> = {
  berdua: 'images/berdua.jpg',
  rombongan: 'images/rombongan.jpg',
  jendela: 'images/jendela.jpg',
  lambaian: 'images/lambaian.jpg',
  apiUnggun: 'images/api-unggun.jpg',
  jalan: 'images/jalan.jpg',
  hujan: 'images/hujan.jpg'
};

const LANGIT: Record<Rasa, [string, string, string]> = {
  tanya: ['#4A5260', '#8E8580', '#D9CBB5'],
  hangat: ['#5A2E35', '#B5523B', '#F2B766'],
  pedih: ['#1E2A3A', '#3F5468', '#7C93A8'],
  ikhlas: ['#6E7F99', '#E89B4C', '#F4EBDD']
};
const G = '#1B1512';

type Pose = 'diam' | 'lambai' | 'jalan' | 'rangkul';
const Orang: FC<{ x: number; y: number; s?: number; pose?: Pose }> = ({
  x,
  y,
  s = 1,
  pose = 'diam'
}) => {
  const kaki =
    pose === 'jalan'
      ? 'M-4 -62 L-24 0 M4 -62 L22 -4'
      : 'M-7 -62 L-11 0 M7 -62 L11 0';
  const lengan =
    pose === 'lambai'
      ? 'M-10 -108 L-24 -66 M10 -108 L34 -124 L40 -162'
      : pose === 'rangkul'
        ? 'M-10 -108 L-24 -66 M10 -108 L40 -100 L62 -112'
        : 'M-10 -108 L-23 -64 M10 -108 L23 -64';
  return (
    <g
      transform={`translate(${x} ${y}) scale(${s})`}
      stroke={G}
      fill='none'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <circle
        cx={0}
        cy={-142}
        r={18}
        fill={G}
        stroke='none'
      />
      <path
        d={kaki}
        strokeWidth={15}
      />
      <path
        d='M0 -112 L0 -66'
        strokeWidth={32}
      />
      <path
        d={lengan}
        strokeWidth={11}
      />
    </g>
  );
};

const Isi: FC<{ foto: Foto }> = ({ foto }) => {
  switch (foto) {
    case 'berdua':
      return (
        <>
          <path
            d='M0 420 Q200 340 400 410 V500 H0Z'
            fill={G}
          />
          <Orang
            x={165}
            y={392}
            pose='rangkul'
          />
          <Orang
            x={232}
            y={390}
            s={0.94}
          />
        </>
      );
    case 'rombongan':
      return (
        <>
          <rect
            y={405}
            width={400}
            height={95}
            fill={G}
          />
          <Orang
            x={104}
            y={412}
            s={0.9}
            pose='lambai'
          />
          <Orang
            x={152}
            y={416}
            pose='rangkul'
          />
          <Orang
            x={202}
            y={414}
            s={1.06}
            pose='rangkul'
          />
          <Orang
            x={251}
            y={416}
            s={0.92}
          />
          <Orang
            x={297}
            y={412}
            s={0.98}
            pose='lambai'
          />
        </>
      );
    case 'jendela':
      return (
        <>
          <path
            d='M0 0H400V500H0Z M82 60V390H318V60Z'
            fill={G}
            fillRule='evenodd'
          />
          <path
            d='M200 60V390 M82 215H318'
            stroke={G}
            strokeWidth={10}
          />
          <Orang
            x={130}
            y={470}
            s={1.7}
          />
        </>
      );
    case 'lambaian':
      return (
        <>
          <rect
            y={400}
            width={400}
            height={100}
            fill={G}
          />
          <path
            d='M0 455H400 M0 482H400'
            stroke='#F4EBDD'
            strokeOpacity={0.25}
            strokeWidth={4}
          />
          <Orang
            x={125}
            y={402}
            s={1.15}
            pose='lambai'
          />
          <Orang
            x={282}
            y={402}
            s={0.7}
            pose='jalan'
          />
        </>
      );
    case 'apiUnggun':
      return (
        <>
          <rect
            width={400}
            height={500}
            fill={G}
            opacity={0.45}
          />
          <circle
            cx={200}
            cy={390}
            r={105}
            fill='#E89B4C'
            opacity={0.35}
          />
          <path
            d='M200 305 C245 355 232 405 200 410 C166 405 160 362 184 340 C186 364 196 368 200 305Z'
            fill='#FFC46B'
          />
          <path
            d='M165 418L235 402 M165 402L235 418'
            stroke={G}
            strokeWidth={12}
            strokeLinecap='round'
          />
          <rect
            y={420}
            width={400}
            height={80}
            fill={G}
          />
          <Orang
            x={100}
            y={430}
          />
          <Orang
            x={145}
            y={436}
            s={0.85}
          />
          <Orang
            x={257}
            y={436}
            s={0.9}
          />
          <Orang
            x={302}
            y={430}
            s={1.02}
          />
        </>
      );
    case 'jalan':
      return (
        <>
          <circle
            cx={200}
            cy={300}
            r={70}
            fill='#F4EBDD'
            opacity={0.85}
          />
          <path
            d='M0 340 Q100 300 200 335 T400 325 V500 H0Z'
            fill={G}
          />
          <path
            d='M192 338 L120 500 H280 L208 338Z'
            fill='#F4EBDD'
            opacity={0.28}
          />
          <Orang
            x={200}
            y={440}
            s={1.1}
            pose='jalan'
          />
        </>
      );
    case 'hujan':
      return (
        <>
          {Array.from({ length: 34 }, (_, i) => (
            <path
              key={i}
              d={`M${(i * 97) % 420} ${(i * 61) % 360}l-10 34`}
              stroke='#F4EBDD'
              strokeOpacity={0.3}
              strokeWidth={2}
            />
          ))}
          <rect
            y={420}
            width={400}
            height={80}
            fill={G}
          />
          <Orang
            x={200}
            y={425}
            s={1.15}
          />
          <path
            d='M128 250 Q200 165 272 250 Q248 236 224 250 Q200 236 176 250 Q152 236 128 250Z'
            fill={G}
          />
          <path
            d='M222 245 L228 350'
            stroke={G}
            strokeWidth={5}
          />
        </>
      );
  }
};

export const Siluet: FC<{ foto: Foto; rasa: Rasa; id: string }> = ({
  foto,
  rasa,
  id
}) => {
  const fotoFile = FOTO_ASLI[foto];
  if (fotoFile) {
    return (
      <Img
        src={staticFile(fotoFile)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }}
      />
    );
  }
  return (
    <svg
      viewBox='0 0 400 500'
      preserveAspectRatio='xMidYMid slice'
      width='100%'
      height='100%'
    >
      <defs>
        <linearGradient
          id={`langit-${id}`}
          x1='0'
          y1='0'
          x2='0'
          y2='1'
        >
          {LANGIT[rasa].map((c, i) => (
            <stop
              key={i}
              offset={i / 2}
              stopColor={c}
            />
          ))}
        </linearGradient>
      </defs>
      <rect
        width={400}
        height={500}
        fill={`url(#langit-${id})`}
      />
      <Isi foto={foto} />
    </svg>
  );
};
