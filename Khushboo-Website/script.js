let selectedPkgIndex = 0;

window.onload = function () {
  document.getElementById("nav-brand").innerText = siteData.brandName;
  document.getElementById("nav-city").innerText = "MAKEUP ARTIST • " + siteData.city;
  document.getElementById("hero-title").innerText = siteData.brandName;
  document.getElementById("hero-quote").innerText = siteData.heroQuote;
  document.getElementById("hero-tagline").innerText = siteData.tagline;
  document.getElementById("hero-portrait").src = siteData.heroImage;
  document.getElementById("insta-profile-btn").href = "https://instagram.com/" + siteData.instagramHandle + "/";
  document.getElementById("footer-text").innerText = siteData.brandName + " • Luxury Bridal & Party Makeup Atelier in " + siteData.city;

  document.getElementById("img-before").src = siteData.beforeImage;
  document.getElementById("img-after").src = siteData.afterImage;

  renderPillars();
  renderPortfolio("all");
  renderReels();
  loadLiveReviews();
  renderPackages();
  renderFaqs();
};
const REVIEW_API_URL = "https://script.google.com/macros/s/AKfycbwaayNUGKClOr5aYEw_grhWxrUYpa3KsXTRwArIFtNojyCgU8X7Cbt4DoGjcaulN7ag/exec";

async function loadLiveReviews() {
  const container = document.getElementById("reviews-container");
  if (!container) return;

  let allReviews = siteData.reviews ? [...siteData.reviews] : [];

  if (REVIEW_API_URL.startsWith("http")) {
    try {
      const res = await fetch(REVIEW_API_URL);
      const liveData = await res.json();
      allReviews = [...liveData.reverse(), ...allReviews];
    } catch (err) {
      console.log("Loaded local reviews");
    }
  }

  let html = "";
  for (let i = 0; i < allReviews.length; i++) {
    const rev = allReviews[i];
    const stars = "★".repeat(rev.rating || 5);
    html += '<div class="review-card">' +
              '<div class="stars">' + stars + ' ' + (rev.rating || 5) + '.0</div>' +
              '<p class="review-text">“' + rev.text + '”</p>' +
              '<div class="review-author">' + rev.name + '</div>' +
              '<div class="review-event">' + rev.event + '</div>' +
            '</div>';
  }
  container.innerHTML = html;
}

async function submitClientReview(e) {
  e.preventDefault();
  const btn = document.getElementById("rev-submit-btn");
  btn.innerText = "Posting...";
  btn.disabled = true;

  const newReview = {
    name: document.getElementById("rev-name").value.trim(),
    event: document.getElementById("rev-event").value,
    rating: Number(document.getElementById("rev-rating").value),
    text: document.getElementById("rev-text").value.trim()
  };

  if (REVIEW_API_URL.startsWith("http")) {
    await fetch(REVIEW_API_URL, {
      method: "POST",
      body: JSON.stringify(newReview)
    });
  }

  if (!siteData.reviews) siteData.reviews = [];
  siteData.reviews.unshift(newReview);
  loadLiveReviews();

  document.getElementById("review-form").reset();
  document.getElementById("rev-status").style.display = "block";
  btn.innerText = "✦ Post My Review";
  btn.disabled = false;
}
// Before/After Slider (Cleanly masks both sides)
document.getElementById("slider-range").addEventListener("input", function (e) {
  const val = e.target.value;
  document.getElementById("before-wrapper").style.clipPath = "inset(0 " + (100 - val) + "% 0 0)";
  document.getElementById("after-wrapper").style.clipPath = "inset(0 0 0 " + val + "%)";
  document.getElementById("slider-line").style.left = val + "%";
});

// 2. Render Pillars
function renderPillars() {
  const container = document.getElementById("pillars-container");
  let html = "";
  for (let i = 0; i < siteData.pillars.length; i++) {
    const p = siteData.pillars[i];
    html += '<div class="pillar-card">' +
              '<div class="pillar-icon">' + p.icon + '</div>' +
              '<h4>' + p.title + '</h4>' +
              '<p>' + p.desc + '</p>' +
            '</div>';
  }
  container.innerHTML = html;
}

// 3. Render Portfolio
function renderPortfolio(category) {
  const container = document.getElementById("portfolio-container");
  let html = "";
  for (let i = 0; i < siteData.portfolio.length; i++) {
    const item = siteData.portfolio[i];
    if (category === "all" || item.category === category) {
      html += '<div class="port-card">' +
                '<img src="' + item.img + '" alt="' + item.title + '" />' +
                '<div class="port-label">' + item.title + '</div>' +
              '</div>';
    }
  }
  container.innerHTML = html;
}

function filterPortfolio(category, btn) {
  const buttons = document.querySelectorAll(".filter-btn");
  for (let i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  btn.classList.add("active");
  renderPortfolio(category);
}

// 5. Render Reels
function renderReels() {
  const container = document.getElementById("reels-container");
  const instaUrl = "https://instagram.com" + siteData.instagramHandle + "/";
  let html = "";
  for (let i = 0; i < siteData.reels.length; i++) {
    const r = siteData.reels[i];
    html += '<a href="' + instaUrl + '" target="_blank" class="reel-card">' +
              '<img src="' + r.img + '" alt="' + r.title + '" />' +
              '<span class="reel-tag">✦ ' + r.tag + '</span>' +
              '<div class="reel-play">▶</div>' +
              '<div class="reel-title">' + r.title + '</div>' +
            '</a>';
  }
  container.innerHTML = html;
}

// 6. Render Reviews
function renderReviews() {
  const container = document.getElementById("reviews-container");
  let html = "";
  for (let i = 0; i < siteData.reviews.length; i++) {
    const rev = siteData.reviews[i];
    html += '<div class="review-card">' +
              '<div class="stars">★★★★★ 5.0</div>' +
              '<p class="review-text">' + rev.text + '</p>' +
              '<div class="review-author">' + rev.name + '</div>' +
              '<div class="review-event">' + rev.event + '</div>' +
            '</div>';
  }
  container.innerHTML = html;
}

// 7. Render Pricing Cards
function renderPackages() {
  const container = document.getElementById("packages-container");
  let html = "";
  for (let i = 0; i < siteData.packages.length; i++) {
    const pkg = siteData.packages[i];
    const activeClass = (i === selectedPkgIndex) ? "active" : "";
    html += '<div onclick="selectPackage(' + i + ')" class="pkg-item ' + activeClass + '">' +
              '<div>' +
                '<span class="pkg-badge">' + pkg.badge + '</span>' +
                '<div class="pkg-name">' + pkg.name + '</div>' +
                '<div class="pkg-sub">' + pkg.subtitle + '</div>' +
                '<div class="pkg-price-row">' +
                  '<span class="pkg-price">₹' + pkg.price + '</span>' +
                  '<span class="pkg-duration">⏱ ' + pkg.duration + '</span>' +
                '</div>' +
                '<p class="pkg-desc">' + pkg.desc + '</p>' +
              '</div>' +
              '<div class="pkg-loc">📍 ' + siteData.city + ' Doorstep Vanity</div>' +
            '</div>';
  }
  container.innerHTML = html;
}

function selectPackage(idx) {
  selectedPkgIndex = idx;
  renderPackages();
}

// Direct Instagram DM Copy & Open
function bookOnInstagram() {
  const pkg = siteData.packages[selectedPkgIndex];
  const dateVal = document.getElementById("event-date").value || "Abhi decide nahi hui hai";

  const message = "Hello " + siteData.brandName + "! Mujhe Siwan mein makeup booking ki inquiry karni hai:\n\n" +
                  "✨ Package: " + pkg.name + " (₹" + pkg.price + ")\n" +
                  "📅 Event Date: " + dateVal + "\n\n" +
                  "Kya aapki date available hai?";

  navigator.clipboard.writeText(message).then(function () {
    document.getElementById("copy-status").style.display = "block";
  });

  setTimeout(function () {
    window.open("https://ig.me" + siteData.instagramHandle, "_blank");
  }, 600);
}

// 8. Render FAQs
function renderFaqs() {
  const container = document.getElementById("faq-container");
  let html = "";
  for (let i = 0; i < siteData.faqs.length; i++) {
    const faq = siteData.faqs[i];
    html += '<details>' +
              '<summary>' + faq.q + '</summary>' +
              '<p>' + faq.a + '</p>' +
            '</details>';
  }
  container.innerHTML = html;
}
renderFaqs();