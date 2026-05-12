const navbar = document.getElementById('navbar');

if (navbar) {
  navbar.innerHTML = `
    <img src="IMAGES/logo.png" alt="Nextag Logo" class="logo" />
    <div class="menu-toggle" id="mobile-menu">
      <i class="fa-solid fa-bars"></i>
    </div>
    <ul class="links" id="nav-links">
      <li><a href="index.html">Home</a></li>
      <li class="dropdown"><a href="#">Categories <i class="fa-solid fa-chevron-down" style="font-size: 12px;"></i></a>
        <ul class="dropdown_menu">
          <li><a href="men.html">Men's Collection</a></li>
          <li><a href="women.html">Women's Collection</a></li>
        </ul>
      </li>
      <li><a href="about.html">About Us</a></li>
      <li><a href="contact.html">Contact Us</a></li>
    </ul>
    <div class="search">
      <input type="search" id="search" placeholder="Search...">
      <button id="btn"><i class="fa-solid fa-magnifying-glass"></i></button>
    </div>
  `;

  const menuToggle = document.getElementById('mobile-menu');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  const input = document.getElementById('search');
  const btn = document.getElementById('btn');

  btn.addEventListener('click', () => {
    const user = input.value.trim().toLowerCase();
    if (user === 'men') {
      window.location.href = 'men.html';
    } else if (user === 'women') {
      window.location.href = 'women.html';
    }
  });
  input.value = '';
}

const foot = document.getElementById('foot');

if (foot) {
  foot.innerHTML = `
  <div class="footer-container">
    <div class="footer-box">
      <img src="IMAGES/logo.png" width="100px" height="auto" alt="Nextag Logo" style="filter: brightness(0) invert(1) sepia(1) saturate(5) hue-rotate(15deg) brightness(1.2);">
      <p style="margin-top: 15px;">Timeless purses & wallets for everyday style. Crafted with elegance and sophistication.</p>
    </div>
    <div class="footer-box">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="index.html"><i class="fa-solid fa-house"></i> Home</a></li>
        <li><a href="#"><i class="fa-solid fa-shop"></i> Shop All</a></li>
        <li><a href="men.html"><i class="fa-solid fa-person"></i> Men's</a></li>
        <li><a href="women.html"><i class="fa-solid fa-person-dress"></i> Women's</a></li>
      </ul>
    </div>
    <div class="footer-box">
      <h3>Customer Care</h3>
      <ul>
        <li><a href="contact.html"><i class="fa-solid fa-envelope"></i> Contact Us</a></li>
        <li><a href="#"><i class="fa-solid fa-rotate-left"></i> Return Policy</a></li>
        <li><a href="#"><i class="fa-solid fa-circle-question"></i> FAQs</a></li>
      </ul>
    </div>
    <div class="footer-box">
      <h3>Follow Us</h3>
      <ul>
        <li><a href="#"><i class="fa-brands fa-instagram"></i> Instagram</a></li>
        <li><a href="#"><i class="fa-brands fa-facebook"></i> Facebook</a></li>
        <li><a href="#"><i class="fa-brands fa-pinterest"></i> Pinterest</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2026 Nextag. All Rights Reserved.</p>
  </div>
  `;
}