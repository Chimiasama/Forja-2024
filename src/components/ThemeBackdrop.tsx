import { ThemePalette, THEME_PALETTE_MAP } from '../data/themes';
import { getThemeSkin } from '../utils/themeSkins';

interface ThemeBackdropProps {
  palette: ThemePalette;
  /** Quando true, exibe os adesivos nos cantos da tela (ex.: Início, Wizard, Compêndio). */
  showCorners?: boolean;
}

/**
 * Camada decorativa integrada ao fundo e cantos do aplicativo.
 * - Usa skin ilustrada (WebP leve) quando o tema possui pacote de arte.
 * - Caso contrário, usa vetores SVG leves.
 * - pointer-events-none e atrás do conteúdo (z-0), preservando legibilidade.
 * - Não renderiza nada no tema 'limpo'.
 */
export function ThemeBackdrop({ palette, showCorners = false }: ThemeBackdropProps) {
  if (palette === 'limpo') return null;

  const skin = getThemeSkin(palette);
  if (skin) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden no-print"
      >
        <img
          src={skin.pageBg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55 dark:opacity-[0.16] dark:brightness-75 dark:contrast-125 dark:saturate-75 transition-opacity duration-200"
        />
        {/* Vinheta adaptada à cor do tema ativo (sem tom verde fixo) */}
        <div
          className="absolute inset-0 theme-backdrop-scrim"
        />
        {showCorners && skin.cornerTl && (
          <img
            src={skin.cornerTl}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute top-14 sm:top-16 -left-2 w-24 sm:w-32 lg:w-44 opacity-90 dark:opacity-55 drop-shadow-sm"
          />
        )}
        {showCorners && skin.cornerTr && (
          <img
            src={skin.cornerTr}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute top-14 sm:top-16 -right-2 w-24 sm:w-32 lg:w-44 opacity-90 dark:opacity-55 drop-shadow-sm"
          />
        )}
        {showCorners && skin.cornerBl && (
          <img
            src={skin.cornerBl}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute bottom-0 left-0 w-28 sm:w-40 lg:w-48 opacity-90 dark:opacity-55 drop-shadow-sm"
          />
        )}
        {showCorners && skin.cornerBr && (
          <img
            src={skin.cornerBr}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute bottom-0 right-0 w-28 sm:w-40 lg:w-48 opacity-90 dark:opacity-55 drop-shadow-sm"
          />
        )}
      </div>
    );
  }

  const meta = THEME_PALETTE_MAP[palette] ?? THEME_PALETTE_MAP.limpo;
  const stroke = 'var(--forja-accent)';
  const strokeSoft = 'var(--forja-accent-soft)';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden no-print"
    >
      {/* Brilho ambiental sutil nos cantos */}
      <div
        className="absolute inset-0 opacity-70 dark:opacity-55"
        style={{
          background: `radial-gradient(60rem 30rem at 0% 0%, ${meta.vars.glow}, transparent 60%), radial-gradient(50rem 28rem at 100% 100%, ${meta.vars.glow}, transparent 62%)`,
        }}
      />

      {/* Ilustrações vetoriais específicas por tema */}
      {palette === 'elfico' && (
        <>
          {/* Galhos e folhas no canto superior esquerdo */}
          <svg
            viewBox="0 0 320 260"
            className="absolute top-0 left-0 w-56 sm:w-72 opacity-[0.18] dark:opacity-[0.22]"
            fill="none"
          >
            <path d="M-10,20 C60,40 120,10 190,60 C230,90 270,85 310,120" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M40,32 C55,80 45,130 95,180 C125,210 155,215 185,250" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M110,36 C130,65 145,110 125,140" stroke={strokeSoft} strokeWidth="2" strokeLinecap="round" />
            {/* Folhas */}
            <path d="M72,22 C90,-4 122,4 114,28 C96,36 78,34 72,22Z" fill={stroke} opacity="0.65" />
            <path d="M148,38 C170,12 204,22 192,48 C172,54 156,50 148,38Z" fill={strokeSoft} opacity="0.7" />
            <path d="M220,82 C245,58 278,72 262,96 C242,102 226,95 220,82Z" fill={stroke} opacity="0.55" />
            <path d="M48,108 C18,100 10,132 36,144 C52,136 56,120 48,108Z" fill={strokeSoft} opacity="0.65" />
            <path d="M88,162 C62,158 56,192 84,200 C98,190 100,174 88,162Z" fill={stroke} opacity="0.6" />
            <path d="M128,124 C150,118 162,142 142,154 C128,148 122,134 128,124Z" fill={strokeSoft} opacity="0.6" />
          </svg>
          {/* Vinhas e folhas no canto inferior direito */}
          <svg
            viewBox="0 0 320 260"
            className="absolute bottom-0 right-0 w-56 sm:w-72 opacity-[0.18] dark:opacity-[0.22] rotate-180"
            fill="none"
          >
            <path d="M-10,20 C60,40 120,10 190,60 C230,90 270,85 310,120" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M40,32 C55,80 45,130 95,180 C125,210 155,215 185,250" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M72,22 C90,-4 122,4 114,28 C96,36 78,34 72,22Z" fill={stroke} opacity="0.65" />
            <path d="M148,38 C170,12 204,22 192,48 C172,54 156,50 148,38Z" fill={strokeSoft} opacity="0.7" />
            <path d="M220,82 C245,58 278,72 262,96 C242,102 226,95 220,82Z" fill={stroke} opacity="0.55" />
            <path d="M88,162 C62,158 56,192 84,200 C98,190 100,174 88,162Z" fill={stroke} opacity="0.6" />
          </svg>
        </>
      )}

      {palette === 'fogo' && (
        <>
          {/* Labaredas estilizadas na base */}
          <svg
            viewBox="0 0 800 180"
            className="absolute bottom-0 inset-x-0 w-full h-36 sm:h-44 opacity-[0.14] dark:opacity-[0.20]"
            preserveAspectRatio="none"
          >
            <path
              d="M0,180 L0,130 C40,90 70,150 110,85 C150,20 175,115 215,75 C255,35 280,125 335,60 C380,10 405,100 450,55 C495,10 535,120 585,70 C625,25 660,110 705,65 C740,30 770,105 800,80 L800,180 Z"
              fill={stroke}
            />
            <path
              d="M0,180 L0,150 C50,120 90,165 135,115 C180,65 210,145 265,105 C320,65 360,150 420,95 C475,45 520,140 575,100 C630,60 675,145 735,105 C765,85 785,120 800,115 L800,180 Z"
              fill={strokeSoft}
              opacity="0.7"
            />
          </svg>
          {/* Brasas flutuantes */}
          <svg viewBox="0 0 320 200" className="absolute top-0 right-0 w-56 opacity-[0.25]">
            <circle cx="260" cy="40" r="3" fill={strokeSoft} />
            <circle cx="210" cy="80" r="2" fill={stroke} />
            <circle cx="285" cy="115" r="2.5" fill={strokeSoft} />
            <circle cx="170" cy="45" r="1.8" fill={strokeSoft} />
            <circle cx="240" cy="150" r="2" fill={stroke} />
            <circle cx="145" cy="110" r="1.5" fill={strokeSoft} />
          </svg>
        </>
      )}

      {palette === 'gelo' && (
        <>
          <svg
            viewBox="0 0 240 240"
            className="absolute top-8 right-2 w-48 sm:w-64 opacity-[0.16] dark:opacity-[0.22]"
            fill="none"
          >
            <g transform="translate(120 120)" stroke={stroke} strokeWidth="2.5" strokeLinecap="round">
              {[0, 60, 120].map((deg) => (
                <g key={deg} transform={`rotate(${deg})`}>
                  <line x1="0" y1="-95" x2="0" y2="95" />
                  <polyline points="-18,-62 0,-44 18,-62" />
                  <polyline points="-18,62 0,44 18,62" />
                  <polyline points="-12,-80 0,-68 12,-80" />
                  <polyline points="-12,80 0,68 12,80" />
                </g>
              ))}
              <polygon points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12" stroke={strokeSoft} strokeWidth="2" />
            </g>
          </svg>
          <svg
            viewBox="0 0 200 200"
            className="absolute bottom-6 left-2 w-40 opacity-[0.14] dark:opacity-[0.20]"
            fill="none"
          >
            <g transform="translate(100 100)" stroke={strokeSoft} strokeWidth="2" strokeLinecap="round">
              {[0, 60, 120].map((deg) => (
                <g key={deg} transform={`rotate(${deg})`}>
                  <line x1="0" y1="-72" x2="0" y2="72" />
                  <polyline points="-14,-48 0,-34 14,-48" />
                  <polyline points="-14,48 0,34 14,48" />
                </g>
              ))}
            </g>
          </svg>
        </>
      )}

      {palette === 'arcano' && (
        <svg
          viewBox="0 0 360 360"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] max-w-[92vw] opacity-[0.10] dark:opacity-[0.16]"
          fill="none"
        >
          <circle cx="180" cy="180" r="160" stroke={stroke} strokeWidth="2" />
          <circle cx="180" cy="180" r="142" stroke={strokeSoft} strokeWidth="1.2" strokeDasharray="8 6" />
          <circle cx="180" cy="180" r="108" stroke={stroke} strokeWidth="1.5" />
          <polygon points="180,38 303,251 57,251" stroke={strokeSoft} strokeWidth="1.5" />
          <polygon points="180,322 303,109 57,109" stroke={stroke} strokeWidth="1.2" />
          <circle cx="180" cy="180" r="24" stroke={strokeSoft} strokeWidth="1.5" />
        </svg>
      )}

      {palette === 'fadas' && (
        <>
          <svg
            viewBox="0 0 300 260"
            className="absolute top-0 right-0 w-56 sm:w-72 opacity-[0.18] dark:opacity-[0.22]"
            fill="none"
          >
            {/* Borboleta estilizada */}
            <path d="M210,85 C180,45 135,55 150,95 C128,118 162,148 195,120 C205,112 208,98 210,85Z" fill={strokeSoft} opacity="0.6" />
            <path d="M210,85 C240,45 285,55 270,95 C292,118 258,148 225,120 C215,112 212,98 210,85Z" fill={stroke} opacity="0.55" />
            <line x1="210" y1="68" x2="210" y2="128" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
            {/* Brilhos / estrelas */}
            <path d="M90,50 L94,62 L106,66 L94,70 L90,82 L86,70 L74,66 L86,62 Z" fill={strokeSoft} />
            <path d="M120,165 L123,174 L132,177 L123,180 L120,189 L117,180 L108,177 L117,174 Z" fill={stroke} />
            <circle cx="255" cy="190" r="3" fill={strokeSoft} />
            <circle cx="160" cy="215" r="2.5" fill={stroke} />
          </svg>
          <svg
            viewBox="0 0 240 200"
            className="absolute bottom-0 left-0 w-48 opacity-[0.16] dark:opacity-[0.20]"
            fill="none"
          >
            <path d="M-10,190 C50,150 90,175 140,120 C175,85 195,95 225,65" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="80" cy="158" r="10" fill={strokeSoft} opacity="0.6" />
            <circle cx="140" cy="120" r="8" fill={stroke} opacity="0.5" />
            <circle cx="195" cy="82" r="12" fill={strokeSoft} opacity="0.55" />
          </svg>
        </>
      )}

      {palette === 'dragao' && (
        <svg
          viewBox="0 0 360 360"
          className="absolute bottom-0 right-0 w-64 sm:w-80 opacity-[0.13] dark:opacity-[0.18]"
          fill="none"
        >
          {/* Padrão de escamas de dragão */}
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => {
              const x = col * 64 + (row % 2 ? 32 : 0) + 10;
              const y = row * 56 + 110;
              return (
                <path
                  key={`${row}-${col}`}
                  d={`M${x},${y} Q${x + 32},${y + 42} ${x + 64},${y}`}
                  stroke={row % 2 === 0 ? stroke : strokeSoft}
                  strokeWidth="2.5"
                />
              );
            })
          )}
          {/* Marcas de garra diagonais */}
          <path d="M90,20 Q180,95 250,190" stroke={stroke} strokeWidth="5" strokeLinecap="round" opacity="0.5" />
          <path d="M120,10 Q210,85 280,180" stroke={strokeSoft} strokeWidth="4" strokeLinecap="round" opacity="0.5" />
          <path d="M150,25 Q240,100 310,195" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" opacity="0.4" />
        </svg>
      )}

      {palette === 'sombra' && (
        <>
          <svg
            viewBox="0 0 320 260"
            className="absolute top-6 right-4 w-56 sm:w-72 opacity-[0.16] dark:opacity-[0.22]"
            fill="none"
          >
            {/* Lua em eclipse */}
            <circle cx="220" cy="95" r="56" fill={stroke} opacity="0.35" />
            <circle cx="238" cy="84" r="52" fill={strokeSoft} opacity="0.18" />
            {/* Silhuetas de corvos */}
            <path d="M110,120 Q122,106 135,118 Q148,106 160,120 Q147,115 135,126 Q123,115 110,120Z" fill={stroke} />
            <path d="M62,155 Q72,145 82,153 Q92,145 102,155 Q92,151 82,159 Q72,151 62,155Z" fill={strokeSoft} />
            <path d="M148,178 Q156,170 165,177 Q173,170 182,178 Q173,174 165,182 Q156,174 148,178Z" fill={stroke} />
          </svg>
        </>
      )}

      {palette === 'aberracao' && (
        <svg
          viewBox="0 0 360 300"
          className="absolute bottom-0 right-0 w-64 sm:w-80 opacity-[0.15] dark:opacity-[0.20]"
          fill="none"
        >
          {/* Olho aberrante estilizado */}
          <path d="M110,150 Q210,70 310,150 Q210,230 110,150 Z" stroke={stroke} strokeWidth="3" />
          <circle cx="210" cy="150" r="34" stroke={strokeSoft} strokeWidth="2.5" />
          <ellipse cx="210" cy="150" rx="8" ry="28" fill={stroke} opacity="0.7" />
          {/* Tentáculos sinuosos */}
          <path d="M20,300 C40,220 90,260 120,190" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <path d="M80,300 C115,245 160,275 185,220" stroke={strokeSoft} strokeWidth="3" strokeLinecap="round" />
          <path d="M260,300 C250,240 310,245 335,190" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )}

      {palette === 'multidimensional' && (
        <svg
          viewBox="0 0 420 420"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] max-w-[95vw] opacity-[0.13] dark:opacity-[0.18]"
          fill="none"
        >
          <ellipse cx="210" cy="210" rx="185" ry="68" transform="rotate(-24 210 210)" stroke={stroke} strokeWidth="2" />
          <ellipse cx="210" cy="210" rx="185" ry="68" transform="rotate(36 210 210)" stroke={strokeSoft} strokeWidth="1.8" />
          <ellipse cx="210" cy="210" rx="120" ry="120" stroke={stroke} strokeWidth="1.2" strokeDasharray="6 8" />
          <circle cx="210" cy="210" r="38" stroke={strokeSoft} strokeWidth="2" />
          <circle cx="72" cy="128" r="5" fill={strokeSoft} />
          <circle cx="348" cy="292" r="4" fill={stroke} />
          <circle cx="315" cy="98" r="3.5" fill={strokeSoft} />
          <circle cx="96" cy="298" r="4" fill={stroke} />
        </svg>
      )}

      {palette === 'horror' && (
        <>
          <svg
            viewBox="0 0 280 260"
            className="absolute top-0 left-0 w-52 sm:w-64 opacity-[0.17] dark:opacity-[0.23]"
            fill="none"
          >
            {/* Teia de aranha no canto superior esquerdo */}
            {[0, 18, 36, 54, 72, 90].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1="0"
                  y1="0"
                  x2={Math.cos(rad) * 220}
                  y2={Math.sin(rad) * 220}
                  stroke={stroke}
                  strokeWidth="1.4"
                />
              );
            })}
            {[45, 90, 135, 180].map((r) => (
              <path
                key={r}
                d={`M${r},0 Q${r * 0.72},${r * 0.72} 0,${r}`}
                stroke={strokeSoft}
                strokeWidth="1.2"
              />
            ))}
          </svg>
          {/* Arco gótico sutil no canto inferior direito */}
          <svg
            viewBox="0 0 220 260"
            className="absolute bottom-0 right-0 w-44 opacity-[0.14] dark:opacity-[0.20]"
            fill="none"
          >
            <path d="M20,260 L20,120 Q20,40 110,10 Q200,40 200,120 L200,260" stroke={stroke} strokeWidth="3" />
            <path d="M40,260 L40,128 Q40,62 110,36 Q180,62 180,128 L180,260" stroke={strokeSoft} strokeWidth="1.5" />
          </svg>
        </>
      )}

      {palette === 'celestial' && (
        <svg
          viewBox="0 0 400 220"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[36rem] max-w-full opacity-[0.14] dark:opacity-[0.20]"
          fill="none"
        >
          {/* Raios solares / auréola */}
          <circle cx="200" cy="0" r="88" stroke={stroke} strokeWidth="2.5" />
          <circle cx="200" cy="0" r="118" stroke={strokeSoft} strokeWidth="1.5" strokeDasharray="8 6" />
          {[-75, -55, -35, -15, 0, 15, 35, 55, 75].map((deg) => {
            const rad = ((deg + 90) * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={200 + Math.cos(rad) * 96}
                y1={Math.sin(rad) * 96}
                x2={200 + Math.cos(rad) * 195}
                y2={Math.sin(rad) * 195}
                stroke={deg % 30 === 0 ? stroke : strokeSoft}
                strokeWidth="2"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      )}

      {palette === 'pergaminho' && (
        <>
          <svg viewBox="0 0 180 180" className="absolute top-0 left-0 w-36 opacity-[0.18] dark:opacity-[0.22]" fill="none">
            <path d="M12,150 L12,12 L150,12" stroke={stroke} strokeWidth="2.5" />
            <path d="M26,110 L26,26 L110,26" stroke={strokeSoft} strokeWidth="1.4" />
            <circle cx="26" cy="26" r="5" fill={stroke} />
          </svg>
          <svg viewBox="0 0 180 180" className="absolute bottom-0 right-0 w-36 opacity-[0.18] dark:opacity-[0.22] rotate-180" fill="none">
            <path d="M12,150 L12,12 L150,12" stroke={stroke} strokeWidth="2.5" />
            <path d="M26,110 L26,26 L110,26" stroke={strokeSoft} strokeWidth="1.4" />
            <circle cx="26" cy="26" r="5" fill={stroke} />
          </svg>
        </>
      )}

      {palette === 'forja' && (
        <svg
          viewBox="0 0 320 200"
          className="absolute bottom-0 left-0 w-60 opacity-[0.16] dark:opacity-[0.22]"
          fill="none"
        >
          {/* Faíscas e linhas angulares de forja */}
          <path d="M0,185 L95,120 L145,155 L250,70" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M20,200 L120,145 L175,175 L290,95" stroke={strokeSoft} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="95" cy="120" r="3" fill={strokeSoft} />
          <circle cx="170" cy="88" r="2.5" fill={strokeSoft} />
          <circle cx="240" cy="52" r="2" fill={stroke} />
          <circle cx="122" cy="64" r="1.8" fill={strokeSoft} />
        </svg>
      )}
    </div>
  );
}
