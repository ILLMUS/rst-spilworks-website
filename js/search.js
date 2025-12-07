const products = [
  {name: "Burglar Door", price: "E3,500", img: "assets/img/burglar.jpg", url: "product.html?id=1"},
  {name: "Steel Gate", price: "E14,200", img: "assets/img/gate.jpg", url: "product.html?id=2"},
  {name: "Gas Cylinder Cage", price: "E2,500", img: "assets/img/Gas Cage.jpg", url: "product.html?id=3"},
  {name: "Trailer", price: "E6,200", img: "assets/img/trailer-large.jpg", url: "product.html?id=4"},
  {name: "Steel Door", price: "E4,900", img: "assets/img/door.jpg", url: "product.html?id=5"}
];

// Desktop search
const desktopSearchBtn = document.getElementById('desktop-search-button');
const desktopDropdown = document.getElementById('desktop-search-dropdown');

desktopSearchBtn.addEventListener('click', () => {
  desktopDropdown.style.display = desktopDropdown.style.display === 'block' ? 'none' : 'block';
  document.getElementById('desktop-search-input')?.focus();
});

// Optional: add desktop input dynamically
const desktopInput = document.createElement('input');
desktopInput.id = 'desktop-search-input';
desktopInput.placeholder = 'Search products...';
desktopInput.style.width = '100%';
desktopInput.style.padding = '8px';
desktopDropdown.prepend(desktopInput);

desktopInput.addEventListener('input', function() {
  const query = this.value.toLowerCase();
  desktopDropdown.innerHTML = '';
  desktopDropdown.prepend(this); // keep input at top
  if(!query) return;
  const matches = products.filter(p => p.name.toLowerCase().includes(query));
  matches.forEach(p => {
    const div = document.createElement('div');
    div.classList.add('result-item');
    div.innerHTML = `<img src="${p.img}" alt="${p.name}"><div><strong>${p.name}</strong><br>${p.price}</div>`;
    div.addEventListener('click', () => window.location.href = p.url);
    desktopDropdown.appendChild(div);
  });
});

// Close desktop dropdown when clicking outside
document.addEventListener('click', e => {
  if(!desktopDropdown.contains(e.target) && e.target !== desktopSearchBtn){
    desktopDropdown.style.display = 'none';
  }
});

// MOBILE MODAL
const mobileModal = document.getElementById('mobile-search-modal');
const mobileInput = document.getElementById('mobile-search-input');
const mobileResults = document.getElementById('mobile-search-results');
const openModalBtn = document.getElementById('desktop-search-button'); // reuse button for demo
const closeModalBtn = document.getElementById('close-modal');

// Open modal on mobile
openModalBtn.addEventListener('click', () => {
  if(window.innerWidth < 768){
    mobileModal.style.display = 'flex';
    mobileInput.value = '';
    mobileResults.innerHTML = '';
    mobileInput.focus();
  }
});

// Close modal
closeModalBtn.addEventListener('click', () => mobileModal.style.display = 'none');

// Live search in modal
mobileInput.addEventListener('input', function() {
  const query = this.value.toLowerCase();
  mobileResults.innerHTML = '';
  if(!query) return;
  const matches = products.filter(p => p.name.toLowerCase().includes(query));
  matches.forEach(p => {
    const div = document.createElement('div');
    div.classList.add('result-item');
    div.innerHTML = `<img src="${p.img}" alt="${p.name}"><div><strong>${p.name}</strong><br>${p.price}</div>`;
    div.addEventListener('click', () => window.location.href = p.url);
    mobileResults.appendChild(div);
  });
});

// Enter key for mobile
mobileInput.addEventListener('keydown', e => {
  if(e.key === 'Enter'){
    const first = mobileResults.querySelector('.result-item');
    if(first) first.click();
  }
});


