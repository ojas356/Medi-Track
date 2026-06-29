const medicines = [
  { id:1, name:"Paracetamol 500mg", desc:"Pain relief & fever reduction", price:45, type:"Generic", alt:{name:"Crocin 500mg",price:28}, pharmacies:[{name:"MedPlus",price:45,dist:"0.4 km"},{name:"Apollo Pharmacy",price:42,dist:"1.1 km"},{name:"GenMeds",price:38,dist:"2.3 km"},{name:"HealthCart",price:50,dist:"3.0 km"}] },
  { id:2, name:"Amoxicillin 250mg", desc:"Antibiotic for bacterial infections", price:120, type:"Branded", alt:{name:"Amoxil 250mg",price:95}, pharmacies:[{name:"MedPlus",price:120,dist:"0.4 km"},{name:"Apollo Pharmacy",price:110,dist:"1.1 km"},{name:"GenMeds",price:105,dist:"2.3 km"},{name:"HealthCart",price:115,dist:"3.0 km"}] },
  { id:3, name:"Metformin 500mg", desc:"Manages type 2 diabetes", price:80, type:"Generic", alt:{name:"Glucophage",price:65}, pharmacies:[{name:"MedPlus",price:80,dist:"0.4 km"},{name:"Apollo Pharmacy",price:75,dist:"1.1 km"},{name:"GenMeds",price:68,dist:"2.3 km"},{name:"HealthCart",price:82,dist:"3.0 km"}] },
  { id:4, name:"Atorvastatin 10mg", desc:"Lowers cholesterol levels", price:95, type:"Branded", alt:{name:"Lipitor 10mg",price:78}, pharmacies:[{name:"MedPlus",price:95,dist:"0.4 km"},{name:"Apollo Pharmacy",price:88,dist:"1.1 km"},{name:"GenMeds",price:82,dist:"2.3 km"},{name:"HealthCart",price:90,dist:"3.0 km"}] },
  { id:5, name:"Cetirizine 10mg", desc:"Antihistamine for allergies", price:35, type:"Generic", alt:{name:"Zyrtec 10mg",price:22}, pharmacies:[{name:"MedPlus",price:35,dist:"0.4 km"},{name:"Apollo Pharmacy",price:30,dist:"1.1 km"},{name:"GenMeds",price:26,dist:"2.3 km"},{name:"HealthCart",price:33,dist:"3.0 km"}] },
];

let cart = [];
let history = ['screen-home'];
let currentMed = medicines[0];

function goScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (history[history.length-1] !== id) history.push(id);
  if (id === 'screen-search') renderMedList(medicines);
  if (id === 'screen-cart') renderCart();
}

function goBack() {
  if (history.length > 1) history.pop();
  const prev = history[history.length-1];
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(prev).classList.add('active');
  if (prev === 'screen-cart') renderCart();
  if (prev === 'screen-search') renderMedList(medicines);
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

function filterMeds() {
  const q = document.getElementById('search-input').value.toLowerCase();
  renderMedList(medicines.filter(m => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)));
}

function renderMedList(list) {
  const el = document.getElementById('med-list');
  if (!list.length) { el.innerHTML = '<div style="text-align:center;padding:30px;color:#94a3b8;font-size:14px">No medicines found</div>'; return; }
  el.innerHTML = list.map(m => `
    <div class="card" style="margin-bottom:12px">
      <div class="med-card">
        <div class="med-img"><svg viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" width="28" height="28"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg></div>
        <div class="med-info">
          <div class="med-name">${m.name}</div>
          <div class="med-desc">${m.desc}</div>
          <div style="display:flex;align-items:center;gap:8px">
            <div class="med-price">₹${m.price}</div>
            <span class="badge ${m.type==='Generic'?'badge-teal':'badge-blue'}">${m.type}</span>
          </div>
          <div class="btn-row">
            <button class="btn btn-outline" onclick="openCompare(${m.id})">Compare</button>
            <button class="btn btn-solid" onclick="addToCart(${m.id})">+ Add</button>
          </div>
        </div>
      </div>
      <div style="margin-top:10px;border-top:0.5px solid #f1f5f9;padding-top:10px;display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:12px;color:#64748b">Generic alt: <strong style="color:#0d9488">₹${m.alt.price}</strong></span>
        <span style="font-size:12px;color:#0d9488;cursor:pointer;text-decoration:underline" onclick="openDetail(${m.id})">View Details →</span>
      </div>
    </div>
  `).join('');
}

function openDetail(id) {
  currentMed = medicines.find(m => m.id === id);
  document.getElementById('detail-title').textContent = currentMed.name;
  document.getElementById('detail-name').textContent = currentMed.name;
  document.getElementById('detail-type').textContent = currentMed.type;
  document.getElementById('detail-price').textContent = '₹' + currentMed.price;
  document.getElementById('detail-desc').textContent = currentMed.desc + '. Always consult a doctor before use.';
  document.getElementById('alt-name').textContent = currentMed.alt.name;
  document.getElementById('alt-price').textContent = '₹' + currentMed.alt.price;
  goScreen('screen-detail');
}

function openCompare(id) {
  currentMed = medicines.find(m => m.id === id);
  document.getElementById('compare-med-name').textContent = currentMed.name;
  const minPrice = Math.min(...currentMed.pharmacies.map(p => p.price));
  const el = document.getElementById('compare-list');
  el.innerHTML = currentMed.pharmacies
    .slice().sort((a,b) => a.price - b.price)
    .map(p => `
      <div class="card" style="margin-bottom:10px;${p.price===minPrice?'border:1.5px solid #0d9488;background:#f0fdfa':''}">
        <div class="pharmacy-row">
          <div>
            <div class="pharmacy-name">${p.name}</div>
            <div class="pharmacy-sub">${p.dist} away</div>
            ${p.price===minPrice ? '<span class="cheapest-badge">✓ Cheapest Option</span>' : ''}
          </div>
          <div style="text-align:right">
            <div class="pharmacy-price">₹${p.price}</div>
            <button class="btn btn-solid" style="margin-top:6px;font-size:11px;padding:6px 12px" onclick="addToCart(${currentMed.id});showToast('Added from ${p.name}!')">Add</button>
          </div>
        </div>
      </div>
    `).join('');
  goScreen('screen-compare');
}

function addToCart(id) {
  const med = medicines.find(m => m.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) { existing.qty++; } else { cart.push({...med, qty:1}); }
  showToast(med.name + ' added to cart');
}

function addToCartFromDetail() {
  addToCart(currentMed.id);
}

function renderCart() {
  const el = document.getElementById('cart-content');
  if (!cart.length) {
    el.innerHTML = `<div class="empty-cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg><p>Your cart is empty.<br>Search for medicines to add.</p><button class="btn btn-solid" style="padding:10px 24px;border-radius:10px;font-size:14px" onclick="goScreen('screen-search')">Browse Medicines</button></div>`;
    return;
  }
  const subtotal = cart.reduce((s,c) => s + c.price*c.qty, 0);
  const delivery = 20;
  const total = subtotal + delivery;
  el.innerHTML = `
    ${cart.map(item => `
      <div class="card">
        <div class="cart-item-row">
          <div style="display:flex;gap:10px;align-items:center;flex:1">
            <div class="med-img" style="width:44px;height:44px"><svg viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" stroke-width="2" width="22" height="22"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg></div>
            <div>
              <div style="font-size:13px;font-weight:500;color:#1e293b">${item.name}</div>
              <div style="font-size:12px;color:#0d9488;font-weight:500">₹${item.price} each</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <div class="qty-ctrl">
              <div class="qty-btn" onclick="changeQty(${item.id},-1)">−</div>
              <div class="qty-val">${item.qty}</div>
              <div class="qty-btn" onclick="changeQty(${item.id},1)">+</div>
            </div>
            <div style="font-size:14px;font-weight:500;color:#1e293b;min-width:46px;text-align:right">₹${item.price*item.qty}</div>
          </div>
        </div>
      </div>
    `).join('')}
    <div class="card">
      <div class="total-row"><span class="total-label">Subtotal</span><span class="total-val">₹${subtotal}</span></div>
      <div class="total-row"><span class="total-label">Delivery fee</span><span class="total-val">₹${delivery}</span></div>
      <hr class="divider">
      <div class="total-row"><span style="font-size:15px;font-weight:500;color:#1e293b">Total</span><span class="grand-val">₹${total}</span></div>
    </div>
    <button class="btn-full btn-teal" onclick="placeOrder()">Place Order →</button>
  `;
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  renderCart();
}

function placeOrder() {
  cart = [];
  renderCart();
  showToast('Order placed! Token A42 assigned.');
  setTimeout(() => goScreen('screen-token'), 1200);
}

function handleUpload() {
  const preview = document.getElementById('prescription-preview');
  const zone = document.getElementById('upload-zone');
  zone.style.background = '#f0fdfa';
  zone.style.borderColor = '#0d9488';
  zone.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="#0d9488" stroke-width="2" width="36" height="36"><polyline points="20,6 9,17 4,12"/></svg><span style="font-weight:500;color:#0d9488">Prescription uploaded!</span><span style="color:#64748b">prescription_apr2026.jpg</span>`;
  preview.style.display = 'block';
  document.getElementById('detected-med').style.color = '#1e293b';
  document.getElementById('detected-generic').style.color = '#1e293b';
  showToast('Prescription detected successfully!');
}

function addPrescriptionToCart() {
  cart.push({id:99, name:'Amoxicillin 500mg', desc:'From prescription', price:120, qty:1, type:'Branded', alt:{name:'',price:0}, pharmacies:[]});
  showToast('Prescription medicines added to cart!');
  goScreen('screen-cart');
}

renderMedList(medicines);
