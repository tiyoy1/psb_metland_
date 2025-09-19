document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-menu a');

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });


  const joinBtn = document.querySelector('.join-btn');
  const enrollBtn = document.querySelector('.enroll-btn');

  if (joinBtn) {
    joinBtn.addEventListener('click', function() {

      document.querySelector('#register').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }

  if (enrollBtn) {
    enrollBtn.addEventListener('click', function() {

      alert('Enrollment form will be available soon!');
    });
  }


  window.addEventListener('scroll', function() {
    const navigation = document.querySelector('.navigation');
    if (window.scrollY > 100) {
      navigation.style.background = 'rgba(255, 255, 255, 0.9)';
      navigation.style.backdropFilter = 'blur(10px)';
      navigation.style.padding = '10px 0';
      navigation.style.borderRadius = '10px';
    } else {
      navigation.style.background = 'transparent';
      navigation.style.backdropFilter = 'none';
      navigation.style.padding = '0';
      navigation.style.borderRadius = '0';
    }
  });

  
  const sections = document.querySelectorAll('section');
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  // Initialize first section
  const homeSection = document.querySelector('#home');
  if (homeSection) {
    homeSection.style.opacity = '1';
    homeSection.style.transform = 'translateY(0)';
  }
});

// Add parallax effect to background images
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('.background-image, .register-bg-image');
  
  parallaxElements.forEach(element => {
    const speed = 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// Add hover effects for major items
document.addEventListener('DOMContentLoaded', function() {
  const majorItems = document.querySelectorAll('.major-item');
  
  majorItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.02)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    item.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });
});
