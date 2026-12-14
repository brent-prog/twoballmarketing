import { AssetImage } from "@/components/AssetImage";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <a href="/" aria-label="TwoBall Darts home" style={{ display: "inline-block" }}>
          <AssetImage
            src="/brand/twoball-approved-full.svg"
            alt="TwoBall Darts™"
            width={1200}
            height={402}
            className="footer-logo"
            fallback={<strong>TwoBall Darts™</strong>}
          />
          </a>
          <p>No gimmes. Just throw.</p>
          <a href="/story" style={{ display: "inline-block", marginTop: 12, color: "var(--cream)", fontSize: 13, textDecoration: "underline", textUnderlineOffset: 4 }}>Our Story</a>
        </div>

        <div className="footer-partners">
          <a
            className="footer-partner-link"
            href="https://rockpail.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit RockPail"
          >
            <AssetImage
              src="/brand/rockpail-production-white.png"
              alt="A RockPail Production"
              width={2048}
              height={980}
              className="footer-rockpail-logo"
              fallback={<strong>RockPail</strong>}
            />
          </a>

          <a
            className="footer-partner-link"
            href="https://keepfunsimple.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Keep Fun Simple"
          >
            <AssetImage
              src="/brand/keepfunsimple-logo-white.svg"
              alt="Keep Fun Simple"
              width={1129}
              height={1026}
              className="footer-kfs-logo"
              fallback={<strong>Keep Fun Simple</strong>}
            />
          </a>
        </div>

        <div className="footer-meta">
          <a href="mailto:info@twoballdarts.com">Contact / Feedback</a>
          <p style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "inherit" }}><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></p>
          <p>© 2026 TwoBall Darts. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
