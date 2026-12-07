import { CLIENT_DATA } from '../../data/clientData';
import { ArrowRightIcon } from '../common/Icons';
import './Hero.css';

export function Hero() {
  const { hero, images } = CLIENT_DATA;
  const { posterLines } = hero;

  return (
    <section id="hero" className="hero-section">
      <div className="container-editorial hero-container">
        <div className="hero-grid">
          <div className="hero-text-col">
            <h1 className="sr-only">
              {hero.eyebrow} — {hero.heading}
            </h1>

            <div
              className="hero-poster-wrap"
              role="img"
              aria-label="Typographic design spelling portfolio: design is so simple, that is why, it is so complicated. From concept to construction."
            >
              <svg
                viewBox="0 0 380 510"
                className="hero-poster-svg"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <clipPath id="clip-row1-o">
                    <rect x="307" y="10" width="27" height="110" />
                  </clipPath>
                  <clipPath id="clip-row3-o">
                    <rect x="334" y="280" width="32" height="110" />
                  </clipPath>
                </defs>

                {/* Architectural drafting grid lines */}
                <g
                  stroke="#1a1a1a"
                  strokeOpacity="0.16"
                  strokeWidth="0.7"
                  strokeDasharray="1.4 2.2"
                  fill="none"
                >
                  {/* Vertical grid rails */}
                  <line x1="46" y1="12" x2="46" y2="500" />
                  <line x1="110" y1="12" x2="110" y2="500" />
                  <line x1="186" y1="12" x2="186" y2="500" />
                  <line x1="204" y1="12" x2="204" y2="500" />
                  <line x1="284" y1="12" x2="284" y2="500" />
                  <line x1="334" y1="12" x2="334" y2="500" />

                  {/* Horizontal grid rails */}
                  <line x1="46" y1="12" x2="334" y2="12" />
                  <line x1="26" y1="102" x2="352" y2="102" />
                  <line x1="46" y1="120" x2="352" y2="120" />
                  <line x1="26" y1="178" x2="334" y2="178" />
                  <line x1="26" y1="248" x2="352" y2="248" />
                  <line x1="46" y1="268" x2="352" y2="268" />
                  <line x1="26" y1="304" x2="364" y2="304" />
                  <line x1="26" y1="368" x2="364" y2="368" />
                  <line x1="26" y1="444" x2="334" y2="444" />
                  <line x1="46" y1="500" x2="334" y2="500" />
                </g>

                {/* Architectural dimension ticks & labels (A, B, C, D) */}
                <g
                  stroke="#1a1a1a"
                  strokeOpacity="0.55"
                  strokeWidth="0.7"
                  fill="none"
                >
                  {/* Top Row A (right of p) */}
                  <line x1="128" y1="12" x2="128" y2="102" />
                  <line x1="123" y1="12" x2="133" y2="12" />
                  <line x1="123" y1="102" x2="133" y2="102" />

                  {/* Left C (Row 1 -> Band 1) */}
                  <line x1="26" y1="102" x2="26" y2="120" />
                  <line x1="21" y1="102" x2="31" y2="102" />
                  <line x1="21" y1="120" x2="31" y2="120" />

                  {/* Right B (Row 1 -> Band 1) */}
                  <line x1="352" y1="102" x2="352" y2="124" />
                  <line x1="347" y1="102" x2="357" y2="102" />
                  <line x1="347" y1="124" x2="357" y2="124" />

                  {/* Left A (Row 1 -> Row 2) */}
                  <line x1="30" y1="102" x2="30" y2="178" />
                  <line x1="25" y1="102" x2="35" y2="102" />
                  <line x1="25" y1="178" x2="35" y2="178" />

                  {/* Horizontal D left & D right above Row 2 */}
                  <line x1="110" y1="166" x2="184" y2="166" />
                  <line x1="110" y1="161" x2="110" y2="171" />
                  <line x1="184" y1="161" x2="184" y2="171" />

                  <line x1="206" y1="166" x2="284" y2="166" />
                  <line x1="206" y1="161" x2="206" y2="171" />
                  <line x1="284" y1="161" x2="284" y2="171" />

                  {/* Left C (Row 2 -> Band 2) */}
                  <line x1="26" y1="248" x2="26" y2="268" />
                  <line x1="21" y1="248" x2="31" y2="248" />
                  <line x1="21" y1="268" x2="31" y2="268" />

                  {/* Right B (Row 2 -> Band 2) */}
                  <line x1="352" y1="248" x2="352" y2="272" />
                  <line x1="347" y1="248" x2="357" y2="248" />
                  <line x1="347" y1="272" x2="357" y2="272" />

                  {/* Left A (Row 2 -> Row 3) */}
                  <line x1="30" y1="248" x2="30" y2="324" />
                  <line x1="25" y1="248" x2="35" y2="248" />
                  <line x1="25" y1="324" x2="35" y2="324" />

                  {/* Right A (Row 3 clipped o height) */}
                  <line x1="368" y1="298" x2="368" y2="368" />
                  <line x1="363" y1="298" x2="373" y2="298" />
                  <line x1="363" y1="368" x2="373" y2="368" />

                  {/* Small horizontal C below Row 3 left */}
                  <line x1="112" y1="382" x2="132" y2="382" />
                  <line x1="112" y1="377" x2="112" y2="387" />
                  <line x1="132" y1="377" x2="132" y2="387" />

                  {/* Left A (Row 3 -> Bottom) */}
                  <line x1="30" y1="368" x2="30" y2="444" />
                  <line x1="25" y1="368" x2="35" y2="368" />
                  <line x1="25" y1="444" x2="35" y2="444" />

                  {/* Horizontal C above bottom signature */}
                  <line x1="186" y1="444" x2="204" y2="444" />
                  <line x1="186" y1="439" x2="186" y2="449" />
                  <line x1="204" y1="439" x2="204" y2="449" />
                </g>

                {/* Dimension letter annotations */}
                <g className="poster-dim-label" fill="#1a1a1a">
                  <text x="135" y="61">A</text>
                  <text x="16" y="114">C</text>
                  <text x="360" y="116">B</text>
                  <text x="18" y="146">A</text>
                  <text x="147" y="159" textAnchor="middle">D</text>
                  <text x="195" y="148" textAnchor="middle">C</text>
                  <text x="245" y="159" textAnchor="middle">D</text>
                  <text x="16" y="261">C</text>
                  <text x="360" y="263">B</text>
                  <text x="18" y="292">A</text>
                  <text x="372" y="336">A</text>
                  <text x="122" y="395" textAnchor="middle">C</text>
                  <text x="18" y="410">A</text>
                  <text x="195" y="433" textAnchor="middle">C</text>
                </g>

                {/* Giant black typographic letters spelling "p o r t f o l i o" */}
                <g className="poster-glyph" fill="#1a1a1a">
                  {/* Row 1: p ... o (right arc clipped) */}
                  <text x="48" y="82">p</text>
                  <text x="279" y="100" clipPath="url(#clip-row1-o)">o</text>

                  {/* Row 2: r  t  f */}
                  <text x="46" y="246">r</text>
                  <text x="195" y="246" textAnchor="middle">t</text>
                  <text x="289" y="246">f</text>

                  {/* Row 3: o  l  i  o (right arc clipped) */}
                  <text x="22" y="366">o</text>
                  <text x="148" y="366">l</text>
                  <text x="242" y="366">i</text>
                  <text x="309" y="366" clipPath="url(#clip-row3-o)">o</text>
                </g>

                {/* Micro phrases */}
                <g className="poster-micro-copy" fill="#1a1a1a">
                  <text x="48" y="116">{posterLines.top}</text>
                  <text x="195" y="264" textAnchor="middle">
                    {posterLines.middle}
                  </text>
                  <text x="148" y="379">{posterLines.bottom}</text>
                </g>

                {/* Bottom-right architectural signature */}
                <g className="poster-signature" fill="#1a1a1a">
                  {posterLines.signature.map((line, index) => (
                    <text key={line} x="210" y={458 + index * 12}>
                      {line}
                    </text>
                  ))}
                </g>
              </svg>
            </div>

            <div className="hero-actions">
              <p className="hero-subtitle">{hero.subtitle}</p>
              <a href={hero.ctaHref} className="arrow-link">
                <span>{hero.ctaLabel}</span>
                <ArrowRightIcon />
              </a>
            </div>
          </div>

          <div className="hero-image-col">
            <div className="hero-image-frame">
              <img
                src={images.portrait}
                alt={images.portraitAlt}
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
