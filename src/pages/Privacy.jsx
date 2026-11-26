import React from "react";
import { ArrowUpRight, BriefcaseBusiness, FileText, HandCoins, Landmark, LockKeyhole, MessageCircleWarning, Scale, ShieldCheck, TicketCheck } from "lucide-react";
import { Link } from "react-router-dom";

const policies = [
  [ShieldCheck, "Privacy Policy", "How personal information may be collected, used, stored, and shared.", "/privacy-policy"],
  [FileText, "Terms & Conditions", "The terms that govern access to our website and business services.", "/terms"],
  [HandCoins, "Return & Refund Policy", "Information about returns, replacements, refunds, payment failures, and refund requests.", "/return-refund-policy"],
  [TicketCheck, "Cancellation Policy", "How to cancel an enquiry, order, or confirmed business arrangement.", "/cancellation-policy"],
  [BriefcaseBusiness, "Shipping & Delivery", "Information about dispatch, delivery areas, timelines, and handover.", "/shipping-delivery"],
  [Scale, "Product Pricing Policy", "How product pricing, quotations, availability, and commercial terms are handled.", "/product-pricing-policy"],
  [LockKeyhole, "Cookie Policy", "How cookies and similar technologies may be used on this website.", "/cookie-policy"],
  [MessageCircleWarning, "Contact Us", "Get in touch with our team for business enquiries and support.", "/contact-us"],
];

export default function Privacy() {
  return <div className="privacy-directory-page">
    <section className="privacy-directory-hero"><div className="container"><span className="eyebrow privacy-directory-eyebrow">LEGAL &amp; PRIVACY</span><h1>Privacy Center</h1><div className="privacy-directory-banner"><div><span>YOUR BUSINESS, YOUR CONFIDENCE</span><p>Find our privacy, ordering, pricing, delivery, and customer-support policies in one place.</p></div><Landmark size={46} strokeWidth={1.4} /></div></div></section>
    <main className="privacy-directory-main"><div className="container"><div className="privacy-directory-heading"><span className="eyebrow">POLICIES</span><h2>Explore our policies</h2></div><section className="privacy-policy-directory" aria-label="Policies">{policies.map(([Icon, title, description, href]) => <Link className="privacy-directory-card" key={title} to={href}><span className="privacy-directory-icon"><Icon size={17} /></span><span className="privacy-directory-copy"><b>{title}</b><small>{description}</small></span><ArrowUpRight size={16} className="privacy-directory-arrow" /></Link>)}</section></div></main>
  </div>;
}
