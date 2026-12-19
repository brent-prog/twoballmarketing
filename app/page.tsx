import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { AssetImage } from "@/components/AssetImage";
import { scoring } from "@/data/scoring";
import { rules } from "@/data/rules";
import { howToSchema, siteSchema, brandSchema, gameSchema, faqSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[siteSchema, brandSchema, gameSchema, howToSchema, faqSchema]} />
      <Header />
      <main>
        <section className="hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">THE GAME HIDING IN YOUR DARTBOARD</p>
              <h1>
                <span className="hero-line hero-line-ivory" style={{ fontSize: "clamp(38px, 5.2vw, 76px)", lineHeight: 1.05 }}>The best round of <span className="hero-line-red">GOLF</span> you’ve ever played <span className="hero-line-red">without a club in your hands.</span></span>
              </h1>
              <p className="lede">18 holes. Two darts per hole. Lowest score wins.</p>
              <div className="cta-row">
                <a className="button button-primary" href="https://play.twoballdarts.com" target="_blank" rel="noreferrer">PLAY NOW</a>
                <a className="button button-ghost" href="#how-to-play">Learn the game</a>
              </div>
            </div>

            <div className="hero-visual">
              <video
                className="hero-commercial"
                controls
                playsInline
                preload="metadata"
                width={1920}
                height={1080}
                poster="/media/twoball-v18.jpg"
                aria-label="Watch TwoBall Darts in 30 seconds"
              >
                <source src="/media/TwoBall-Wide-v18.mp4" type="video/mp4" />
                <a href="/media/TwoBall-Wide-v18.mp4">Watch the TwoBall Darts commercial</a>
              </video>

              <div className="hero-stats" aria-label="Game format">
                <div><strong>18</strong><span>HOLES</span></div>
                <div><strong>2</strong><span>DARTS</span></div>
                <div><strong>3</strong><span>PAR</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-to-play" className="section light how-section">
          <div className="shell">
            <p className="eyebrow dark">THE WHOLE GAME IN 30 SECONDS</p>
            <h2 className="how-heading"><span>IF YOU CAN COUNT TO 18</span><span>YOU CAN PLAY TWOBALL.</span></h2>
            <div className="steps">
              <article><b>01</b><h3>PICK THE HOLE</h3><p>Start at number 1 on the dartboard. That number is the only target that matters.</p></article>
              <article><b>02</b><h3>THROW TWO DARTS</h3><p>Singles are good. Doubles and triples are better. Off the board or throwing into hazards hurts.</p></article>
              <article><b>03</b><h3>SCORE IT LIKE GOLF</h3><p>Your two darts make an Eagle, Birdie, Par, Bogey, Double or Triple Bogey.</p></article>
              <article><b>18</b><h3>FINISH THE COURSE</h3><p>Move through numbers 1 to 18. The player with the lowest total score wins.</p></article>
            </div>
          </div>
        </section>

        <section id="scoring" className="section score-section">
          <div className="shell score-shell">
            <div className="section-heading">
              <p className="eyebrow">THE SCORECARD</p>
              <h2>EVERY THROW<br />MEANS SOMETHING.</h2>
              <p className="section-intro">Better target hits lower your score. Hazards raise it. Every hole is par 3 and your worst possible score is Triple Bogey.</p>
            </div>

            <div className="score-grid">
              {scoring.map((item) => (
                <article className="score-card" key={item.name}>
                  <div className="score-number">{item.relative}</div>
                  <div className="score-copy">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                  </div>
                  <span>{item.strokes} {item.strokes === 1 ? "STROKE" : "STROKES"}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="rules" className="section rules-section">
          <div className="shell">
            <div className="rules-feature">
              <div className="rules-heading">
                <p className="eyebrow dark">NO RULEBOOK REQUIRED</p>
                <h2>THE RULES YOU'LL<br />REMEMBER BY HOLE THREE.</h2>
                <p className="section-intro dark-copy">TwoBall rewards accuracy without turning game night into a math test.</p>
                <p className="hazard-note"><strong>Blue means hazard.</strong> The complete 20 and 19 wedges and the bull are hazards.</p>
              </div>

              <div className="board-wrap">
                <AssetImage
                  src="/images/twoball-board.webp"
                  alt="Official TwoBall dartboard with the complete 20 wedge, complete 19 wedge, and bull marked blue"
                  width={1000}
                  height={1000}
                  className="board-image"
                  fallback={<div className="board-ring">TwoBall</div>}
                />
              </div>
            </div>

            <ol className="rules-list">
              {rules.map((rule, index) => (
                <li key={rule}>
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  <span>{rule}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="section faq-section">
          <div className="shell faq-shell">
            <div className="faq-heading">
              <p className="eyebrow dark">QUICK ANSWERS</p>
              <h2>WHAT IS<br />TWOBALL DARTS?</h2>
              <p className="section-intro dark-copy">
                TwoBall Darts is golf played on a dartboard instead of a golf course. Grab your buddies, play 18 holes and throw two darts per hole. Lowest score wins.
              </p>
            </div>

            <div className="faq-list">
              <article>
                <h3>WHAT DO YOU NEED TO PLAY?</h3>
                <p>A standard dartboard and two darts per player. That&apos;s it.</p>
              </article>
              <article>
                <h3>HOW MANY DARTS DO YOU THROW?</h3>
                <p>Exactly two darts per player on every hole.</p>
              </article>
              <article>
                <h3>HOW MANY HOLES ARE THERE?</h3>
                <p>18. Play dartboard numbers 1 through 18 in order.</p>
              </article>
              <article>
                <h3>WHAT ARE THE HAZARDS?</h3>
                <p>The complete 19 wedge, complete 20 wedge and the bull. Completely off the board is also a hazard.</p>
              </article>
              <article>
                <h3>HOW DO YOU WIN?</h3>
                <p>Lowest total score after 18 holes wins.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="merch-cta">
          <div className="shell merch-cta-inner">
            <div>
              <p className="eyebrow merch-eyebrow">KEEP FUN SIMPLE</p>
              <h2>TWOBALL MERCH.</h2>
              <p>Shirts, hats and gear. All over at Keep Fun Simple.</p>
            </div>
            <a
              className="button merch-button"
              href="https://keepfunsimple.com/shop/twoball"
              target="_blank"
              rel="noreferrer"
            >
              SHOP TWOBALL
            </a>
          </div>
        </section>

        <section className="final-cta">
          <div className="shell final-grid">
            <div>
              <h2>READY TO<br />PLAY A ROUND?</h2>
            </div>
            <div className="final-copy">
              <h3>YOUR DARTBOARD ALREADY HAS A GOLF COURSE ON IT.</h3>
              <p>You just needed a game worth playing.</p>
              <a className="button button-primary" href="https://play.twoballdarts.com" target="_blank" rel="noreferrer">PLAY A ROUND</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
