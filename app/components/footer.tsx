import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="footer__brand">Partnerhaus</div>
            <p className="footer__tagline">
              Curated affiliate programs for designers, developers, and digital
              creators.
            </p>
          </div>

          <div>
            <div className="footer__col-title">Programs</div>
            <ul className="footer__links">
              <li>
                <Link href="/programs/webflow">Webflow</Link>
              </li>
              <li>
                <Link href="/programs/framer">Framer</Link>
              </li>
              <li>
                <Link href="/programs/shopify">Shopify</Link>
              </li>
              <li>
                <Link href="/programs/hubspot">HubSpot</Link>
              </li>
              <li>
                <Link href="/programs">View All →</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer__col-title">Categories</div>
            <ul className="footer__links">
              <li>
                <Link href="/programs?cat=design">Design Tools</Link>
              </li>
              <li>
                <Link href="/programs?cat=marketing">Marketing</Link>
              </li>
              <li>
                <Link href="/programs?cat=hosting">Hosting</Link>
              </li>
              <li>
                <Link href="/programs?cat=ecommerce">E-commerce</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} Partnerhaus. All rights reserved.
          </p>
          <p className="footer__disclaimer">
            Some links are affiliate links. We may earn a commission at no extra
            cost to you. We only feature programs we genuinely recommend.
          </p>
        </div>
      </div>
    </footer>
  );
}
