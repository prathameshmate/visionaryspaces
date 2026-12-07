import { useEffect, useState } from 'react';
import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import './Hero.css';

const COMPACT_LAYOUT = {
  viewBox: '0 0 580 468',
  left: 64,
  col1Right: 154,
  centerLeft: 278,
  center: 290,
  centerRight: 302,
  colRightStart: 426,
  right: 516,
  top: 14,
  r1Base: 98,
  r1Band: 116,
  r2Top: 168,
  r2Base: 232,
  r2Band: 250,
  r3Top: 282,
  r3Base: 342,
  bottomGrid: 406,
  bottom: 460,
  extLeft: 36,
  extRight1: 538,
  extRight3: 554,
  clip1X: 488,
  clip1W: 28,
  clip3W: 32,
  tickLeftC: 36,
  tickLeftA: 42,
  tickTopAX: 178,
  d1End: 274,
  d2Start: 306,
  c3Start: 156,
  c3End: 184,
  rightATop: 274,
  rightAX: 554,
  dimTopAX: 186,
  dimLeftCX: 23,
  dimLeftAX: 27,
  dimRightBX: 546,
  dimRightAX: 560,
  pX: 68,
  pY: 78,
  o1X: 460,
  o1Y: 96,
  rX: 66,
  r2Y: 230,
  fX: 432,
  o3LeftX: 38,
  lX: 212,
  iX: 358,
  o3RightX: 490,
  r3Y: 340,
  microTopY: 112,
  microMidY: 246,
  microBotY: 354,
  sigX: 310,
  sigStartY: 418,
  sigStep: 12,
};

const WIDE_LAYOUT = {
  viewBox: '0 0 860 448',
  left: 64,
  col1Right: 186,
  centerLeft: 416,
  center: 430,
  centerRight: 444,
  colRightStart: 674,
  right: 796,
  top: 14,
  r1Base: 96,
  r1Band: 114,
  r2Top: 164,
  r2Base: 226,
  r2Band: 244,
  r3Top: 274,
  r3Base: 334,
  bottomGrid: 394,
  bottom: 444,
  extLeft: 36,
  extRight1: 818,
  extRight3: 834,
  clip1X: 768,
  clip1W: 28,
  clip3W: 32,
  tickLeftC: 36,
  tickLeftA: 42,
  tickTopAX: 210,
  d1End: 412,
  d2Start: 448,
  c3Start: 188,
  c3End: 216,
  rightATop: 266,
  rightAX: 834,
  dimTopAX: 218,
  dimLeftCX: 23,
  dimLeftAX: 27,
  dimRightBX: 826,
  dimRightAX: 840,
  pX: 74,
  pY: 76,
  o1X: 740,
  o1Y: 94,
  rX: 72,
  r2Y: 224,
  fX: 682,
  o3LeftX: 38,
  lX: 292,
  iX: 548,
  o3RightX: 770,
  r3Y: 332,
  microTopY: 110,
  microMidY: 240,
  microBotY: 346,
  sigX: 454,
  sigStartY: 406,
  sigStep: 11,
};

export function Hero() {
  const { hero } = CLIENT_DATA;
  const { posterLines } = hero;
  const [isWide, setIsWide] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => {
      setIsWide(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const L = isWide ? WIDE_LAYOUT : COMPACT_LAYOUT;

  return (
    <section id="hero" className="hero-section">
      <div className="hero-container">
        <h1 className="sr-only">
          {hero.eyebrow} — {hero.heading}
        </h1>

        <div className="hero-centerpiece">
          <p className="hero-sketch-kicker">{hero.eyebrow}</p>

          <div
            className="hero-poster-wrap"
            role="img"
            aria-label="Typographic design spelling portfolio: design is so simple, that is why, it is so complicated. Pranali Mate, architect, selected works, visionary spaces."
          >
            <svg
              viewBox={L.viewBox}
              className="hero-poster-svg"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <clipPath id="clip-row1-o">
                  <rect x={L.clip1X} y="10" width={L.clip1W} height="100" />
                </clipPath>
                <clipPath id="clip-row3-o">
                  <rect
                    x={L.right}
                    y={L.rightATop - 10}
                    width={L.clip3W}
                    height="95"
                  />
                </clipPath>
              </defs>

              {/* Architectural drafting grid lines */}
              <g
                stroke="#1a1a1a"
                strokeOpacity="0.16"
                strokeWidth="0.75"
                strokeDasharray="1.6 2.4"
                fill="none"
              >
                <line x1={L.left} y1={L.top} x2={L.left} y2={L.bottom} />
                <line x1={L.col1Right} y1={L.top} x2={L.col1Right} y2={L.bottom} />
                <line x1={L.centerLeft} y1={L.top} x2={L.centerLeft} y2={L.bottom} />
                <line x1={L.centerRight} y1={L.top} x2={L.centerRight} y2={L.bottom} />
                <line x1={L.colRightStart} y1={L.top} x2={L.colRightStart} y2={L.bottom} />
                <line x1={L.right} y1={L.top} x2={L.right} y2={L.bottom} />

                <line x1={L.left} y1={L.top} x2={L.right} y2={L.top} />
                <line x1={L.extLeft} y1={L.r1Base} x2={L.extRight1} y2={L.r1Base} />
                <line x1={L.left} y1={L.r1Band} x2={L.extRight1} y2={L.r1Band} />
                <line x1={L.extLeft} y1={L.r2Top} x2={L.right} y2={L.r2Top} />
                <line x1={L.extLeft} y1={L.r2Base} x2={L.extRight1} y2={L.r2Base} />
                <line x1={L.left} y1={L.r2Band} x2={L.extRight1} y2={L.r2Band} />
                <line x1={L.extLeft} y1={L.r3Top} x2={L.extRight3} y2={L.r3Top} />
                <line x1={L.extLeft} y1={L.r3Base} x2={L.extRight3} y2={L.r3Base} />
                <line x1={L.extLeft} y1={L.bottomGrid} x2={L.right} y2={L.bottomGrid} />
                <line x1={L.left} y1={L.bottom} x2={L.right} y2={L.bottom} />
              </g>

              {/* Architectural dimension ticks */}
              <g
                stroke="#1a1a1a"
                strokeOpacity="0.55"
                strokeWidth="0.75"
                fill="none"
              >
                <line x1={L.tickTopAX} y1={L.top} x2={L.tickTopAX} y2={L.r1Base} />
                <line x1={L.tickTopAX - 5} y1={L.top} x2={L.tickTopAX + 5} y2={L.top} />
                <line x1={L.tickTopAX - 5} y1={L.r1Base} x2={L.tickTopAX + 5} y2={L.r1Base} />

                <line x1={L.tickLeftC} y1={L.r1Base} x2={L.tickLeftC} y2={L.r1Band} />
                <line x1={L.tickLeftC - 5} y1={L.r1Base} x2={L.tickLeftC + 5} y2={L.r1Base} />
                <line x1={L.tickLeftC - 5} y1={L.r1Band} x2={L.tickLeftC + 5} y2={L.r1Band} />

                <line x1={L.extRight1} y1={L.r1Base} x2={L.extRight1} y2={L.r1Band + 4} />
                <line x1={L.extRight1 - 5} y1={L.r1Base} x2={L.extRight1 + 5} y2={L.r1Base} />
                <line x1={L.extRight1 - 5} y1={L.r1Band + 4} x2={L.extRight1 + 5} y2={L.r1Band + 4} />

                <line x1={L.tickLeftA} y1={L.r1Base} x2={L.tickLeftA} y2={L.r2Top} />
                <line x1={L.tickLeftA - 5} y1={L.r1Base} x2={L.tickLeftA + 5} y2={L.r1Base} />
                <line x1={L.tickLeftA - 5} y1={L.r2Top} x2={L.tickLeftA + 5} y2={L.r2Top} />

                <line x1={L.col1Right} y1={L.r2Top - 14} x2={L.d1End} y2={L.r2Top - 14} />
                <line x1={L.col1Right} y1={L.r2Top - 19} x2={L.col1Right} y2={L.r2Top - 9} />
                <line x1={L.d1End} y1={L.r2Top - 19} x2={L.d1End} y2={L.r2Top - 9} />

                <line x1={L.d2Start} y1={L.r2Top - 14} x2={L.colRightStart} y2={L.r2Top - 14} />
                <line x1={L.d2Start} y1={L.r2Top - 19} x2={L.d2Start} y2={L.r2Top - 9} />
                <line x1={L.colRightStart} y1={L.r2Top - 19} x2={L.colRightStart} y2={L.r2Top - 9} />

                <line x1={L.tickLeftC} y1={L.r2Base} x2={L.tickLeftC} y2={L.r2Band} />
                <line x1={L.tickLeftC - 5} y1={L.r2Base} x2={L.tickLeftC + 5} y2={L.r2Base} />
                <line x1={L.tickLeftC - 5} y1={L.r2Band} x2={L.tickLeftC + 5} y2={L.r2Band} />

                <line x1={L.extRight1} y1={L.r2Base} x2={L.extRight1} y2={L.r2Band + 4} />
                <line x1={L.extRight1 - 5} y1={L.r2Base} x2={L.extRight1 + 5} y2={L.r2Base} />
                <line x1={L.extRight1 - 5} y1={L.r2Band + 4} x2={L.extRight1 + 5} y2={L.r2Band + 4} />

                <line x1={L.tickLeftA} y1={L.r2Base} x2={L.tickLeftA} y2={L.r2Base + 70} />
                <line x1={L.tickLeftA - 5} y1={L.r2Base} x2={L.tickLeftA + 5} y2={L.r2Base} />
                <line x1={L.tickLeftA - 5} y1={L.r2Base + 70} x2={L.tickLeftA + 5} y2={L.r2Base + 70} />

                <line x1={L.rightAX} y1={L.rightATop} x2={L.rightAX} y2={L.r3Base} />
                <line x1={L.rightAX - 5} y1={L.rightATop} x2={L.rightAX + 5} y2={L.rightATop} />
                <line x1={L.rightAX - 5} y1={L.r3Base} x2={L.rightAX + 5} y2={L.r3Base} />

                <line x1={L.c3Start} y1={L.r3Base + 16} x2={L.c3End} y2={L.r3Base + 16} />
                <line x1={L.c3Start} y1={L.r3Base + 11} x2={L.c3Start} y2={L.r3Base + 21} />
                <line x1={L.c3End} y1={L.r3Base + 11} x2={L.c3End} y2={L.r3Base + 21} />

                <line x1={L.tickLeftA} y1={L.r3Base} x2={L.tickLeftA} y2={L.bottomGrid} />
                <line x1={L.tickLeftA - 5} y1={L.r3Base} x2={L.tickLeftA + 5} y2={L.r3Base} />
                <line x1={L.tickLeftA - 5} y1={L.bottomGrid} x2={L.tickLeftA + 5} y2={L.bottomGrid} />

                <line x1={L.centerLeft} y1={L.bottomGrid} x2={L.centerRight} y2={L.bottomGrid} />
                <line x1={L.centerLeft} y1={L.bottomGrid - 5} x2={L.centerLeft} y2={L.bottomGrid + 5} />
                <line x1={L.centerRight} y1={L.bottomGrid - 5} x2={L.centerRight} y2={L.bottomGrid + 5} />
              </g>

              {/* Dimension labels */}
              <g className="poster-dim-label" fill="#1a1a1a">
                <text x={L.dimTopAX} y="58">A</text>
                <text x={L.dimLeftCX} y={L.r1Base + 12}>C</text>
                <text x={L.dimRightBX} y={L.r1Base + 14}>B</text>
                <text x={L.dimLeftAX} y={L.r1Base + 40}>A</text>
                <text x={(L.col1Right + L.d1End) / 2} y={L.r2Top - 21} textAnchor="middle">D</text>
                <text x={L.center} y={L.r2Top - 31} textAnchor="middle">C</text>
                <text x={(L.d2Start + L.colRightStart) / 2} y={L.r2Top - 21} textAnchor="middle">D</text>
                <text x={L.dimLeftCX} y={L.r2Base + 12}>C</text>
                <text x={L.dimRightBX} y={L.r2Base + 14}>B</text>
                <text x={L.dimLeftAX} y={L.r2Base + 40}>A</text>
                <text x={L.dimRightAX} y={(L.rightATop + L.r3Base) / 2 + 3}>A</text>
                <text x={(L.c3Start + L.c3End) / 2} y={L.r3Base + 30} textAnchor="middle">C</text>
                <text x={L.dimLeftAX} y={(L.r3Base + L.bottomGrid) / 2 + 4}>A</text>
                <text x={L.center} y={L.bottomGrid - 11} textAnchor="middle">C</text>
              </g>

              {/* Black typographic glyphs spelling "p o r t f o l i o" */}
              <g className="poster-glyph" fill="#1a1a1a">
                <text x={L.pX} y={L.pY}>p</text>
                <text x={L.o1X} y={L.o1Y} clipPath="url(#clip-row1-o)">
                  o
                </text>

                <text x={L.rX} y={L.r2Y}>r</text>
                <text x={L.center} y={L.r2Y} textAnchor="middle">
                  t
                </text>
                <text x={L.fX} y={L.r2Y}>f</text>

                <text x={L.o3LeftX} y={L.r3Y}>o</text>
                <text x={L.lX} y={L.r3Y}>l</text>
                <text x={L.iX} y={L.r3Y}>i</text>
                <text x={L.o3RightX} y={L.r3Y} clipPath="url(#clip-row3-o)">
                  o
                </text>
              </g>

              {/* Micro phrases */}
              <g className="poster-micro-copy" fill="#1a1a1a">
                <text x={L.pX} y={L.microTopY}>{posterLines.top}</text>
                <text x={L.center} y={L.microMidY} textAnchor="middle">
                  {posterLines.middle}
                </text>
                <text x={L.lX} y={L.microBotY}>{posterLines.bottom}</text>
              </g>

              {/* Bottom-right signature */}
              <g className="poster-signature" fill="#1a1a1a">
                {posterLines.signature.map((line, index) => (
                  <text key={line} x={L.sigX} y={L.sigStartY + index * L.sigStep}>
                    {line}
                  </text>
                ))}
              </g>
            </svg>
          </div>
        </div>

        <div className="hero-bottom-bar">
          <p className="hero-subtitle">{hero.subtitle}</p>
          <div className="hero-cta-wrap">
            <a href={hero.ctaHref} className="arrow-link hero-cta-link">
              <span>{hero.ctaLabel}</span>
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
