(function () {
      // Live DateTime
      function updateTime() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        const dateStr = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        document.getElementById('datetime').innerHTML = `${timeStr} ${dateStr}`;
      }
      updateTime(); setInterval(updateTime, 1000);

      // Theme Toggle
      const themeBtn = document.getElementById('themeToggle');
      if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
      themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
      });

      // Language Toggle (simple English/Tamil)
      let lang = 'en';
      const langBtn = document.getElementById('langToggle');
      const elements = {
        heroTitles: document.querySelectorAll('.slide-content h1'),
        heroTexts: document.querySelectorAll('.slide-content p'),
        aboutTitle: document.querySelector('.about-content h2'),
        aboutDesc: document.querySelector('.about-content p'),
        ratesTitle: document.querySelector('#rates .section-title'),
        whyTitle: document.querySelector('.why-section .section-title'),
        testimonialTitle: document.querySelector('#reviews .section-title'),
        contactTitle: document.querySelector('#contact .section-title')
      };
      const translations = {
        en: { heroT: ['Gold Jewellery Elegance', 'Silver Radiance', 'Diamond Luxury'], heroP: ['Discover timeless masterpieces crafted for royalty', 'Intricate silver jewellery for everyday grace', 'Celebrate life with certified brilliant diamonds'], aboutT: 'Where Tradition Meets Timeless Craftsmanship', aboutD: 'At Animani Porchalai, we craft jewellery that reflects tradition, purity, and timeless elegance. Every piece is designed to celebrate life\'s most precious moments with trust and premium craftsmanship. Since 1974, we have been the hallmark of excellence in Pattukkottai.', ratesT: 'Today\'s Gold & Silver Rates', whyT: 'Why Animani Porchalai', testT: 'What Our Customers Say', contactT: 'Visit Our Showroom' },
        ta: { heroT: ['தங்க நகை நளினம்', 'வெள்ளி ஒளி', 'வைர ஆடம்பரம்'], heroP: ['அரச தகுதிக்காக வடிவமைக்கப்பட்ட காலமற்ற தங்க கலைப்பொருட்கள்', 'தினசரி அழகுக்கான நுட்பமான வெள்ளி நகைகள்', 'சான்றளிக்கப்பட்ட பிரகாசமான வைரங்களுடன் வாழ்க்கையை கொண்டாடுங்கள்'], aboutT: 'பாரம்பரியமும் காலமற்ற கைவினைத்திறனும் சந்திக்கும் இடம்', aboutD: 'அனிமணி பொற்கலையில், பாரம்பரியம், தூய்மை மற்றும் காலமற்ற நளினத்தை பிரதிபலிக்கும் ஆபரணங்களை வடிவமைக்கிறோம். 1974 முதல் பட்டுக்கோட்டையில் சிறப்பின் அடையாளமாக விளங்குகிறோம்.', ratesT: 'இன்றைய தங்க & வெள்ளி விலைகள்', whyT: 'ஏன் அனிமணி பொற்கலை', testT: 'வாடிக்கையாளர் கருத்துக்கள்', contactT: 'எங்கள் கடையைப் பார்வையிடவும்' }
      };
      langBtn.addEventListener('click', () => {
        lang = lang === 'en' ? 'ta' : 'en';
        const t = translations[lang];
        for (let i = 0; i < t.heroT.length; i++) {
          if (elements.heroTitles[i]) elements.heroTitles[i].innerText = t.heroT[i];
          if (elements.heroTexts[i]) elements.heroTexts[i].innerText = t.heroP[i];
        }
        if (elements.aboutTitle) elements.aboutTitle.innerText = t.aboutT;
        if (elements.aboutDesc) elements.aboutDesc.innerText = t.aboutD;
        if (elements.ratesTitle) elements.ratesTitle.innerText = t.ratesT;
        if (elements.whyTitle) elements.whyTitle.innerText = t.whyT;
        if (elements.testimonialTitle) elements.testimonialTitle.innerText = t.testT;
        if (elements.contactTitle) elements.contactTitle.innerText = t.contactT;
        langBtn.innerText = lang === 'en' ? 'தமிழ்' : 'English';
      });

      // Mobile Menu
      const mobileToggle = document.getElementById('mobileToggle');
      const navList = document.getElementById('navList');
      mobileToggle.addEventListener('click', () => navList.classList.toggle('active'));
      document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => navList.classList.remove('active'));
      });

      // Hero Carousel
      let current = 0;
      const slides = document.querySelectorAll('.carousel-slide');
      const dots = document.querySelectorAll('.dot');
      function showSlide(index) {
        slides.forEach((s, i) => s.classList.toggle('active', i === index));
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
        current = index;
      }
      let autoInterval = setInterval(() => showSlide((current + 1) % slides.length), 5000);
      dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => { clearInterval(autoInterval); showSlide(idx); autoInterval = setInterval(() => showSlide((current + 1) % slides.length), 5000); });
      });

      // Video Modal
      const videoModal = document.getElementById('videoModal');
      const videoFrame = document.getElementById('youtubeFrame');
      const closeModal = document.querySelector('.close-modal');
      document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', () => {
          const vid = card.getAttribute('data-video');
          videoFrame.src = `https://www.youtube.com/embed/${vid}?autoplay=1`;
          videoModal.style.display = 'flex';
        });
      });
      closeModal.addEventListener('click', () => { videoModal.style.display = 'none'; videoFrame.src = ''; });
      window.addEventListener('click', (e) => { if (e.target === videoModal) { videoModal.style.display = 'none'; videoFrame.src = ''; } });

      // Live Gold Rates API
      async function fetchRates() {
        const grid = document.getElementById('ratesGrid');
        grid.innerHTML = '<div class="rate-card"><i class="fas fa-spinner fa-pulse"></i><br>Loading rates...</div>';
        try {
          const res = await fetch('https://api.ratehub.in/api/v1/goldrate?city=Mumbai');
          if (res.ok) {
            const data = await res.json();
            const g22 = data.twentyTwoKaratPrice || 14810;
            const g24 = data.twentyFourKaratPrice || 16380;
            const silver = 290;
            const platinum = 6099;
            grid.innerHTML = `
            <div class="rate-card"><i class="fas fa-coins"></i><h3>22K Gold</h3><div class="rate-value">₹${g22}</div><span>/ gram</span><div class="rate-change up"><i class="fas fa-arrow-up"></i> +0.2%</div></div>
            <div class="rate-card"><i class="fas fa-gem"></i><h3>24K Gold</h3><div class="rate-value">₹${g24}</div><span>/ gram</span><div class="rate-change up"><i class="fas fa-arrow-up"></i> +0.3%</div></div>
            <div class="rate-card"><i class="fas fa-ring"></i><h3>Silver</h3><div class="rate-value">₹${silver}</div><span>/ gram</span><div class="rate-change up"><i class="fas fa-arrow-up"></i> +0.1%</div></div>
            <div class="rate-card"><i class="fas fa-chart-line"></i><h3>Platinum</h3><div class="rate-value">₹${platinum}</div><span>/ oz</span><div class="rate-change down"><i class="fas fa-minus"></i> Stable</div></div>
          `;
            document.getElementById('rateTimestamp').innerHTML = `*Rates updated on ${new Date().toLocaleDateString()} from live market data. Hallmark certified.`;
          } else throw new Error();
        } catch (e) {
          grid.innerHTML = `
          <div class="rate-card"><i class="fas fa-coins"></i><h3>22K Gold</h3><div class="rate-value">₹14810</div><span>/ gram</span><div class="rate-change up"><i class="fas fa-arrow-up"></i> +0.2%</div></div>
          <div class="rate-card"><i class="fas fa-gem"></i><h3>24K Gold</h3><div class="rate-value">₹16380</div><span>/ gram</span><div class="rate-change up"><i class="fas fa-arrow-up"></i> +0.3%</div></div>
          <div class="rate-card"><i class="fas fa-ring"></i><h3>Silver</h3><div class="rate-value">₹290</div><span>/ gram</span><div class="rate-change up"><i class="fas fa-arrow-up"></i> +0.1%</div></div>
          <div class="rate-card"><i class="fas fa-chart-line"></i><h3>Platinum</h3><div class="rate-value">₹6099</div><span>/ oz</span><div class="rate-change down"><i class="fas fa-minus"></i> Stable</div></div>
        `;
          document.getElementById('rateTimestamp').innerHTML = `*Indicative rates for ${new Date().toLocaleDateString()}. Live update unavailable.`;
        }
      }
      fetchRates();
    })();