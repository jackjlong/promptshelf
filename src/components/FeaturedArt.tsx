import type { Featured } from './resource';

const mono = { fontFamily: 'ui-monospace,SFMono-Regular,Menlo,monospace', fontSize: 11.5 };
const sans = { fontFamily: '-apple-system,system-ui,sans-serif', fontSize: 12.5, fontWeight: 500 };

const Node = ({ x, y, w, label, dark = false }: { x: number; y: number; w: number; label: string; dark?: boolean }) => (
  <>
    <rect x={x} y={y} width={w} height="40" rx="13" fill={dark ? '#5b45a8' : '#fff'} />
    <text x={x + w / 2} y={y + 24.5} textAnchor="middle" fill={dark ? '#fff' : '#40366b'} {...sans}>{label}</text>
  </>
);

const Review = () => (
  <svg viewBox="0 0 320 182" preserveAspectRatio="xMinYMin meet" aria-hidden="true">
    <rect x="24" y="26" width="900" height="240" rx="18" fill="#fff" />
    <g fill="#8fb0dc"><circle cx="43" cy="44" r="3.5" /><circle cx="55" cy="44" r="3.5" /><circle cx="67" cy="44" r="3.5" /></g>
    <path d="M24 61h900" stroke="#e2ecf9" />
    <path d="M24 91h900v25H24z" fill="#fbe7ee" />
    <path d="M24 116h900v25H24z" fill="#dcebff" />
    <g {...mono} fill="#51617c">
      <text x="40" y="82">12</text><text x="72" y="82">const user = await find(id)</text>
      <g fill="#a83e64"><text x="40" y="107">13</text><text x="58" y="107">−</text><text x="72" y="107">return user.name</text></g>
      <g fill="#2458a8"><text x="40" y="132">13</text><text x="58" y="132">+</text><text x="72" y="132">{"return user?.name ?? 'Guest'"}</text></g>
    </g>
    <rect x="118" y="149" width="184" height="50" rx="15" fill="#2f66bd" />
    <text x="134" y="172" fill="#fff" {...sans}>Handles deleted users</text>
  </svg>
);

const Trace = () => (
  <svg viewBox="0 0 320 182" preserveAspectRatio="xMinYMin meet" aria-hidden="true">
    <path fill="none" stroke="#9c88dc" strokeWidth="1.8" d="M100 92h34M210 92c24 0 14-44 40-44h30M210 92c24 0 14 48 40 48h30M370 48h50c26 0 16 44 40 44M370 140h50c26 0 16-48 40-48" />
    <g fill="#7a62c9"><circle cx="117" cy="92" r="4" /><circle cx="232" cy="66" r="4" /><circle cx="232" cy="117" r="4" /></g>
    <Node x={24} y={72} w={76} label="Click" />
    <Node x={134} y={72} w={76} label="API" dark />
    <Node x={258} y={28} w={112} label="Database" />
    <Node x={258} y={120} w={112} label="Queue" />
    <Node x={450} y={72} w={96} label="Response" />
  </svg>
);

export const FeaturedArt = ({ name }: { name: Featured }) => (name === 'review' ? <Review /> : <Trace />);
