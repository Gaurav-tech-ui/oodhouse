import './style.css'

const arrow = '<span class="arrow" aria-hidden="true"></span>'

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#top" aria-label="ÖÖD home">ÖÖD<span>®</span></a>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="#houses">Houses</a>
      <a href="#experience">Experiences</a>
      <a href="#partnership">Partnership</a>
      <a href="#journal">Journal</a>
    </nav>
    <a class="header-action" href="#contact">Get a quote ${arrow}</a>
    <button class="menu-toggle" type="button" aria-label="Open navigation"><i></i><i></i></button>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-image" role="img" aria-label="Mirror house floating over a quiet lake"></div>
      <div class="hero-content">
        <p class="eyebrow light">A different kind of space</p>
        <h1 id="hero-title">Adventure by nature.<br>Emotion by design.</h1>
        <div class="hero-links">
          <a href="#houses">View our products ${arrow}</a>
          <a href="#partnership">How ÖÖD partnership works ${arrow}</a>
        </div>
      </div>
      <p class="hero-caption">Designed in Estonia. Built for everywhere.</p>
    </section>

    <section class="intro section-pad" id="houses">
      <div class="intro-heading">
        <p class="eyebrow">The ÖÖD house</p>
        <h2>Timeless design.<br>Unmatched quality.</h2>
      </div>
      <div class="intro-copy">
        <p>With its timeless Nordic design and full steel frame, our ÖÖD Houses are built to stand the test of time.</p>
        <p>They stand firm in any climate and will keep you or your guests comfortably warm in winter thanks to efficient floor heating, and cool in summer with glass that reflects 97% of UV rays.</p>
      </div>
    </section>

    <section class="statement section-pad" id="partnership">
      <div class="statement-copy">
        <p class="eyebrow">For dreamers and doers</p>
        <h2>An investment that creates financial returns, emotional memories and exciting adventures.</h2>
      </div>
      <div class="statement-side">
        <p>With one or multiple ÖÖD Houses you can offer your guests unique, immersive experiences that will have them come back time and time again.</p>
        <p>Whether you already own a hospitality business, want to expand or create something from scratch, ÖÖD provides everything you need to increase your success.</p>
      </div>
    </section>

    <section class="benefits" aria-label="ÖÖD advantages">
      <article><span class="benefit-number">01</span><h3>Best in class</h3><p>ÖÖD Houses show best-in-class performance for nightly rates and occupancy.</p></article>
      <article><span class="benefit-number">02</span><h3>Plug &amp; Play</h3><p>An ÖÖD House can be installed in a day for less downtime and more efficiency.</p></article>
      <article><span class="benefit-number">03</span><h3>Partnership</h3><p>The journey continues after delivery with dedicated customer care.</p></article>
      <article><span class="benefit-number">04</span><h3>Stay ÖÖD</h3><p>Increase your reach by using our exclusive booking platform.</p></article>
    </section>

    <section class="feature-image lake-house" role="img" aria-label="A glass cabin in wild nature">
      <a class="round-link" href="#contact" aria-label="Start earning with ÖÖD Houses">${arrow}</a>
      <div class="image-label"><span>Start earning with</span><strong>ÖÖD Houses</strong></div>
    </section>

    <section class="destinations section-pad" id="experience">
      <div class="destinations-intro">
        <p class="eyebrow">ÖÖD stays</p>
        <h2>Maximum experience,<br>meaningful success.</h2>
        <p>Here are just some of the many ÖÖD experiences where guests start their adventures. From Iceland's volcanoes to Italy's mountains, ÖÖD Houses create new business opportunities in hospitality.</p>
      </div>
      <div class="stay-card">
        <div class="stay-photo" role="img" aria-label="ÖÖD house looking over the sea"></div>
        <div class="stay-details"><div><span>Tustna, Norway</span><strong>Grautaneset</strong></div><div><span>From €518 / night</span><strong>Signature House</strong></div></div>
        <div class="slider-controls"><button aria-label="Previous stay">←</button><button aria-label="Next stay">→</button></div>
      </div>
    </section>

    <section class="stay-banner">
      <div class="stay-banner-image" role="img" aria-label="Bedroom within a mirror house"></div>
      <div class="stay-banner-content">
        <p class="eyebrow">Go somewhere new</p>
        <h2>Stay adventurous.<br>Stay ÖÖD.</h2>
        <p>You want to have a genuine ÖÖD experience? There are ÖÖD Stays all over the world serving as starting points for adventure, nature and memorable experiences while providing premium comfort.</p>
        <a class="text-link" href="#experience">Explore our stays ${arrow}</a>
      </div>
    </section>

    <section class="contact" id="contact">
      <p class="eyebrow">Interested?</p>
      <h2>Take the next step</h2>
      <div class="contact-grid">
        <a href="#houses">View our products ${arrow}</a>
        <a href="#partnership">How ÖÖD partnership works ${arrow}</a>
        <a href="mailto:hello@oodhouse.com">Get a quote ${arrow}</a>
      </div>
    </section>
  </main>

  <footer class="footer" id="journal">
    <div class="footer-top"><a class="brand" href="#top">ÖÖD<span>®</span></a><p>More than a building.<br>A window into nature.</p></div>
    <div class="footer-links"><div><b>Products</b><a href="#houses">ÖÖD Houses</a><a href="#houses">ÖÖD Offices</a><a href="#houses">ÖÖD Saunas</a></div><div><b>ÖÖD Company</b><a href="#experience">References</a><a href="#partnership">Partnership</a><a href="#journal">What's new?</a></div><div><b>Need help?</b><a href="#contact">FAQ</a><a href="#contact">Contacts</a><a href="#contact">For press</a></div><div class="newsletter"><b>Subscribe to our newsletter</b><form><input type="email" placeholder="Your email address" aria-label="Email address"><button aria-label="Subscribe">${arrow}</button></form><small>By subscribing, you agree to our privacy policy.</small></div></div>
    <div class="footer-bottom"><span>© ÖÖD OÜ. All rights reserved.</span><span>Terms of service &nbsp; Privacy policy</span><span>Instagram &nbsp; LinkedIn</span></div>
  </footer>
`
