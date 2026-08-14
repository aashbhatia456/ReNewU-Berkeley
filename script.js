
const toast = document.createElement('div');
toast.className = 'toast';
toast.textContent = 'Saved ✨';
document.body.appendChild(toast);
function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'), 2200);
}

document.querySelectorAll('.heart').forEach(btn=>{
  btn.addEventListener('click',(e)=>{
    e.preventDefault(); e.stopPropagation();
    btn.textContent = btn.textContent === '♡' ? '♥' : '♡';
    showToast(btn.textContent === '♥' ? 'Saved to favorites ✨' : 'Removed from favorites');
  });
});

const grid = document.getElementById('listingGrid');
if(grid){
  const cards = [...document.querySelectorAll('.listing-card')];
  const resultCount = document.getElementById('resultCount');
  const emptyState = document.getElementById('emptyState');
  let cat = 'all';

  function applyFilters(){
    const q = (document.getElementById('marketSearch').value || '').toLowerCase();
    const size = document.getElementById('sizeFilter').value;
    let shown=0;
    cards.forEach(card=>{
      const catMatch = cat==='all' || card.dataset.category===cat;
      const sizeMatch = size==='all' || card.dataset.size===size || card.dataset.size==='all';
      const textMatch = card.dataset.name.toLowerCase().includes(q);
      const ok = catMatch && sizeMatch && textMatch;
      card.style.display = ok ? 'block':'none';
      if(ok) shown++;
    });
    resultCount.textContent = `${shown} listing${shown===1?'':'s'}`;
    emptyState.style.display = shown ? 'none':'block';
  }
  document.querySelectorAll('.filter').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active'); cat=btn.dataset.filter; applyFilters();
    });
  });
  document.getElementById('marketSearch').addEventListener('input',applyFilters);
  document.getElementById('sizeFilter').addEventListener('change',applyFilters);

  const modal = document.getElementById('sellModal');
  document.getElementById('sellOpen').addEventListener('click',()=>modal.classList.add('show'));
  document.getElementById('sellClose').addEventListener('click',()=>modal.classList.remove('show'));
  modal.addEventListener('click',(e)=>{if(e.target===modal) modal.classList.remove('show')});
  document.getElementById('publishDemo').addEventListener('click',()=>{
    modal.classList.remove('show'); showToast('Demo listing published ✨');
  });
}

const waitlistForm = document.getElementById('waitlistForm');
if(waitlistForm){
  waitlistForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const email=document.getElementById('email').value.trim();
    document.getElementById('formMessage').textContent=`You're in — ${email} is on the ReNewU early-access list.`;
    waitlistForm.reset();
    showToast("You're on the list ✨");
  });
}

document.querySelectorAll('.rsvp-demo').forEach(btn=>btn.addEventListener('click',()=>showToast('Spot reserved for the prototype ✨')));

const messageSeller=document.getElementById('messageSeller');
if(messageSeller) messageSeller.addEventListener('click',()=>showToast('Message thread opened in the prototype ✨'));
const saveItem=document.getElementById('saveItem');
if(saveItem) saveItem.addEventListener('click',()=>{
  saveItem.textContent = saveItem.textContent.includes('♡') ? '♥ Saved' : '♡ Save item';
  showToast(saveItem.textContent.includes('♥') ? 'Saved to favorites ✨' : 'Removed from favorites');
});


// ===== ReNewU V3 additions =====

document.querySelectorAll('.nav-trigger').forEach(trigger=>{trigger.addEventListener('click',(e)=>{e.stopPropagation();const item=trigger.closest('.nav-item');document.querySelectorAll('.nav-item').forEach(i=>{if(i!==item)i.classList.remove('open')});item.classList.toggle('open')})});
document.addEventListener('click',()=>document.querySelectorAll('.nav-item').forEach(i=>i.classList.remove('open')));
const globalAddBtn=document.getElementById('globalAddBtn'),globalAddModal=document.getElementById('globalAddModal'),globalAddClose=document.getElementById('globalAddClose');
if(globalAddBtn&&globalAddModal){globalAddBtn.addEventListener('click',()=>globalAddModal.classList.add('show'));globalAddClose?.addEventListener('click',()=>globalAddModal.classList.remove('show'));globalAddModal.addEventListener('click',e=>{if(e.target===globalAddModal)globalAddModal.classList.remove('show')});document.getElementById('globalPublish')?.addEventListener('click',()=>{globalAddModal.classList.remove('show');showToast('Listing added to your closet ✨')})}
