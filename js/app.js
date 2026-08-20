let heroIndex = 0;
let heroOrder = NOTICES.filter(n=>n.hero).map(n=>n.id);
if(heroOrder.length===0) heroOrder=[NOTICES[0].id];
let returnView = 'view-public';
let calDate = new Date(2023,9,1);
let studentCalDate = new Date(2023,9,1);
let selectedCatId = null;
let studentSelectedCatId = null;
let heroTimer=null;
let currentNoticeId = null;

function refreshHeroOrder(){
  heroOrder = NOTICES.filter(n=>n.hero).map(n=>n.id);
  if(heroOrder.length === 0 && NOTICES.length) heroOrder = [NOTICES[0].id];
  if(heroIndex >= heroOrder.length) heroIndex = 0;
}

function renderApp(){
  refreshHeroOrder();
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));

  if(!currentUser){
    document.getElementById('view-public').classList.add('active');
    updateSidebar('public');
    renderPublicContent();
    return;
  }

  if(currentUser.role === 'public'){
    document.getElementById('view-public').classList.add('active');
    updateSidebar('public');
    renderPublicContent();
  } else if(currentUser.role === 'student'){
    document.getElementById('view-student').classList.add('active');
    updateSidebar('student');
    renderStudentContent();
  } else if(currentUser.role === 'staff'){
    document.getElementById('view-staff').classList.add('active');
    updateSidebar('staff');
    renderStaffContent();
  } else if(currentUser.role === 'parent'){
    document.getElementById('view-parent').classList.add('active');
    updateSidebar('parent');
    renderParentContent();
  }

  updateStats();
}

function updateSidebar(role){
  const nav = document.getElementById('sidebarNav');
  const userInfo = document.getElementById('sidebarUserInfo');
  const logoutBtn = document.getElementById('logoutBtn');
  const loginBtn = document.getElementById('loginBtnSidebar');

  if(role === 'public' || !currentUser){
    userInfo.querySelector('.name').textContent = 'Guest';
    userInfo.querySelector('.role').textContent = 'Public View';
    userInfo.style.display = 'none';
    document.getElementById('userAvatar').src = 'https://i.pravatar.cc/80?img=47';
    logoutBtn.style.display = 'none';
    loginBtn.style.display = 'flex';

    nav.innerHTML = `
      <div class="nav-label">Public</div>
      <button class="nav-item active" data-view="view-public" onclick="switchTab('view-public')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>
        Dashboard
      </button>
      <div class="nav-label" style="margin-top:16px;">Access</div>
      <button class="nav-item" onclick="openLogin('student')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>
        Student Login
      </button>
      <button class="nav-item" onclick="openLogin('staff')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/></svg>
        Staff Login
      </button>
      <button class="nav-item" onclick="openLogin('parent')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        Parent Login
      </button>
      <button class="nav-item" data-view="view-contact" onclick="switchTab('view-contact')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72l.32 2.23a2 2 0 0 1-.57 1.76L7.8 9.75a16 16 0 0 0 6.45 6.45l1.04-1.04a2 2 0 0 1 1.76-.57l2.23.32A2 2 0 0 1 22 16.92z"/></svg>
        Contact Us
      </button>
    `;
    return;
  }

  loginBtn.style.display = 'none';
  logoutBtn.style.display = 'flex';
  userInfo.style.display = 'flex';
  document.getElementById('userAvatar').src = currentUser.avatar || 'https://i.pravatar.cc/80?img=47';
  userInfo.querySelector('.name').textContent = currentUser.name;
  userInfo.querySelector('.role').textContent = currentUser.role === 'student'
    ? `Student · ${currentUser.level}`
    : currentUser.role === 'parent'
      ? `Parent · ${currentUser.level}`
      : `Staff · ${currentUser.level}`;

  if(role === 'student'){
    nav.innerHTML = `
      <div class="nav-label">Student Portal</div>
      <button class="nav-item active" data-view="view-student" onclick="switchTab('view-student')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>
        Dashboard
      </button>
      <button class="nav-item" data-view="view-student-browse" onclick="switchTab('view-student-browse')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
        Browse Notices
      </button>
      <button class="nav-item" data-view="view-student-events" onclick="switchTab('view-student-events')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        Events
        <span class="badge">${EVENTS.length}</span>
      </button>
      <button class="nav-item" data-view="view-student-profile" onclick="switchTab('view-student-profile')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        Profile
      </button>
    `;
  } else if(role === 'parent'){
    nav.innerHTML = `
      <div class="nav-label">Parent Portal</div>
      <button class="nav-item active" data-view="view-parent" onclick="switchTab('view-parent')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>
        Dashboard
      </button>
      <button class="nav-item" data-view="view-contact" onclick="switchTab('view-contact')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92V19a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3 5.18 2 2 0 0 1 5 3h2.09a2 2 0 0 1 2 1.72l.32 2.23a2 2 0 0 1-.57 1.76L7.8 9.75a16 16 0 0 0 6.45 6.45l1.04-1.04a2 2 0 0 1 1.76-.57l2.23.32A2 2 0 0 1 22 16.92z"/></svg>
        Contact Us
      </button>
    `;
  } else if(role === 'staff'){
    nav.innerHTML = `
      <div class="nav-label">Staff Portal</div>
      <button class="nav-item active" data-view="view-staff" onclick="switchTab('view-staff')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>
        Dashboard
      </button>
      <div class="nav-label" style="margin-top:8px;">Management</div>
      <button class="nav-item" data-view="view-staff-notices" onclick="switchTab('view-staff-notices')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
        Manage Notices
        <span class="badge">${NOTICES.length}</span>
      </button>
      <button class="nav-item" data-view="view-staff-events" onclick="switchTab('view-staff-events')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        Manage Events
        <span class="badge">${EVENTS.length}</span>
      </button>
      <div class="nav-label" style="margin-top:8px;">View</div>
      <button class="nav-item" onclick="switchTab('view-public')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.66 0 3-4.03 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4.03-3-9s1.34-9 3-9"/></svg>
        Public View
      </button>
    `;
  }
}

function switchTab(id){
  if(id === 'view-login'){
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    document.getElementById('view-login').classList.add('active');
    if(window.innerWidth <= 768) toggleSidebar(false);
    return;
  }

  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  document.querySelectorAll('.sidebar .nav-item').forEach(n=>n.classList.remove('active'));
  document.querySelector(`.sidebar .nav-item[data-view="${id}"]`)?.classList.add('active');

  window.scrollTo(0,0);
  if(window.innerWidth <= 768) toggleSidebar(false);
}

function renderPublicContent(){
  renderHero('public');
  resetHeroTimer();
  document.getElementById('publicNoticeList').innerHTML = NOTICES.map(noticeCardHTML).join('');
}

function renderStudentContent(){
  document.getElementById('studentName').textContent = studentProfile.fullName;
  document.getElementById('studentProfileName').textContent = studentProfile.fullName;
  document.getElementById('studentProfileId').textContent = `${studentProfile.level} · ${studentProfile.regNumber}`;
  document.getElementById('studentProfileAvatar').src = studentProfile.avatar;

  document.getElementById('profileFullName').textContent = studentProfile.fullName;
  document.getElementById('profileRegNumber').textContent = studentProfile.regNumber;
  document.getElementById('profileDepartment').textContent = studentProfile.department;
  document.getElementById('profileCourse').textContent = studentProfile.course;

  const userInfo = document.getElementById('sidebarUserInfo');
  userInfo.querySelector('.name').textContent = studentProfile.fullName;
  userInfo.querySelector('.role').textContent = `Student · ${studentProfile.level}`;
  document.getElementById('userAvatar').src = studentProfile.avatar;

  renderHero('student');
  resetHeroTimer();
  document.getElementById('studentNoticeList').innerHTML = NOTICES.map(noticeCardHTML).join('');
  renderStudentCategories();
  renderStudentCalendar();
  renderStudentEvents();
}

function renderStaffContent(){
  document.getElementById('staffName').textContent = currentUser.name;
  document.getElementById('staffTotalNotices').textContent = NOTICES.length;
  document.getElementById('staffActiveEvents').textContent = EVENTS.length;
  document.getElementById('staffUrgentCount').textContent = NOTICES.filter(n=>n.tag==='URGENT').length;

  document.getElementById('staffRecentActivity').innerHTML = NOTICES.slice(0,3).map(n => `
    <div class="notice-card" onclick="openNoticeById(${n.id})">
      <div class="nc-top">
        <span class="tag ${n.tagClass}">${n.tag}</span>
        <span class="nc-date mono">${n.date}</span>
      </div>
      <h3>${escapeHTML(n.title)}</h3>
      <p>${escapeHTML(n.excerpt)}</p>
      <span class="read-more">VIEW DETAILS</span>
    </div>
  `).join('');

  document.getElementById('staffNoticeList').innerHTML = NOTICES.map(n => `
    <div class="notice-card" onclick="openNoticeById(${n.id})">
      <div class="nc-top">
        <span class="tag ${n.tagClass}">${n.tag}</span>
        <span class="nc-date mono">${n.date}</span>
        <button onclick="event.stopPropagation();deleteNotice(${n.id})" style="background:none;border:none;color:var(--error);font-size:16px;cursor:pointer;">✕</button>
      </div>
      <h3>${escapeHTML(n.title)}</h3>
      <p>${escapeHTML(n.excerpt)}</p>
    </div>
  `).join('');

  document.getElementById('staffEventList').innerHTML = EVENTS.map((e,idx) => `
    <div class="event-card">
      <div class="ec-top">
        <span class="tag ${e.tagClass}">${e.tag}</span>
        <span class="ec-date mono">${MONTHS[e.month].slice(0,3)} ${e.day}</span>
        <button onclick="event.stopPropagation();deleteEvent(${idx})" style="background:none;border:none;color:var(--error);font-size:16px;cursor:pointer;">✕</button>
      </div>
      <h3>${e.title}</h3>
      <div class="ec-meta"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> ${e.time}</div>
      <div class="ec-meta"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ${e.location}</div>
    </div>
  `).join('');
}

function renderParentContent(){
  const resultNotices = NOTICES.filter(n => n.category === 'results' || n.tag === 'ACADEMIC');
  document.getElementById('parentName').textContent = parentProfile.name;
  document.getElementById('parentChildName').textContent = parentProfile.childName;
  document.getElementById('parentChildMeta').textContent = `${parentProfile.childLevel} · ${parentProfile.childRegNumber}`;
  document.getElementById('parentChildAvatar').src = parentProfile.childAvatar;
  document.getElementById('parentResultCount').textContent = resultNotices.length;
  document.getElementById('parentResultList').innerHTML = resultNotices.length
    ? resultNotices.map(noticeCardHTML).join('')
    : `<div class="empty-note">No result posts have been published for ${escapeHTML(parentProfile.childName)} yet.</div>`;
}

function renderStudentCategories(){
  document.getElementById('studentCategoryGrid').innerHTML = CATEGORIES.map(c=>`
    <div class="category-card ${studentSelectedCatId===c.id?'selected':''}" onclick="selectStudentCategory('${c.id}')">
      <div class="cat-icon" style="background:${c.color}">${c.icon}</div>
      <h3>${c.name}</h3>
      <div class="cat-sub">${c.sub}</div>
      <div class="cat-watermark" style="color:${c.color}">${c.watermark}</div>
    </div>
  `).join('');
}

function selectStudentCategory(id){
  if(studentSelectedCatId === id) {
    studentSelectedCatId = null;
    renderStudentCategories();
    document.getElementById('studentSearchResultsWrap').style.display = 'none';
    return;
  }
  studentSelectedCatId = id;
  renderStudentCategories();
  const cat = CATEGORIES.find(c=>c.id===id);
  const matches = NOTICES.filter(n=>n.category===id);
  document.getElementById('studentResultsLabel').textContent = cat.name + ' Notices';
  document.getElementById('studentSearchResultsWrap').style.display = 'block';
  document.getElementById('studentSearchResults').innerHTML = matches.length
    ? matches.map(noticeCardHTML).join('')
    : `<div class="empty-note">No active notices in this category yet.</div>`;
  document.getElementById('studentSearchResultsWrap').scrollIntoView({behavior:'smooth', block:'start'});
}

function onStudentSearch(q){
  q = q.trim().toLowerCase();
  if(!q){
    if(studentSelectedCatId) {
      document.getElementById('studentSearchResultsWrap').style.display = 'block';
      selectStudentCategory(studentSelectedCatId);
    } else {
      document.getElementById('studentSearchResultsWrap').style.display = 'none';
    }
    return;
  }
  const matches = NOTICES.filter(n =>
    n.title.toLowerCase().includes(q) ||
    n.excerpt.toLowerCase().includes(q) ||
    n.category.includes(q) ||
    n.tag.toLowerCase().includes(q)
  );
  document.getElementById('studentResultsLabel').textContent = `Results for "${q}"`;
  document.getElementById('studentSearchResultsWrap').style.display = 'block';
  document.getElementById('studentSearchResults').innerHTML = matches.length
    ? matches.map(noticeCardHTML).join('')
    : `<div class="empty-note">No notices match your search.</div>`;
}

function clearStudentSearch(){
  document.getElementById('studentSearchInput').value = '';
  studentSelectedCatId = null;
  renderStudentCategories();
  document.getElementById('studentSearchResultsWrap').style.display = 'none';
}

function renderHero(view){
  const heroId = view === 'public' ? 'heroPublic' : view === 'student' ? 'heroStudent' : 'hero';
  const dotsId = view === 'public' ? 'heroDotsPublic' : view === 'student' ? 'heroDotsStudent' : 'heroDots';

  const n = NOTICES.find(x=>x.id===heroOrder[heroIndex]);
  if(!n) return;

  const hero = document.getElementById(heroId);
  hero.style.backgroundImage = `linear-gradient(180deg, rgba(0,53,95,.1), rgba(0,53,95,.88)), url('${n.image}')`;
  hero.innerHTML = `<div class="hero-content">
      <span class="tag ${n.tagClass}">${n.tag}</span>
      <h2>${escapeHTML(n.title)}</h2>
      <p>${escapeHTML(n.excerpt)}</p>
    </div>`;

  const dots = document.getElementById(dotsId);
  dots.innerHTML = heroOrder.map((id,i)=>`<span class="${i===heroIndex?'active':''}" onclick="event.stopPropagation();heroIndex=${i};renderHero('${view}');resetHeroTimer();"></span>`).join('');
}

function shiftHero(dir){
  heroIndex = (heroIndex+dir+heroOrder.length)%heroOrder.length;
  const activeView = document.querySelector('.view.active')?.id;
  const view = activeView === 'view-public' ? 'public' : activeView === 'view-student' ? 'student' : 'public';
  renderHero(view);
  resetHeroTimer();
}

function resetHeroTimer(){
  clearInterval(heroTimer);
  heroTimer = setInterval(()=>shiftHero(1), 6000);
}

function updateStats(){
  if(currentUser && currentUser.role === 'student'){
    document.getElementById('studentStatSaved').textContent = savedIds.size;
    document.getElementById('studentStatNotices').textContent = NOTICES.length;
    document.getElementById('studentStatUrgent').textContent = NOTICES.filter(n=>n.tag==='URGENT').length;
  }
}

function init(){
  if(typeof hydrateStoredNotices === 'function') hydrateStoredNotices();
  refreshHeroOrder();
  setRole('student', document.querySelector('.role-tabs button.active'));

  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-public').classList.add('active');
  updateSidebar('public');
  renderPublicContent();

  document.addEventListener('click', function(e) {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if(window.innerWidth <= 768 && sidebar.classList.contains('open')) {
      if(!sidebar.contains(e.target) && !e.target.closest('.hamburger')) {
        toggleSidebar(false);
      }
    }
  });

  document.addEventListener('keydown', function(e) {
    if(e.key === 'Escape') {
      toggleSidebar(false);
      document.querySelectorAll('.modal-overlay.open').forEach(el => el.classList.remove('open'));
    }
  });

  if(window.lucide) setTimeout(()=>lucide.createIcons(), 100);
}

init();
