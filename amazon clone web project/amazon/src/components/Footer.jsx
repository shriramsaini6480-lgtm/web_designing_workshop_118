export default function Footer() {
  const links = {
    "Get to Know Us": ["Careers", "Blog", "About Amazon", "Investor Relations", "Amazon Devices", "Amazon Science"],
    "Make Money with Us": ["Sell on Amazon", "Sell under Amazon Accelerator", "Protect and Build Your Brand", "Amazon Global Selling", "Become an Affiliate"],
    "Amazon Payment Products": ["Amazon Pay", "Amazon Pay for Business", "Amazon Credit Card", "Amazon Pay Later", "EMI Network"],
    "Let Us Help You": ["COVID-19 & Amazon", "Your Account", "Returns Centre", "100% Purchase Protection", "Amazon App", "Help"],
  };

  return (
    <footer className="footer">
      <button className="footer-top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        Back to top
      </button>
      <div className="footer-links">
        <div className="container">
          <div className="footer-grid">
            {Object.entries(links).map(([heading, items]) => (
              <div key={heading} className="footer-col">
                <h4 className="footer-heading">{heading}</h4>
                <ul>
                  {items.map((item) => (
                    <li key={item}><a href="#" className="footer-link">{item}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <div className="footer-logo">
            <span style={{ color: "white", fontWeight: "bold", fontSize: "22px" }}>amazon</span>
            <span style={{ color: "#FF9900", fontWeight: "bold" }}>.in</span>
          </div>
          <div className="footer-flags">
            <span>🌐</span> <select className="footer-lang"><option>English</option><option>Hindi</option></select>
            <span>🇮🇳</span> <span>India</span>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <p>© 1996-2025, Amazon.com, Inc. or its affiliates | Clone built for educational purposes</p>
      </div>
    </footer>
  );
}