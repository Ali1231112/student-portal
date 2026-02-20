(function(){
  // Simple client-side authentication for Vercel
  // Store user session in sessionStorage
  
  function initAuth(){
    // Initialize user display
    updateAuth();
    
    // Handle login form submission
    var loginForm = document.getElementById('loginForm');
    if(loginForm){
      loginForm.addEventListener('submit', function(e){
        e.preventDefault();
        openLoginModal();
      });
    }
    
    // Wire login/signup buttons
    var openLogin = document.getElementById('open-login');
    if(openLogin) {
      openLogin.addEventListener('click', function(e){ 
        e.preventDefault(); 
        openLoginModal(); 
      });
    }
    
    var openSignup = document.getElementById('open-signup');
    if(openSignup) {
      openSignup.addEventListener('click', function(e){ 
        e.preventDefault(); 
        openSignupModal(); 
      });
    }
    
    // Handle enroll button
    var enrollBtn = document.getElementById('enroll-btn');
    if(enrollBtn) {
      enrollBtn.addEventListener('click', function(e){
        e.preventDefault();
        if(isLoggedIn()){
          window.location.href = 'dashboard.html';
        } else {
          openLoginModal();
        }
      });
    }
  }
  
  function updateAuth(){
    var el = document.getElementById('auth-links');
    if(el){
      var user = getCurrentUser();
      if(user){
        var username = user.username || user.email || 'User';
        el.innerHTML = '<span class="nav-user">'+username+'</span> <a href="#" id="logout-btn" class="nav-link">Logout</a>';
        var logoutBtn = document.getElementById('logout-btn');
        if(logoutBtn) {
          logoutBtn.addEventListener('click', function(e){ 
            e.preventDefault(); 
            logout(); 
          });
        }
      } else {
        el.innerHTML = '<a href="index.html" id="login-link" class="nav-link">Login</a>';
      }
    }
    
    // Update user display in navbar
    var userDisplay = document.getElementById('userDisplay');
    if(userDisplay){
      var user = getCurrentUser();
      if(user){
        userDisplay.textContent = user.username || user.email.split('@')[0] || 'Student';
      }
    }
  }
  
  function openLoginModal(){
    var username = prompt('Enter Student ID (or email):');
    if(!username) return;
    
    var password = prompt('Enter Password:');
    if(!password) return;
    
    // Demo credentials
    var validUsers = {
      'student1': 'pass123',
      'student2': 'pass123',
      'demo': 'demo123'
    };
    
    if(validUsers[username] && validUsers[username] === password){
      var user = {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        username: username,
        email: username + '@student.edu',
        loginTime: new Date().toISOString()
      };
      
      sessionStorage.setItem('currentUser', JSON.stringify(user));
      updateAuth();
      window.location.href = 'dashboard.html';
    } else {
      alert('Invalid credentials. Try:\nUsername: student1\nPassword: pass123');
    }
  }
  
  function openSignupModal(){
    var email = prompt('Enter your email:');
    if(!email) return;
    
    var username = prompt('Create a username:');
    if(!username) return;
    
    var password = prompt('Create a password:');
    if(!password) return;
    
    // Create new user
    var newUser = {
      id: 'user_' + Math.random().toString(36).substr(2, 9),
      username: username,
      email: email,
      createdAt: new Date().toISOString()
    };
    
    sessionStorage.setItem('currentUser', JSON.stringify(newUser));
    alert('Account created successfully! Welcome, ' + username);
    updateAuth();
    window.location.href = 'dashboard.html';
  }
  
  // Public functions
  window.getCurrentUser = function(){
    var userStr = sessionStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  };
  
  window.isLoggedIn = function(){
    return window.getCurrentUser() !== null;
  };
  
  window.getUserDisplayName = function(){
    var user = window.getCurrentUser();
    if(!user) return 'Guest';
    return user.username || user.email.split('@')[0] || 'Student';
  };
  
  window.logout = function(){
    sessionStorage.removeItem('currentUser');
    updateAuth();
    window.location.href = 'index.html';
  };
  
  window.checkAuth = function(){
    if(!window.isLoggedIn()){
      alert('Please login first');
      window.location.href = 'index.html';
      return null;
    }
    return window.getCurrentUser();
  };
  
  // Initialize on page load
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initAuth);
  } else {
    initAuth();
  }
})();