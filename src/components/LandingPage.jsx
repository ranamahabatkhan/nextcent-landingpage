import React from "react";

const LandingPage = () => {
  const img = (name) => `/images/${name}`;

  return (
    <div style={{ fontFamily: "Inter, Arial, sans-serif", background: "#F7FAFC", color: "#263238" }}>
      {/* Header */}
      <header style={{ background: "#fff", padding: 20, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.03)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <img src={img("logo.jpg")} alt="site logo" style={{ width: 48, height: 32, objectFit: "contain" }} />
          <strong style={{ fontSize: 20 }}>Nextcent</strong>
        </div>
        <nav style={{ display: "flex", gap: 22 }}>
          <a href="#/home">Home</a>
          <a href="#/features">Features</a>
          <a href="#/community">Community</a>
          <a href="#/blog">Blog</a>
          <a href="#/pricing">Pricing</a>
        </nav>
        <button onClick={() => (window.location.hash = '#/register')} style={{ background: "#34A853", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 6, fontWeight: 600 }}>Register Now →</button>
      </header>

      {/* Hero */}
      <section style={{ padding: '56px 48px', background: '#F7FAFC' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: 1, paddingRight: 40 }}>
            <h1 style={{ fontSize: 96, margin: 0, lineHeight: 0.95, color: '#263238' }}>
              Lessons and insights
              <div style={{ color: '#34A853' }}>from 8 years</div>
            </h1>
            <p style={{ color: '#6B7280', fontSize: 18, marginTop: 18 }}>Where to grow your business as a photographer: site or social media?</p>
            <button onClick={() => (window.location.hash = '#/register')} style={{ marginTop: 28, background: '#34A853', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: 8 }}>Register</button>
          </div>

          <div style={{ width: 420, flex: '0 0 420px' }}>
            <img src={img('register.jpg')} alt='hero-illustration' style={{ width: '100%', borderRadius: 8 }} />
          </div>
        </div>
      </section>

      {/* Client detail cards (Membership / National / Clubs) */}
      <section style={{ padding: "56px 48px", background: "#F7FAFC", textAlign: "center" }}>
        <h2 style={{ fontSize: 32, marginBottom: 8 }}>Manage your entire community<br/>in a single system</h2>
        <p style={{ color: "#6B7280", marginBottom: 32 }}>Who is Nextcent suitable for?</p>

        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 24, justifyContent: "space-between", alignItems: "stretch", flexWrap: "wrap" }}>
          {[
            { title: 'Membership Organisations', text: 'Our membership management software provides full automation of membership renewals and payments', icon: 'membership-organization.jpg' },
            { title: 'National Associations', text: 'Our membership management software provides full automation of membership renewals and payments', icon: 'national-association.jpg' },
            { title: 'Clubs And Groups', text: 'Our membership management software provides full automation of membership renewals and payments', icon: 'clubs-and-groups.jpg' }
          ].map((card, idx) => (
            <div key={idx} style={{ flex: '1 1 320px', background: '#fff', borderRadius: 12, padding: 32, boxShadow: '0 8px 24px rgba(16,24,40,0.06)', textAlign: 'center' }}>
              <div style={{ width: 56, height: 56, margin: '0 auto 16px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(76,175,80,0.06)', borderRadius: 12 }}>
                <img src={img(`icons/${card.icon}`)} alt={card.title} style={{ width: 36, height: 36, objectFit: 'contain' }} />
              </div>
              <h3 style={{ fontSize: 22, margin: '8px 0 12px 0' }}>{card.title}</h3>
              <p style={{ color: '#6B7280' }}>{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Clients Section */}
      <section style={{ padding: "48px", background: "#fff", textAlign: "center" }}>
        <h2 style={{ fontSize: 36, margin: 0 }}>Our Clients</h2>
        <p style={{ color: "#6B7280", marginTop: 8 }}>We have been working with some Fortune 500+ clients</p>

        <div style={{ maxWidth: 1100, margin: "32px auto 0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          {[1,2,3,4,5,6,7].map(i => (
            <div key={i} style={{ flex: "1 1 120px", display: "flex", justifyContent: "center", alignItems: "center", padding: 12 }}>
              <img src={img(`clients/c${i}.jpg`)} alt={`client ${i}`} style={{ maxHeight: 64, maxWidth: 160, objectFit: "contain", filter: "grayscale(100%)", opacity: 0.95 }} />
            </div>
          ))}
        </div>
      </section>

      {/* Pixelgrade Section (image left, text right) */}
      <section style={{ padding: "64px 48px", display: 'flex', alignItems: 'center', gap: 48 }}>
        <div style={{ flex: '0 0 420px' }}>
          <img src={img('pixelgrade.jpg')} alt="Pixelgrade" style={{ width: '100%', borderRadius: 8 }} />
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>The unseen of spending three years at Pixelgrade</h2>
          <p style={{ color: '#6B7280', marginBottom: 24 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.
          </p>
          <button style={{ background: '#34A853', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 6 }}>Learn More</button>
        </div>
      </section>

      {/* Design Your Site Section (image right, text left) */}
      <section style={{ padding: '64px 48px', display: 'flex', alignItems: 'center', gap: 48, background: '#fff' }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 28, marginBottom: 16 }}>How to design your site footer like we did</h2>
          <p style={{ color: '#6B7280', marginBottom: 24 }}>
            Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.
          </p>
          <button style={{ background: '#34A853', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: 6 }}>Learn More</button>
        </div>
        <div style={{ flex: '0 0 420px' }}>
          <img src={img('design-your-site.jpg')} alt="Design your site" style={{ width: '100%', borderRadius: 8 }} />
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ background: '#F1F5F9', padding: '48px 48px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 420px' }}>
            <h2 style={{ fontSize: 36, margin: 0 }}>Helping a local<br/><span style={{ color: '#34A853' }}>business reinvent itself</span></h2>
            <p style={{ color: '#6B7280', marginTop: 12 }}>We reached here with our hard work and dedication</p>
          </div>
          <div style={{ flex: '1 1 420px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={img('icons/membership-organization.jpg')} alt="members" style={{ width: 48, height: 48, objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#263238' }}>2,245,341</div>
                <div style={{ color: '#6B7280' }}>Members</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={img('icons/clubs-and-groups.jpg')} alt="clubs" style={{ width: 48, height: 48, objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#263238' }}>46,328</div>
                <div style={{ color: '#6B7280' }}>Clubs</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={img('icons/event-bookings.svg')} alt="events" style={{ width: 48, height: 48, objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#263238' }}>828,867</div>
                <div style={{ color: '#6B7280' }}>Event Bookings</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={img('icons/payments.svg')} alt="payments" style={{ width: 48, height: 48, objectFit: 'contain' }} />
              <div>
                <div style={{ fontSize: 20, fontWeight: 700, color: '#263238' }}>1,926,436</div>
                <div style={{ color: '#6B7280' }}>Payments</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section style={{ background: '#fff', padding: '56px 48px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 36 }}>Caring is the new marketing</h2>
        <p style={{ color: '#6B7280', maxWidth: 900, margin: '12px auto 32px auto' }}>The Nextcent blog is the best place to read about the latest membership insights, trends and more...</p>

        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[{img: 'blog/safeguarding.jpg', title: 'Creating Streamlined Safeguarding Processes with OneRen'}, {img: 'blog/streamedline.jpg', title: 'What are your safeguarding responsibilities and how can you manage them?'}, {img: 'blog/revamping.jpg', title: 'Revamping the Membership Model with Triathlon Australia'}].map((b, idx) => (
            <div key={idx} style={{ width: 320, borderRadius: 12, overflow: 'hidden', boxShadow: '0 8px 24px rgba(16,24,40,0.06)', position: 'relative' }}>
              <img src={img(b.img)} alt={b.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
              <div style={{ position: 'absolute', left: 24, right: 24, bottom: -28 }}>
                <div style={{ background: '#fff', padding: 24, borderRadius: 8, boxShadow: '0 8px 20px rgba(16,24,40,0.06)', textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, fontSize: 18, color: '#263238', marginBottom: 12 }}>{b.title}</div>
                  <a href="#" style={{ color: '#34A853', fontWeight: 700 }}>Readmore →</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA + Footer */}
      <section style={{ background: "#F1F5F9", padding: "56px 48px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36 }}>Pellentesque suscipit<br />fringilla libero eu.</h2>
        <button style={{ marginTop: 20, background: "#34A853", color: "#fff", padding: "12px 24px", border: "none", borderRadius: 6 }}>Get a Demo →</button>
      </section>

      <footer style={{ background: '#263238', color: '#fff', padding: '48px 64px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', gap: 40, alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img src={img('logo.svg')} alt='logo' style={{ width: 56, height: 24 }} />
              <strong style={{ fontSize: 20 }}>Nexcent</strong>
            </div>
            <p style={{ color: '#cfd8dc', marginTop: 12 }}>Copyright © 2020 Landify UI Kit. All rights reserved</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
              {['facebook','twitter','instagram','linkedin'].map((s, i) => (
                <div key={i} style={{ width: 44, height: 44, borderRadius: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.06)' }}>
                  <div style={{ width: 18, height: 18, borderRadius: 18, background: 'rgba(255,255,255,0.12)' }} />
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div>
              <div style={{ fontWeight: 700, letterSpacing: 2, fontSize: 18, marginBottom: 12 }}>Company</div>
              <div style={{ color: '#fff', opacity: 0.9 }}>About us</div>
              <div style={{ color: '#fff', opacity: 0.9, marginTop: 8 }}>Blog</div>
              <div style={{ color: '#fff', opacity: 0.9, marginTop: 8 }}>Contact us</div>
              <div style={{ color: '#fff', opacity: 0.9, marginTop: 8 }}>Pricing</div>
              <div style={{ color: '#fff', opacity: 0.9, marginTop: 8 }}>Testimonials</div>
            </div>
            <div>
              <div style={{ fontWeight: 700, letterSpacing: 2, fontSize: 18, marginBottom: 12 }}>Support</div>
              <div style={{ color: '#fff', opacity: 0.9 }}>Help center</div>
              <div style={{ color: '#fff', opacity: 0.9, marginTop: 8 }}>Terms of service</div>
              <div style={{ color: '#fff', opacity: 0.9, marginTop: 8 }}>Legal</div>
              <div style={{ color: '#fff', opacity: 0.9, marginTop: 8 }}>Privacy policy</div>
              <div style={{ color: '#fff', opacity: 0.9, marginTop: 8 }}>Status</div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ fontWeight: 700, letterSpacing: 2, fontSize: 18, marginBottom: 12 }}>Stay up to date</div>
            <div style={{ background: 'rgba(255,255,255,0.06)', padding: 12, borderRadius: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
              <input placeholder='you@example.com' style={{ padding: 12, borderRadius: 6, border: 'none', width: 280 }} />
              <button style={{ background: 'transparent', border: 'none', color: '#fff' }}>✈️</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;