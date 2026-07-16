const PRODUCTS = [
  {id:1,name:'Canvas Backpack',price:49.99,img:'images/backpack.svg'},
  {id:2,name:'Minimal Watch',price:79.00,img:'images/watch.svg'},
  {id:3,name:'Sunglasses',price:29.5,img:'images/sunglasses.svg'},
  {id:4,name:'Wireless Earbuds',price:89.99,img:'images/earbuds.svg'},
  {id:5,name:'Notebook',price:9.99,img:'images/notebook.svg'},
  {id:6,name:'Water Bottle',price:14.49,img:'images/bottle.svg'}
];

const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));

let cart = JSON.parse(localStorage.getItem('mini_cart')||'{}');

function formatPrice(v){return '$'+v.toFixed(2)}

function renderProducts(filter=''){
  const out = qs('#products');
  out.innerHTML = '';
  const f = filter.trim().toLowerCase();
  const list = PRODUCTS.filter(p=>p.name.toLowerCase().includes(f));
  list.forEach(p=>{
    const el = document.createElement('article');
    el.className = 'product';
    el.innerHTML = `
      <img loading="lazy" alt="${p.name}" src="${p.img}">
      <h3>${p.name}</h3>
      <p>${formatPrice(p.price)}</p>
      <div class="actions">
        <button data-id="${p.id}" class="add">Add to cart</button>
      </div>
    `;
    out.appendChild(el);
  });
  // attach handlers
  qsa('.product .add').forEach(btn=>btn.addEventListener('click',e=>addToCart(Number(e.currentTarget.dataset.id))));
}

function addToCart(id){
  cart[id] = (cart[id]||0)+1;
  persistCart();
  renderCart();
}

function persistCart(){
  localStorage.setItem('mini_cart',JSON.stringify(cart));
}

function renderCart(){
  const list = qs('#cartItems');
  list.innerHTML = '';
  const ids = Object.keys(cart);
  let total = 0;
  if(ids.length===0){ list.innerHTML = '<li>Your cart is empty.</li>'; }
  ids.forEach(id=>{
    const product = PRODUCTS.find(p=>p.id===Number(id));
    const qty = cart[id];
    const li = document.createElement('li');
    li.innerHTML = `<span>${product.name} × ${qty}</span><span>${formatPrice(product.price*qty)}</span>`;
    list.appendChild(li);
    total += product.price*qty;
  });
  qs('#cartCount').textContent = ids.reduce((s,k)=>s+cart[k],0);
}

function clearCart(){ cart = {}; persistCart(); renderCart(); }

function toggleCart(open){
  const c = qs('#cart');
  c.classList.toggle('hidden', !open);
  c.setAttribute('aria-hidden', String(!open));
}

// init
document.addEventListener('DOMContentLoaded',()=>{
  renderProducts();
  renderCart();

  qs('#search').addEventListener('input',e=>renderProducts(e.target.value));

  qs('#cartBtn').addEventListener('click',()=>toggleCart(true));
  qs('#closeCart').addEventListener('click',()=>toggleCart(false));
  qs('#clearCart').addEventListener('click',clearCart);
  qs('#checkout').addEventListener('click',()=>{
    alert('Thank you — this demo does not process payments.');
  });

  // keyboard: Esc closes cart
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') toggleCart(false); });
});
