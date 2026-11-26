import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function PartnershipCTA() {
  return (
    <>
      {/* Partnership CTA Band */}
      <section className="h-cta">
        <div className="container h-cta-in">
          <img
            className="pic h-cta-pic"
            src="/handshake.png"
            alt="Business handshake"
            loading="lazy"
            onError={e => { e.currentTarget.style.display = "none"; }}
          />
          <div className="h-cta-text">
            <h2>Let's build stronger <span>partnerships.</span></h2>
            <p>Connect with our team to explore distribution opportunities and grow together.</p>
          </div>
          <Link to="/contact" className="btn btn-white">
          Business Enquiry <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Privacy Center Strip */}
      <div className="privacy-strip">
        <div className="container privacy-strip-in">
          <div className="privacy-strip-left">
            <ShieldCheck size={28} className="privacy-strip-icon" />
            <span className="privacy-strip-title">Privacy Center</span>
            <span className="privacy-strip-divider" />
            <span className="privacy-strip-desc">
              Access our Privacy Policy, Terms &amp; Conditions, Cookie Policy and other important information in one place.
            </span>
          </div>
          <Link to="/privacy" className="btn btn-outline-blue privacy-strip-btn">
            Visit Policies & Information <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </>
  );
}
