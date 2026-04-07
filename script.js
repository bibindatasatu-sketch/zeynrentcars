const fleetData = [
  {
    name: 'Toyota Avanza',
    transmisi: 'Manual',
    price: 'Rp 450.000 / hari',
    features: 'AC, 7 penumpang, nyaman keluarga',
    label: 'Best Seller',
    image: 'avanza.jpg',
  },
  {
    name: 'Toyota Innova',
    transmisi: 'Automatic',
    price: 'Rp 650.000 / hari',
    features: 'AC, 7 penumpang, bagasi luas',
    label: 'Favorit',
    image: 'innova.jpg',
  },
  {
    name: 'Toyota Fortuner',
    transmisi: 'Automatic',
    price: 'Rp 1.150.000 / hari',
    features: 'AC, 7 penumpang, SUV premium',
    label: 'Best Seller',
    image: 'fortuner.jpg',
  },
  {
    name: 'Mitsubishi Pajero',
    transmisi: 'Automatic',
    price: 'Rp 1.250.000 / hari',
    features: 'AC, 7 penumpang, offroad ready',
    label: 'Favorit',
    image: 'pajero.jpg',
  },
  {
    name: 'Honda Brio',
    transmisi: 'Manual',
    price: 'Rp 350.000 / hari',
    features: 'AC, 5 penumpang, irit bahan bakar',
    label: 'Best Seller',
    image: 'brio.jpg',
  },
  {
    name: 'Daihatsu Xenia',
    transmisi: 'Manual',
    price: 'Rp 420.000 / hari',
    features: 'AC, 7 penumpang, cocok keluarga',
    label: 'Favorit',
    image: 'xenia.jpg',
  },
  {
    name: 'Toyota Alphard',
    transmisi: 'Automatic',
    price: 'Rp 1.850.000 / hari',
    features: 'AC, 7 penumpang, luxury VIP',
    label: 'Premium',
    image: 'alphard.jpg',
  },
  {
    name: 'Honda CR-V',
    transmisi: 'Automatic',
    price: 'Rp 950.000 / hari',
    features: 'AC, 5 penumpang, SUV nyaman',
    label: 'Best Seller',
    image: 'crv.jpg',
  },
  {
    name: 'Suzuki Ertiga',
    transmisi: 'Manual',
    price: 'Rp 490.000 / hari',
    features: 'AC, 7 penumpang, kabin luas',
    label: 'Favorit',
    image: 'ertiga.jpg',
  },
];

const fleetGrid = document.getElementById('fleetGrid');

function renderFleet() {
  fleetGrid.innerHTML = fleetData
    .map((car) => `
    <article class="fleet-card fade-in">
      <div class="label">${car.label}</div>
      <img src="${car.image}" alt="${car.name}" />
      <div>
        <h3>${car.name}</h3>
        <i>${car.transmisi}</i>
        <p>${car.features}</p>
      </div>
      <div class="fleet-meta">
        <span>${car.price}</span>
      </div>
      <div class="fleet-actions">
        <a class="btn btn-primary" href="https://wa.me/6285134536899?text=Saya%20ingin%20menyewa%20${encodeURIComponent(car.name)}" target="_blank" rel="noreferrer">Pesan Sekarang</a>
        <a class="btn btn-secondary" href="#contact">Detail</a>
      </div>
    </article>
  `)
    .join('');
}

function handleBookingSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const date = document.getElementById('date').value;
  const car = document.getElementById('car').value;
  if (!name || !date || !car) return;
  const message = `Halo Zeyn Rent Cars, saya ${name} ingin cek ketersediaan ${car} untuk tanggal ${date} mohon info apakah tersedia?.`;
  const url = `https://wa.me/6285134536899?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealElements.forEach((el) => observer.observe(el));
}

function initNavigationToggle() {
  const navToggle = document.querySelector('.nav-toggle');
  const topbar = document.querySelector('.topbar');
  navToggle.addEventListener('click', () => {
    topbar.classList.toggle('nav-open');
  });
}

function init() {
  renderFleet();
  document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmit);
  initScrollReveal();
  initNavigationToggle();
}

window.addEventListener('DOMContentLoaded', init);
