const config = window.STORE_CONFIG;
const products = window.PRODUCTS || [];
const categories = [
  {name:"All",icon:"✳",count:"ALL FINDS"},
  {name:"Fashion",icon:"✧",count:"STYLE"},
  {name:"Electronics",icon:"⌁",count:"TECH"},
  {name:"Shoes",icon:"◒",count:"FOOTWEAR"},
  {name:"Beauty",icon:"✿",count:"SELF CARE"},
  {name:"Home & Kitchen",icon:"⌂",count:"LIVING"},
  {name:"Grocery",icon:"◌",count:"DAILY NEEDS"},
  {name:"Watches & Accessories",icon:"◷",count:"DETAILS"},
  {name:"Sports & Fitness",icon:"↗",count:"ACTIVE"},
  {name:"Toys & Gifts",icon:"☆",count:"GIFTING"}
];
let activeCategory = "All";
let searchTerm = "";
let cart = JSON.parse(localStorage.getItem("dhamalCart") || "[]");
const $ = id => document.getElementById(id);
const money = n => config.currency + Number(n).toLocaleString("en-IN");
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function saveCart(){localStorage.setItem("dhamalCart",JSON.stringify(cart));renderCart();}
function toast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function renderCategories(){
  $("categoryGrid").innerHTML=categories.filter(c=>c.name!=="All").map(c=>`<button class="category-card ${activeCategory===c.name?"active":""}" data-category="${escapeHTML(c.name)}"><span class="category-icon">${c.icon}</span><strong>${escapeHTML(c.name)}</strong><small>${c.count} ↗</small></button>`).join("");
  $("categoryGrid").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.category)));
  $("filterRow").innerHTML=categories.map(c=>`<button class="filter-chip ${activeCategory===c.name?"active":""}" data-category="${escapeHTML(c.name)}">${escapeHTML(c.name)}</button>`).join("");
  $("filterRow").querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.category)));
}
function setCategory(name){activeCategory=name;renderCategories();renderProducts();$("shop").scrollIntoView({behavior:"smooth"});}
function getVisibleProducts(){
  let list=products.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.description||""}`).toLowerCase().includes(searchTerm));
  const sort=$("sortSelect").value;
  if(sort==="low")list.sort((a,b)=>a.price-b.price);
  if(sort==="high")list.sort((a,b)=>b.price-a.price);
  if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function renderProducts(){
  const list=getVisibleProducts();
  $("resultCount").textContent=`${list.length} PRODUCTS`;
  $("emptyState").hidden=list.length!==0;
  $("productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image">${p.image?`<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.name)}" loading="lazy">`:`<span class="product-placeholder">DS</span>`}${p.tag?`<span class="product-tag">${escapeHTML(p.tag)}</span>`:""}<button class="add-button" data-add="${p.id}" aria-label="Add ${escapeHTML(p.name)} to bag">+</button></div><div class="product-info"><span class="product-category">${escapeHTML(p.category)}</span><h3>${escapeHTML(p.name)}</h3><div class="product-price">${money(p.price)} ${p.oldPrice?`<del>${money(p.oldPrice)}</del>`:""}</div></div></article>`).join("");
  $("productGrid").querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));
}
function addToCart(id){const p=products.find(x=>x.id===id);if(!p)return;const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();toast("Added to your bag");}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>{const p=products.find(p=>p.id===x.id);return s+(p?p.price*x.qty:0)},0);
  $("cartCount").textContent=count;$("drawerCount").textContent=`(${count})`;$("cartSubtotal").textContent=money(total);
  $("cartItems").innerHTML=cart.length?cart.map(x=>{const p=products.find(p=>p.id===x.id);if(!p)return"";return `<div class="cart-line"><div class="cart-thumb">DS</div><div><h4>${escapeHTML(p.name)}</h4><p>${money(p.price)}</p><div class="quantity"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove item">×</button></div>`}).join(""):`<div class="empty-state">Your bag is waiting for something good.</div>`;
  $("cartItems").querySelectorAll("[data-qty]").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.qty),Number(b.dataset.delta))));
  $("cartItems").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart=cart.filter(x=>x.id!==Number(b.dataset.remove));saveCart();}));
}
function orderText(){
  if(!cart.length){toast("Your bag is empty");return null;}
  const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return p?`• ${p.name} x ${x.qty} — ${money(p.price*x.qty)}`:"";}).filter(Boolean);
  const total=cart.reduce((s,x)=>{const p=products.find(p=>p.id===x.id);return s+(p?p.price*x.qty:0)},0);
  return `Hello ${config.storeName}, I would like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\nPlease confirm availability, delivery charges and final amount.`;
}
function whatsappOrder(){const msg=orderText();if(!msg)return;window.open(`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(msg)}`,"_blank","noopener");}
function upiPay(){const msg=orderText();if(!msg)return;const total=cart.reduce((s,x)=>{const p=products.find(p=>p.id===x.id);return s+(p?p.price*x.qty:0)},0);const url=`upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.storeName)}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent("DHAMAL SHOPPING order")}`;window.location.href=url;toast("Confirm final amount with the store before paying");}
function openCart(){ $("cartDrawer").classList.add("open");$("overlay").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){ $("cartDrawer").classList.remove("open");$("overlay").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");}
$("cartOpen").addEventListener("click",openCart);$("cartClose").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
$("checkoutWhatsApp").addEventListener("click",whatsappOrder);$("payUpi").addEventListener("click",upiPay);
$("searchToggle").addEventListener("click",()=>{$("searchBar").classList.toggle("open");$("searchInput").focus();});
$("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLowerCase();activeCategory="All";renderCategories();renderProducts();});
$("clearSearch").addEventListener("click",()=>{$("searchInput").value="";searchTerm="";renderCategories();renderProducts();});
$("sortSelect").addEventListener("change",renderProducts);
$("menuToggle").addEventListener("click",()=>$("mobileNav").classList.toggle("open"));
$("mobileNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("mobileNav").classList.remove("open")));
$("year").textContent=new Date().getFullYear();
renderCategories();renderProducts();renderCart();
