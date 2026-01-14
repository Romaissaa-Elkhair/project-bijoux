const cartKey = 'bijoux_cart_v1'

function $(sel, ctx = document) { return ctx.querySelector(sel) }
function $all(sel, ctx = document) { return Array.from(ctx.querySelectorAll(sel)) }

const cartBtn = $('#cartBtn')
const cartModal = $('#cartModal')
const closeCart = $('#closeCart')
const cartCount = $('#cartCount')
const cartList = $('#cartList')
const cartTotal = $('#cartTotal')
const checkoutBtn = $('#checkoutBtn')

let cart = JSON.parse(localStorage.getItem(cartKey) || '{}')

function saveCart(){ localStorage.setItem(cartKey, JSON.stringify(cart)); renderCartCount(); }

function renderCartCount(){
  const count = Object.values(cart).reduce((s,i)=>s+i.qty,0)
  cartCount.textContent = count
}

function renderCart(){
  cartList.innerHTML = ''
  const items = Object.values(cart)
  if(items.length === 0){ cartList.innerHTML = '<li>Votre panier est vide.</li>'; cartTotal.textContent = '€0'; return }
  let total = 0
  items.forEach(it=>{
    const li = document.createElement('li')
    li.innerHTML = `<div>${it.title} x${it.qty}</div><div>€${(it.price*it.qty).toFixed(2)} <button data-id="${it.id}" class="remove">×</button></div>`
    cartList.appendChild(li)
    total += it.price * it.qty
  })
  cartTotal.textContent = `€${total.toFixed(2)}`
}

function openCart(){ cartModal.setAttribute('aria-hidden','false'); renderCart(); }
function closeCartModal(){ cartModal.setAttribute('aria-hidden','true'); }

// Add event to product buttons
$all('.add-to-cart').forEach(btn=>{
  btn.addEventListener('click', e=>{
    const card = e.target.closest('.card')
    const id = card.dataset.id
    const title = card.dataset.title
    const price = parseFloat(card.dataset.price)
    if(cart[id]) cart[id].qty += 1
    else cart[id] = {id,title,price,qty:1}
    saveCart()
  })
})

// Cart controls
cartBtn.addEventListener('click', openCart)
closeCart.addEventListener('click', closeCartModal)
cartModal.addEventListener('click', e=>{ if(e.target === cartModal) closeCartModal() })

cartList.addEventListener('click', e=>{
  if(e.target.classList.contains('remove')){
    const id = e.target.dataset.id
    delete cart[id]
    saveCart()
    renderCart()
  }
})

checkoutBtn.addEventListener('click', ()=>{
  alert('Merci pour votre commande — ceci est une démo.'); cart = {}; saveCart(); renderCart(); closeCartModal();
})

// Initialize
renderCartCount()
