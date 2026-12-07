import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import './Hero.css';

export function Hero() {
  const { hero } = CLIENT_DATA;
  const { posterLines } = hero;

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
            aria-label="Typographic design spelling portfolio: design is so simple, that is why, it is so complicated. Pranali Mate, architect, selected works"
          >
            <svg
              viewBox="0 0 580 468"
              className="hero-poster-svg"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <clipPath id="clip-row1-o">
                  <rect x="488" y="10" width="28" height="100" />
                </clipPath>
                <clipPath id="clip-row3-o">
                  <rect x="516" y="265" width="32" height="95" />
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
                <line x1="64" y1="14" x2="64" y2="460" />
                <line x1="154" y1="14" x2="154" y2="460" />
                <line x1="278" y1="14" x2="278" y2="460" />
                <line x1="302" y1="14" x2="302" y2="460" />
                <line x1="426" y1="14" x2="426" y2="460" />
                <line x1="516" y1="14" x2="516" y2="460" />

                <line x1="64" y1="14" x2="516" y2="14" />
                <line x1="36" y1="98" x2="538" y2="98" />
                <line x1="64" y1="116" x2="538" y2="116" />
                <line x1="36" y1="168" x2="516" y2="168" />
                <line x1="36" y1="232" x2="538" y2="232" />
                <line x1="64" y1="250" x2="538" y2="250" />
                <line x1="36" y1="282" x2="554" y2="282" />
                <line x1="36" y1="342" x2="554" y2="342" />
                <line x1="36" y1="406" x2="516" y2="406" />
                <line x1="64" y1="460" x2="516" y2="460" />
              </g>

              {/* Architectural dimension ticks */}
              <g
                stroke="#1a1a1a"
                strokeOpacity="0.55"
                strokeWidth="0.75"
                fill="none"
              >
                {/* Top A */}
                <line x1="178" y1="14" x2="178" y2="98" />
                <line x1="173" y1="14" x2="183" y2="14" />
                <line x1="173" y1="98" x2="183" y2="98" />

                {/* Left C (Row 1 -> Band 1) */}
                <line x1="36" y1="98" x2="36" y2="116" />
                <line x1="31" y1="98" x2="41" y2="98" />
                <line x1="31" y1="116" x2="41" y2="116" />

                {/* Right B (Row 1 -> Band 1) */}
                <line x1="538" y1="98" x2="538" y2="120" />
                <line x1="533" y1="98" x2="543" y2="98" />
                <line x1="533" y1="120" x2="543" y2="120" />

                {/* Left A (Row 1 -> Row 2) */}
                <line x1="42" y1="98" x2="42" y2="168" />
                <line x1="37" y1="98" x2="47" y2="98" />
                <line x1="37" y1="168" x2="47" y2="168" />

                {/* Horizontal D left & D right above Row 2 */}
                <line x1="154" y1="154" x2="274" y2="154" />
                <line x1="154" y1="149" x2="154" y2="159" />
                <line x1="274" y1="149" x2="274" y2="159" />

                <line x1="306" y1="154" x2="426" y2="154" />
                <line x1="306" y1="149" x2="306" y2="159" />
                <line x1="426" y1="149" x2="426" y2="159" />

                {/* Left C (Row 2 -> Band 2) */}
                <line x1="36" y1="232" x2="36" y2="250" />
                <line x1="31" y1="232" x2="41" y2="232" />
                <line x1="31" y1="250" x2="41" y2="250" />

                {/* Right B (Row 2 -> Band 2) */}
                <line x1="538" y1="232" x2="538" y2="254" />
                <line x1="533" y1="232" x2="543" y2="232" />
                <line x1="533" y1="254" x2="543" y2="254" />

                {/* Left A (Row 2 -> Row 3) */}
                <line x1="42" y1="232" x2="42" y2="302" />
                <line x1="37" y1="232" x2="47" y2="232" />
                <line x1="37" y1="302" x2="47" y2="302" />

                {/* Right A (Row 3 clipped o height) */}
                <line x1="554" y1="274" x2="554" y2="342" />
                <line x1="549" y1="274" x2="559" y2="274" />
                <line x1="549" y1="342" x2="559" y2="342" />

                {/* Small horizontal C below Row 3 left */}
                <line x1="156" y1="358" x2="184" y2="358" />
                <line x1="156" y1="353" x2="156" y2="363" />
                <line x1="184" y1="353" x2="184" y2="363" />

                {/* Left A (Row 3 -> Bottom) */}
                <line x1="42" y1="342" x2="42" y2="406" />
                <line x1="37" y1="342" x2="47" y2="342" />
                <line x1="37" y1="406" x2="47" y2="406" />

                {/* Horizontal C above bottom signature */}
                <line x1="278" y1="406" x2="302" y2="406" />
                <line x1="278" y1="401" x2="278" y2="411" />
                <line x1="302" y1="401" x2="302" y2="411" />
              </g>

              {/* Dimension labels */}
              <g className="poster-dim-label" fill="#1a1a1a">
                <text x="186" y="60">A</text>
                <text x="23" y="110">C</text>
                <text x="546" y="112">B</text>
                <text x="27" y="138">A</text>
                <text x="214" y="147" textAnchor="middle">D</text>
                <text x="290" y="137" textAnchor="middle">C</text>
                <text x="366" y="147" textAnchor="middle">D</text>
                <text x="23" y="244">C</text>
                <text x="546" y="246">B</text>
                <text x="27" y="272">A</text>
                <text x="560" y="311">A</text>
                <text x="170" y="372" textAnchor="middle">C</text>
                <text x="27" y="378">A</text>
                <text x="290" y="395" textAnchor="middle">C</text>
              </g>

              {/* Black typographic glyphs spelling "p o r t f o l i o" */}
              <g className="poster-glyph" fill="#1a1a1a">
                <text x="68" y="78">p</text>
                <text x="460" y="96" clipPath="url(#clip-row1-o)">
                  o
                </text>

                <text x="66" y="230">r</text>
                <text x="290" y="230" textAnchor="middle">
                  t
                </text>
                <text x="432" y="230">f</text>

                <text x="38" y="340">o</text>
                <text x="212" y="340">l</text>
                <text x="358" y="340">i</text>
                <text x="490" y="340" clipPath="url(#clip-row3-o)">
                  o
                </text>
              </g>

              {/* Micro phrases */}
              <g className="poster-micro-copy" fill="#1a1a1a">
                <text x="68" y="112">{posterLines.top}</text>
                <text x="290" y="246" textAnchor="middle">
                  {posterLines.middle}
                </text>
                <text x="212" y="354">{posterLines.bottom}</text>
              </g>

              {/* Bottom-right signature */}
              <g className="poster-signature" fill="#1a1a1a">
                {posterLines.signature.map((line, index) => (
                  <text key={line} x="310" y={418 + index * 12}>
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
