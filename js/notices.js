const NOTICE_STORAGE_KEY = 'csIdahNotices';
let pendingNoticeImage = '';

function escapeHTML(value){
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[ch]));
}

function hydrateStoredNotices(){
  try{
    const stored = JSON.parse(localStorage.getItem(NOTICE_STORAGE_KEY) || '[]');
    if(Array.isArray(stored) && stored.length){
      NOTICES = stored;
      nextId = Math.max(...NOTICES.map(n => Number(n.id) || 0), 0) + 1;
    }
  } catch(err){
    console.warn('Could not load stored notices', err);
  }
}

function persistNotices(){
  try{
    localStorage.setItem(NOTICE_STORAGE_KEY, JSON.stringify(NOTICES));
  } catch(err){
    showToast('Notice posted, but the image is too large to save after refresh.');
  }
}

function previewNoticeImage(input){
  const file = input.files && input.files[0];
  const previewWrap = document.getElementById('noticeImagePreviewWrap');
  const preview = document.getElementById('noticeImagePreview');

  if(!file){
    clearNoticeImage();
    return;
  }

  if(!file.type.startsWith('image/')){
    showToast('Please choose an image file.');
    clearNoticeImage();
    return;
  }

  if(file.size > 2 * 1024 * 1024){
    showToast('Please upload an image smaller than 2 MB.');
    clearNoticeImage();
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    pendingNoticeImage = reader.result;
    preview.src = pendingNoticeImage;
    previewWrap.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

function clearNoticeImage(){
  pendingNoticeImage = '';
  const input = document.getElementById('noticeImage');
  const previewWrap = document.getElementById('noticeImagePreviewWrap');
  const preview = document.getElementById('noticeImagePreview');
  if(input) input.value = '';
  if(preview) preview.removeAttribute('src');
  if(previewWrap) previewWrap.style.display = 'none';
}

function openCreateNoticeModal(){
  if(!currentUser || currentUser.role !== 'staff'){
    showToast('Please sign in as staff to create notices.');
    openLogin('staff');
    return;
  }
  document.getElementById('createNoticeForm').reset();
  clearNoticeImage();
  openModal('createNoticeModal');
  setTimeout(() => document.getElementById('noticeTitle')?.focus(), 0);
}

function noticeCardHTML(n){
  return `<div class="notice-card" onclick="openNoticeById(${n.id})">
      <div class="nc-top">
        <span class="tag ${n.tagClass}">${n.tag}</span>
        <span class="nc-date mono">${n.date}</span>
      </div>
      <h3>${escapeHTML(n.title)}</h3>
      <p>${escapeHTML(n.excerpt)}</p>
      <span class="read-more">READ MORE <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M7 17L17 7M17 7H8M17 7v9"/></svg></span>
    </div>`;
}

function openNoticeById(id, fromView){
  currentNoticeId = id;
  returnView = fromView || currentActiveView();
  const n = NOTICES.find(x=>x.id===id);
  if(!n) { showToast('Notice not found'); return; }

  const attIcon = (t)=> t==='pdf'
    ? `<div class="att-icon" style="background:var(--error);"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg></div>`
    : `<div class="att-icon" style="background:var(--secondary);"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg></div>`;

  document.getElementById('detailContent').innerHTML = `
    <div class="detail-hero" style="background-image:url('${n.image}')"><span class="tag ${n.tagClass}">${n.tag}</span></div>
    <div class="detail-body">
      <h1>${escapeHTML(n.title)}</h1>
      <div class="meta-row"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg> Published: ${escapeHTML(n.published)}</div>
      <div class="meta-row"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Starts: ${escapeHTML(n.starts)}</div>
      <div class="meta-row"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ${escapeHTML(n.location)}</div>
      ${n.body.map((p,i)=> i===0 ? `<p class="body-text">${escapeHTML(p)}</p>` : '').join('')}
      ${n.instructions && n.instructions.length ? `
      <div class="callout">
        <h4><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg> Key Instructions</h4>
        <ul>${n.instructions.map(i=>`<li>${escapeHTML(i)}</li>`).join('')}</ul>
      </div>` : ''}
      ${n.body.slice(1).map(p=>`<p class="body-text">${escapeHTML(p)}</p>`).join('')}
      ${n.attachments && n.attachments.length ? `
      <hr class="divider">
      <h2 class="headline-sm" style="margin-bottom:12px;">Attachments</h2>
      ${n.attachments.map(a=>`<div class="attachment">${attIcon(a.type)}<div class="att-meta"><div class="att-name">${escapeHTML(a.name)}</div><div class="att-size">${escapeHTML(a.size)} · ${escapeHTML(a.type.toUpperCase())}</div></div><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--primary-container)"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg></div>`).join('')}
      <div class="btn-row">
        <button class="btn btn-primary" onclick="downloadAll(${n.id})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg> Download All</button>
        <button class="btn btn-outline" onclick="shareNotice(${n.id})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg> Share Notice</button>
      </div>` : ''}
      <div class="author-row">
        <img src="${n.author.img}" alt="${escapeHTML(n.author.name)}">
        <div>
          <div class="author-name">${escapeHTML(n.author.name)}</div>
          <div class="author-role">${escapeHTML(n.author.role)}</div>
        </div>
      </div>
    </div>
  `;

  const bookmarkBtn = document.getElementById('bookmarkBtn');
  if(bookmarkBtn) {
    bookmarkBtn.dataset.id = n.id;
    updateBookmarkIcon();
  }
  goto('view-detail');
}

function toggleBookmark(){
  const id = Number(document.getElementById('bookmarkBtn')?.dataset.id);
  if(!id) return;
  if(savedIds.has(id)) {
    savedIds.delete(id);
    showToast('Removed from saved');
  } else {
    savedIds.add(id);
    showToast('Saved successfully!');
  }
  updateBookmarkIcon();
  updateStats();
}

function updateBookmarkIcon(){
  const id = Number(document.getElementById('bookmarkBtn')?.dataset.id);
  if(!id) return;
  const filled = savedIds.has(id);
  document.getElementById('bookmarkBtn').innerHTML = `<svg width="19" height="19" viewBox="0 0 24 24" fill="${filled?'currentColor':'none'}" stroke="currentColor" stroke-width="2" style="color:${filled?'var(--primary-container)':'var(--on-surface)'}"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
}

function downloadAll(id){ showToast('Downloading all attachments…'); }

function shareNotice(id){
  const n = NOTICES.find(x=>x.id===id);
  if(navigator.share){
    navigator.share({title:n.title, text:n.excerpt});
  } else {
    showToast('Link copied to clipboard!');
  }
}

function shareCurrentNotice(){
  if(currentNoticeId) shareNotice(currentNoticeId);
}

function createNotice(e){
  e.preventDefault();
  const title = document.getElementById('noticeTitle').value.trim();
  const category = document.getElementById('noticeCategory').value;
  const tag = document.getElementById('noticeTag').value;
  const summary = document.getElementById('noticeExcerpt').value.trim();
  const content = document.getElementById('noticeContent').value.trim();
  const location = document.getElementById('noticeLocation').value.trim();

  if(!title || !content){
    showToast('Please fill in all required fields');
    return;
  }

  const body = content.split(/\n{2,}|\n/).map(p => p.trim()).filter(Boolean);
  const excerpt = summary || `${body[0].slice(0, 150)}${body[0].length > 150 ? '...' : ''}`;

  const newNotice = {
    id: nextId++,
    category,
    tag,
    tagClass: tag === 'URGENT' ? 'tag-urgent' :
               tag === 'EVENT' ? 'tag-event' :
               tag === 'HOLIDAY' ? 'tag-holiday' :
               tag === 'ACADEMIC' ? 'tag-academic' :
               tag === 'EXAM SCHEDULE' ? 'tag-exam-schedule' : 'tag-general',
    title,
    hero: true,
    excerpt,
    date: new Date().toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }),
    image: pendingNoticeImage || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop',
    published: new Date().toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }),
    starts: '—',
    location: location || 'Department Office',
    body,
    instructions: ['Please refer to the department for more information.'],
    attachments: [],
    author: { name: currentUser.name, role: 'Staff', img: currentUser.avatar }
  };

  NOTICES.unshift(newNotice);
  heroIndex = 0;
  persistNotices();
  closeModal('createNoticeModal');
  document.getElementById('createNoticeForm').reset();
  clearNoticeImage();
  showToast('Notice published successfully!');
  renderApp();
}

function deleteNotice(id){
  if(confirm('Are you sure you want to delete this notice?')){
    NOTICES = NOTICES.filter(n => n.id !== id);
    savedIds.delete(id);
    persistNotices();
    showToast('Notice deleted');
    renderApp();
  }
}
