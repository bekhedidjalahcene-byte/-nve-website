<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <meta
    name="description"
    content="New Vision Expo — a space where university clubs, societies and associations connect, share ideas and showcase their impact."
  >

  <meta name="theme-color" content="#080d1a">

  <title>New Vision Expo | Where Communities Meet</title>

  <link rel="icon" href="assets/images/nve-logo.svg" type="image/svg+xml">

  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/reset.css">
  <link rel="stylesheet" href="css/global.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/animations.css">
  <link rel="stylesheet" href="css/responsive.css">

  <script src="js/navigation.js" defer></script>
  <script src="js/main.js" defer></script>
</head>

<body>

  <!-- NAVIGATION -->
  <header class="site-header" id="siteHeader">
    <div class="container navbar">

      <a href="#home" class="brand" aria-label="New Vision Expo home">
        <img src="assets/images/nve-logo.svg" alt="New Vision Expo logo">
        <span>NVE<span class="text-gradient">.</span></span>
      </a>

      <nav class="nav-links" id="navLinks" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#exhibitors">Exhibitors</a>
        <a href="#program">Program</a>
        <a href="#journal">Journal</a>
      </nav>

      <div class="nav-actions">
        <a href="#register" class="btn btn-primary">Register Now</a>

        <button
          class="menu-toggle"
          id="menuToggle"
          aria-label="Open navigation menu"
          aria-expanded="false"
          aria-controls="navLinks"
        >
          ☰
        </button>
      </div>

    </div>
  </header>


  <main>

    <!-- HERO -->
    <section class="hero" id="home">
      <div class="container-wide hero-grid">

        <div class="hero-content">

          <div class="hero-kicker">
            <span class="eyebrow">New Vision Club Presents</span>
          </div>

          <h1>
            Where Communities Meet,
            <span class="text-gradient">Ideas Connect.</span>
          </h1>

          <p class="hero-description">
            A space bringing university clubs, societies and associations
            together to showcase their identities, share their work
            and build meaningful connections.
          </p>

          <div class="hero-actions">
            <a href="#register" class="btn btn-primary">
              Register Now <span aria-hidden="true">↗</span>
            </a>

            <a href="#exhibitors" class="btn btn-secondary">
              Explore Exhibitors
            </a>
          </div>

          <p class="hero-note">
            Discover. Connect. Inspire.
          </p>

        </div>


        <div class="hero-visual" aria-label="NVE organization categories">

          <div class="hero-orbit"></div>

          <div class="hero-cards">

            <article class="hero-category-card">
              <span class="category-number">01</span>

              <div class="category-copy">
                <span>Community & Collaboration</span>
                <h3>Societies & Associations</h3>
              </div>

              <span class="category-arrow" aria-hidden="true">↗</span>
            </article>


            <article class="hero-category-card">
              <span class="category-number">02</span>

              <div class="category-copy">
                <span>Campus & Innovation</span>
                <h3>University Clubs</h3>
              </div>

              <span class="category-arrow" aria-hidden="true">↗</span>
            </article>

          </div>
        </div>

      </div>
    </section>


    <!-- EVENT INFORMATION -->
    <section class="event-info">
      <div class="container">

        <div class="info-bar">

          <div class="info-item">
            <span>Date</span>
            <strong>31 January 2027</strong>
          </div>

          <div class="info-item">
            <span>Location</span>
            <strong>Central Library, Boumerdes</strong>
          </div>

          <div class="info-item">
            <span>Duration</span>
            <strong>One-Day Exhibition</strong>
          </div>

          <div class="info-item">
            <span>Organizer</span>
            <strong>New Vision Club</strong>
          </div>

        </div>

      </div>
    </section>


    <!-- ABOUT -->
    <section class="section" id="about">
      <div class="container about-grid">

        <div class="about-visual reveal">
          <span class="about-visual-mark">NVE</span>
        </div>

        <div class="about-copy reveal">

          <span class="eyebrow">About the Expo</span>

          <h2>
            More Than
            <span class="text-gradient">An Exhibition.</span>
          </h2>

          <p>
            New Vision Expo is a meeting point for student communities
            and organizations. It gives each participant an opportunity
            to present its identity, activities, projects and achievements
            while discovering other initiatives and building connections.
          </p>

          <div class="value-list">

            <div class="value-item">
              <strong>Discover</strong>
              <span>Explore communities and initiatives.</span>
            </div>

            <div class="value-item">
              <strong>Connect</strong>
              <span>Meet people and exchange experiences.</span>
            </div>

            <div class="value-item">
              <strong>Inspire</strong>
              <span>Share ideas and encourage collaboration.</span>
            </div>

          </div>

        </div>

      </div>
    </section>


    <hr class="section-divider">


    <!-- EXHIBITORS -->
    <section class="section" id="exhibitors">
      <div class="container">

        <div class="section-heading reveal">
          <span class="eyebrow">The Exhibition</span>

          <h2>
            Explore the
            <span class="text-gradient">Communities.</span>
          </h2>

          <p>
            Discover the different types of organizations that
            NVE brings together.
          </p>
        </div>


        <!-- Illustrative categories, not confirmed exhibitor listings -->
        <div class="exhibitors-grid">

          <article class="organization-card reveal">
            <div class="organization-icon" aria-hidden="true">⌘</div>
            <h3>University Clubs</h3>
            <p>
              Student-led communities, initiatives and campus activities.
            </p>
          </article>

          <article class="organization-card reveal">
            <div class="organization-icon" aria-hidden="true">◇</div>
            <h3>Associations</h3>
            <p>
              Organizations working on social, educational and community initiatives.
            </p>
          </article>

          <article class="organization-card reveal">
            <div class="organization-icon" aria-hidden="true">✳</div>
            <h3>Innovation & Projects</h3>
            <p>
              Ideas, projects and initiatives presented by participating communities.
            </p>
          </article>

        </div>

        <a href="#register" class="section-link">
          Interested in joining the experience? <span aria-hidden="true">↗</span>
        </a>

      </div>
    </section>


    <!-- PROGRAM -->
    <section class="section" id="program">
      <div class="container">

        <div class="program-panel reveal">

          <div class="program-intro">
            <span class="eyebrow">The Experience</span>

            <h2>
              A Day to
              <span class="text-gradient">Discover & Connect.</span>
            </h2>

            <p>
              The exhibition is at the heart of NVE.
              Visitors will have the opportunity to explore organization
              stands, interact with participants and discover their work.
            </p>
          </div>


          <div class="program-features">

            <article class="program-feature">
              <span class="feature-mark" aria-hidden="true">01</span>
              <div>
                <h3>Exhibition & Discovery</h3>
                <p>Explore participating organizations and their activities.</p>
              </div>
            </article>

            <article class="program-feature">
              <span class="feature-mark" aria-hidden="true">02</span>
              <div>
                <h3>Interactive Activities</h3>
                <p>Take part in visitor-oriented interactive experiences.</p>
              </div>
            </article>

            <article class="program-feature">
              <span class="feature-mark" aria-hidden="true">03</span>
              <div>
                <h3>Networking</h3>
                <p>Meet communities, exchange ideas and build connections.</p>
              </div>
            </article>

          </div>

        </div>

      </div>
    </section>


    <!-- JOURNAL -->
    <section class="section" id="journal">
      <div class="container">

        <div class="section-heading reveal">
          <span class="eyebrow">NVE Journal</span>

          <h2>
            Stories, Updates &
            <span class="text-gradient">Perspectives.</span>
          </h2>

          <p>
            Follow the latest announcements and stories from
            the New Vision Expo community.
          </p>
        </div>


        <div class="journal-grid">

          <article class="journal-card reveal">
            <span class="journal-label">Announcements</span>
            <h3>Updates Coming Soon</h3>
            <p>
              Official NVE announcements and event updates
              will be published here.
            </p>
          </article>

          <article class="journal-card reveal">
            <span class="journal-label">Community</span>
            <h3>Meet the Participants</h3>
            <p>
              Organization spotlights will be added as
              participating exhibitors are confirmed.
            </p>
          </article>

          <article class="journal-card reveal">
            <span class="journal-label">Stories</span>
            <h3>Ideas Worth Sharing</h3>
            <p>
              Stories and highlights from the NVE community
              will appear here.
            </p>
          </article>

        </div>

      </div>
    </section>


    <!-- REGISTRATION CTA -->
    <section class="section" id="register">
      <div class="container">

        <div class="registration-cta reveal">

          <span class="eyebrow">Be Part of NVE</span>

          <h2>
            Your Next Connection
            <span class="text-gradient">Starts Here.</span>
          </h2>

          <p>
            Join us at New Vision Expo and discover the communities,
            ideas and initiatives shaping the student experience.
          </p>

          <a href="pages/registration.html" class="btn btn-primary">
            Visitor Registration <span aria-hidden="true">↗</span>
          </a>

        </div>

      </div>
    </section>

  </main>


  <!-- FOOTER -->
  <footer class="site-footer">
    <div class="container">

      <div class="footer-top">

        <div class="footer-brand">
          <a href="#home" class="brand">
            <img src="assets/images/nve-logo.svg" alt="">
            <span>NVE<span class="text-gradient">.</span></span>
          </a>

          <p>
            Where communities meet and ideas connect.
            Organized by New Vision Club.
          </p>
        </div>


        <nav class="footer-links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#exhibitors">Exhibitors</a>
          <a href="#program">Program</a>
          <a href="#journal">Journal</a>
          <a href="#register">Register</a>
        </nav>

      </div>


      <div class="footer-bottom">
        <span>© 2027 New Vision Expo. All rights reserved.</span>
        <span>Organized by New Vision Club</span>
      </div>

    </div>
  </footer>

</body>
</html>