import type { Locale } from '@/lib/translations'
import { translate as t } from '@/lib/translations'

export function SystemMap({ locale = 'en' }: { locale?: Locale }) {
  return <div className="relative mx-auto aspect-[4/3] max-w-[560px] overflow-hidden rounded-xl border bg-[#0c1a30] p-5 shadow-2xl shadow-blue-950/20" aria-label={t('Example scalable system architecture', locale)}>
    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#8fb3e8 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
    <svg viewBox="0 0 560 420" className="relative h-full w-full" role="img" aria-label="Client to edge, services, cache, database, and queue architecture">
      <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#6d8fbc"/></marker></defs>
      {[[115,84,215,84],[285,84,390,84],[450,112,450,174],[390,220,305,220],[230,220,145,220],[115,250,115,310],[280,250,280,310],[445,250,445,310]].map((line,i)=><line key={i} x1={line[0]} y1={line[1]} x2={line[2]} y2={line[3]} stroke="#6d8fbc" strokeWidth="2" markerEnd="url(#arrow)" />)}
      <Node x={35} y={55} label={t('Clients', locale)} sub="Web · Mobile" />
      <Node x={215} y={55} label={t('Edge', locale)} sub="CDN · WAF" blue />
      <Node x={390} y={55} label={t('Gateway', locale)} sub="Route · Limit" />
      <Node x={390} y={175} label={t('Services', locale)} sub="Stateless APIs" blue />
      <Node x={220} y={175} label={t('Cache', locale)} sub="Redis" />
      <Node x={55} y={175} label={t('Event bus', locale)} sub="Kafka" />
      <Node x={55} y={310} label={t('Workers', locale)} sub="Async jobs" />
      <Node x={220} y={310} label={t('Database', locale)} sub="Primary · Replica" blue />
      <Node x={385} y={310} label={t('Objects', locale)} sub="Blob storage" />
    </svg>
  </div>
}

function Node({ x, y, label, sub, blue = false }: { x: number; y: number; label: string; sub: string; blue?: boolean }) {
  return <g transform={`translate(${x} ${y})`}><rect width="110" height="58" rx="6" fill={blue ? '#155eef' : '#152944'} stroke={blue ? '#7ba7ff' : '#355278'} /><text x="55" y="24" fill="white" textAnchor="middle" fontSize={label.length > 10 ? 9 : 13} fontWeight="700">{label}</text><text x="55" y="42" fill={blue ? '#dbe8ff' : '#9cb2d0'} textAnchor="middle" fontSize="10">{sub}</text></g>
}
