let currentUser = null;
let selectedRole = 'student';
let savedIds = new Set();

const STUDENT_CREDENTIALS = { id:'CS/24/0187', password:'password123' };
const STAFF_CREDENTIALS = { id:'STAFF/001', password:'admin123' };
const PARENT_CREDENTIALS = { id:'PARENT/001', password:'parent123' };
const parentProfile = {
  name: 'Mr. Okama',
  childName: 'Okama',
  childRegNumber: 'CS/24/0187',
  childLevel: 'ND2',
  childAvatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmAkluRDQc6zWNeZmuBW6JX3JXg3hGpBwesaRLGKsWlA&s=10'
};

function openLogin(role = 'student'){
  const tab = document.querySelector(`.role-tabs button[data-role="${role}"]`);
  setRole(role, tab);
  switchTab('view-login');
  setTimeout(() => document.getElementById('loginId')?.focus(), 0);
}

function setRole(role, btn){
  selectedRole = role;
  document.querySelectorAll('.role-tabs button').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  document.getElementById('loginError').textContent = '';

  const idGroup = document.getElementById('loginIdGroup');
  const passwordGroup = document.getElementById('loginPasswordGroup');
  const roleTitle = document.getElementById('loginRoleTitle');
  const roleDescription = document.getElementById('loginRoleDescription');

  if(role === 'public'){
    roleTitle.textContent = 'Public Access';
    roleDescription.textContent = 'Continue as a guest to read public departmental notices.';
    idGroup.style.display = 'none';
    passwordGroup.style.display = 'none';
    document.getElementById('loginBtn').textContent = 'Continue as Guest';
  } else {
    const roleText = role.charAt(0).toUpperCase() + role.slice(1);
    roleTitle.textContent = `${roleText} Login`;
    roleDescription.textContent = role === 'student'
      ? 'Sign in with your student ID to view your dashboard.'
      : role === 'staff'
        ? 'Sign in with your staff ID to manage notices and events.'
        : 'Sign in to view your child result notices and academic updates.';
    idGroup.style.display = 'block';
    passwordGroup.style.display = 'block';
    document.getElementById('loginIdLabel').textContent = `${roleText} ID`;
    document.getElementById('loginId').placeholder = `Enter your ${roleText} ID`;
    document.getElementById('loginId').value = role === 'student'
      ? STUDENT_CREDENTIALS.id
      : role === 'staff'
        ? STAFF_CREDENTIALS.id
        : PARENT_CREDENTIALS.id;
    document.getElementById('loginPassword').value = role === 'student'
      ? STUDENT_CREDENTIALS.password
      : role === 'staff'
        ? STAFF_CREDENTIALS.password
        : PARENT_CREDENTIALS.password;
    document.getElementById('loginBtn').textContent = 'Sign In';
  }
}

function handleLogin(e){
  e.preventDefault();
  const errorEl = document.getElementById('loginError');
  const btn = document.getElementById('loginBtn');

  if(selectedRole === 'public'){
    currentUser = { role:'public', name:'Guest' };
    errorEl.textContent = '';
    showToast('Welcome to the public notice board!');
    renderApp();
    return;
  }

  const id = document.getElementById('loginId').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  if(!id || !password){
    errorEl.textContent = 'Please enter both ID and password.';
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<span class="spinner"></span> Signing in...';

  setTimeout(() => {
    let user = null;
    if(selectedRole === 'student' && id === STUDENT_CREDENTIALS.id && password === STUDENT_CREDENTIALS.password){
      user = { id, name: studentProfile.fullName, role:'student', level: studentProfile.level, avatar: studentProfile.avatar };
    } else if(selectedRole === 'staff' && id === STAFF_CREDENTIALS.id && password === STAFF_CREDENTIALS.password){
      user = { id, name:'Dr. Silas Okon', role:'staff', level:'Senior Lecturer', avatar:'https://i.pravatar.cc/160?img=12' };
    } else if(selectedRole === 'parent' && id === PARENT_CREDENTIALS.id && password === PARENT_CREDENTIALS.password){
      user = { id, name: parentProfile.name, role:'parent', level:'Guardian', avatar:'https://i.pravatar.cc/160?img=55' };
    }

    if(user){
      currentUser = user;
      errorEl.textContent = '';
      showToast(`Welcome, ${user.name}!`);
      renderApp();
    } else {
      errorEl.textContent = 'Invalid credentials. Please check your ID and password.';
      btn.disabled = false;
      btn.innerHTML = 'Sign In';
    }
  }, 800);
}

function logout(){
  currentUser = null;
  document.getElementById('loginBtn').disabled = false;
  document.getElementById('loginBtn').innerHTML = 'Sign In';
  renderApp();
  showToast('Logged out successfully');
}
