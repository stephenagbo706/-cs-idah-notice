let studentProfile = {
  fullName: 'Okama',
  regNumber: 'CS/24/0187',
  department: 'Computer Science',
  course: 'ND Computer Science',
  level: 'ND2',
  avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmAkluRDQc6zWNeZmuBW6JX3JXg3hGpBwesaRLGKsWlA&s=10'
};

function openEditProfileModal(){
  if(!currentUser || currentUser.role !== 'student'){
    showToast('Student access required');
    return;
  }
  document.getElementById('editFullName').value = studentProfile.fullName;
  document.getElementById('editRegNumber').value = studentProfile.regNumber;
  document.getElementById('editDepartment').value = studentProfile.department;
  document.getElementById('editCourse').value = studentProfile.course;
  document.getElementById('editLevel').value = studentProfile.level;
  document.getElementById('editProfileAvatar').src = studentProfile.avatar;
  openModal('editProfileModal');
}

function saveProfile(e){
  e.preventDefault();
  const fullName = document.getElementById('editFullName').value.trim();
  const regNumber = document.getElementById('editRegNumber').value.trim();
  const department = document.getElementById('editDepartment').value;
  const course = document.getElementById('editCourse').value;
  const level = document.getElementById('editLevel').value;

  if(!fullName || !regNumber){
    showToast('Please fill in all required fields');
    return;
  }

  studentProfile.fullName = fullName;
  studentProfile.regNumber = regNumber;
  studentProfile.department = department;
  studentProfile.course = course;
  studentProfile.level = level;

  if(currentUser && currentUser.role === 'student'){
    currentUser.name = fullName;
    currentUser.level = level;
    currentUser.avatar = studentProfile.avatar;
  }

  closeModal('editProfileModal');
  showToast('Profile updated successfully!');
  renderApp();
}

function changeAvatar(type){
  const img = document.getElementById('editProfileAvatar');
  const randomId = Math.floor(Math.random() * 100);
  if(type === 'male'){
    img.src = `https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg=${randomId + 10}`;
  } else if(type === 'female'){
    img.src = `https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg=${randomId + 40}`;
  } else {
    img.src = `https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg=${randomId}`;
  }
  studentProfile.avatar = img.src
}

function openStudentSaved(){
  if(savedIds.size===0){ showToast('No saved notices yet. Tap the bookmark icon on any notice to save it.'); return; }
  switchTab('view-student-browse');
  document.getElementById('studentSearchInput').value = '';
  document.getElementById('studentResultsLabel').textContent = `Saved Notices (${savedIds.size})`;
  document.getElementById('studentSearchResultsWrap').style.display='block';
  document.getElementById('studentSearchResults').innerHTML = NOTICES.filter(n=>savedIds.has(n.id)).map(noticeCardHTML).join('');
  studentSelectedCatId = null;
  renderStudentCategories();
}