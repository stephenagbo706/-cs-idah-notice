 function renderStudentCalendar(){
  const y = studentCalDate.getFullYear(), m = studentCalDate.getMonth();
  document.getElementById('studentCalMonthLabel').textContent = `${MONTHS[m]} ${y}`;
  document.getElementById('studentCalDow').innerHTML = DOW.map(d=>`<div class="cal-dow">${d}</div>`).join('');

  const firstDow = new Date(y,m,1).getDay();
  const daysInMonth = new Date(y,m+1,0).getDate();
  const todayReal = new Date();
  const isCurrentRealMonth = todayReal.getFullYear()===y && todayReal.getMonth()===m;

  let cells = '';
  for(let i=0;i<firstDow;i++) cells += `<div class="cal-cell empty"></div>`;
  for(let d=1; d<=daysInMonth; d++){
    const hasEvent = EVENTS.some(e=>e.day===d && e.month===m && e.year===y);
    const isToday = (isCurrentRealMonth && d===todayReal.getDate());
    cells += `<div class="cal-cell ${isToday?'today':''}" onclick="jumpToStudentDay(${d})">${d}${hasEvent?'<span class="cal-dot"></span>':''}</div>`;
  }
  document.getElementById('studentCalGrid').innerHTML = cells;
}

function shiftStudentMonth(dir){
  studentCalDate.setMonth(studentCalDate.getMonth()+dir);
  renderStudentCalendar();
}

function jumpToStudentDay(d){
  const ev = EVENTS.find(e=>e.day===d && e.month===studentCalDate.getMonth() && e.year===studentCalDate.getFullYear());
  if(ev){
    document.getElementById('studentEventList').scrollIntoView({behavior:'smooth'});
    showToast(`Event on ${MONTHS[studentCalDate.getMonth()]} ${d}`);
  }
}

function renderStudentEvents(){
  document.getElementById('studentActiveCount').textContent = EVENTS.length + ' Active';
  document.getElementById('studentEventList').innerHTML = EVENTS.map((e,idx)=>`
    <div class="event-card">
      <div class="ec-top">
        <span class="tag ${e.tagClass}">${e.tag}</span>
        <span class="ec-date mono">${MONTHS[e.month].slice(0,3)} ${e.day}</span>
      </div>
      <h3>${e.title}</h3>
      <div class="ec-meta"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> ${e.time}</div>
      <div class="ec-meta"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ${e.location}</div>
      <button class="btn btn-outline" style="width:100%;margin-top:10px;" onclick="addStudentToCalendar(${idx})"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4"/></svg> Add to Calendar</button>
    </div>
  `).join('');
}

function addStudentToCalendar(idx){
  const e = EVENTS[idx];
  const pad = n=>String(n).padStart(2,'0');
  const start = `${e.year}${pad(e.month+1)}${pad(e.day)}`;
  const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${e.title}\nDTSTART;VALUE=DATE:${start}\nLOCATION:${e.location}\nDESCRIPTION:${e.title} — ${e.time}\nEND:VEVENT\nEND:VCALENDAR`;
  const blob = new Blob([ics], {type:'text/calendar'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = e.title.replace(/\s+/g,'_') + '.ics';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Calendar event downloaded');
}

function openCreateEventModal(){
  if(!currentUser || currentUser.role !== 'staff'){
    showToast('Please sign in as staff to add events.');
    openLogin('staff');
    return;
  }
  document.getElementById('createEventForm').reset();
  document.getElementById('eventYear').value = new Date().getFullYear();
  openModal('createEventModal');
  setTimeout(() => document.getElementById('eventTitle')?.focus(), 0);
}

function createEvent(e){
  e.preventDefault();
  const title = document.getElementById('eventTitle').value.trim();
  const category = document.getElementById('eventCategory').value;
  const day = parseInt(document.getElementById('eventDay').value);
  const month = parseInt(document.getElementById('eventMonth').value) - 1;
  const year = parseInt(document.getElementById('eventYear').value);
  const time = document.getElementById('eventTime').value.trim();
  const location = document.getElementById('eventLocation').value.trim();

  if(!title || Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year) || !time || !location){
    showToast('Please fill in all required fields');
    return;
  }

  const tagMap = {
    'general': 'GENERAL',
    'seminars': 'EVENTS',
    'exams': 'EXAMS'
  };

  const tagClassMap = {
    'general': 'tag-general',
    'seminars': 'tag-events',
    'exams': 'tag-exam-schedule'
  };

  EVENTS.push({
    day, month, year,
    category,
    tag: tagMap[category] || 'GENERAL',
    tagClass: tagClassMap[category] || 'tag-general',
    title,
    time,
    location
  });

  closeModal('createEventModal');
  document.getElementById('createEventForm').reset();
  showToast('Event added successfully!');
  renderApp();
}

function deleteEvent(idx){
  if(confirm('Are you sure you want to delete this event?')){
    EVENTS.splice(idx, 1);
    showToast('Event deleted');
    renderApp();
  }
}
