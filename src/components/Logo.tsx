import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

/** Logotipo: marca de "certo" + nome. `claro` é a versão para fundos escuros. */
export function Logo({ claro = false, para = '/' }: { claro?: boolean; para?: string }) {
  return (
    <Link to={para} className="flex items-center gap-2.5 shrink-0" aria-label="Concurseiro – página inicial">
      <span className={cn('w-9 h-9 rounded-[10px] flex items-center justify-center', claro ? 'bg-destaque' : 'bg-ink')}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" stroke={claro ? '#0E1A2B' : '#FFD43B'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={cn('font-display font-bold text-[21px] tracking-tight', claro ? 'text-white' : 'text-ink')}>
        Concurseiro
      </span>
    </Link>
  );
}
