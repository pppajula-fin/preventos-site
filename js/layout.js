/* js/layout.js — injects shared nav and footer into every page */

function injectNav(activePage) {
  const pages = [
    { href: 'index.html',   label: 'Home' },
    { href: 'index.html#why',      label: 'Benefits' },
    { href: 'index.html#services', label: 'Services' },
    { href: 'blog.html',    label: 'Blog' },
    { href: 'index.html#references', label: 'References' },
    { href: 'index.html#about',    label: 'About us' },
    { href: 'index.html#contact',  label: 'Contact' },
  ];

  const links = pages.map(p =>
    `<li><a href="${p.href}" ${p.label === activePage ? 'class="active"' : ''}>${p.label}</a></li>`
  ).join('');

  document.getElementById('site-nav').innerHTML = `
    <a href="index.html" class="nav-logo">
      <img src="https://static.wixstatic.com/media/6a523f_c969e91d13fe4bf1b0d5fd2daaa0f430~mv2.jpg" alt="Preventos Informatics">
    </a>
    <ul class="nav-links">${links}</ul>
    <a href="mailto:info@preventos.fi" class="nav-cta">Request a demo</a>`;
}

function injectFooter() {
  document.getElementById('site-footer').innerHTML = `
    <div class="footer-inner">
      <div class="footer-logo">
        <img src="https://static.wixstatic.com/media/6a523f_c969e91d13fe4bf1b0d5fd2daaa0f430~mv2.jpg" alt="Preventos Informatics">
        <p class="footer-tagline">Real-time IoT monitoring for water and infrastructure networks. Finland.</p>
      </div>
      <div class="footer-nav-group">
        <h5>Services</h5>
        <ul>
          <li><a href="index.html#services">Water networks</a></li>
          <li><a href="index.html#services">Sewer systems</a></li>
          <li><a href="index.html#services">Stormwater</a></li>
          <li><a href="index.html#services">District heating</a></li>
          <li><a href="index.html#services">Maintenance &amp; support</a></li>
        </ul>
      </div>
      <div class="footer-nav-group">
        <h5>Company</h5>
        <ul>
          <li><a href="index.html#about">About us</a></li>
          <li><a href="index.html#references">References</a></li>
          <li><a href="blog.html">Blog</a></li>
          <li><a href="index.html#contact">Contact</a></li>
        </ul>
      </div>
      <div class="footer-nav-group">
        <h5>Contact</h5>
        <ul>
          <li><a href="mailto:info@preventos.fi">info@preventos.fi</a></li>
          <li><a href="tel:+358457870296">+358 45 78702969</a></li>
          <li><a href="https://www.linkedin.com/company/preventos" target="_blank">LinkedIn</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-copy">© 2025 Preventos Informatics Oy. All rights reserved.</p>
      <div class="footer-contact">
        <a href="https://www.preventos.fi">www.preventos.fi</a>
      </div>
    </div>`;
}
