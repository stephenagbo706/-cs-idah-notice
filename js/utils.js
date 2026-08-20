const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DOW = ['SUN','MON','TUE','WED','THU','FRI','SAT'];

let toastTimer = null;

function showToast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>el.classList.remove('show'), 2500);
}

function openModal(id){
  document.getElementById(id).classList.add('open');
}

function closeModal(id){
  document.getElementById(id).classList.remove('open');
}

function toggleSidebar(forceState){
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  const isOpen = sidebar.classList.contains('open');
  const shouldOpen = forceState !== undefined ? forceState : !isOpen;
  sidebar.classList.toggle('open', shouldOpen);
  overlay.classList.toggle('open', shouldOpen);
}

function currentActiveView(){
  return document.querySelector('.view.active')?.id || 'view-public';
}

function goto(id){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}

function sendContactMessage(e){
  e.preventDefault();
  const name = document.getElementById('contactName').value.trim();
  const reply = document.getElementById('contactReply').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if(!name || !reply || !message){
    showToast('Please complete the contact form.');
    return;
  }

  e.target.reset();
  showToast('Message sent to the department.');
}
