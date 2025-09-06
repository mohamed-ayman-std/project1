
if (window.location.pathname.endsWith('home.html')) {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (!isLoggedIn || isLoggedIn !== 'true') {
            window.location.href = 'login.html'; 
        }
}


if (window.location.pathname.endsWith('login.html')) {
    document.addEventListener('DOMContentLoaded', function () {
        const form = document.querySelector('.login-form');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                
                localStorage.setItem('isLoggedIn', 'true');
                window.location.href = 'home.html';
            });
        }
    });
}


if (window.location.pathname.endsWith('signup.html')) {
    document.addEventListener('DOMContentLoaded', function () {
        const form = document.querySelector('.signup-form');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
               
                localStorage.setItem('isLoggedIn', 'true');
                window.location.href = 'home.html';
            });
        }
    });
}


document.addEventListener('DOMContentLoaded', function () {
   
    document.querySelectorAll('a[href="index.html"], .logout').forEach(logoutEl => {
        logoutEl.addEventListener('click', function (e) {
            
            localStorage.clear();
            
            sessionStorage.clear();
            
        });
    });
});

document.querySelectorAll('.activity').forEach(el => {
    el.addEventListener('click', () => {
        alert('نشاط قادم قريباً!');
    });
});



document.addEventListener("DOMContentLoaded", function() {

    const logoutButton = document.querySelector('.logout');
    if (logoutButton) {
        logoutButton.addEventListener('click', function() {
            window.location.href = 'about.html'; 
        });
    }

    
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Viewing course details...'); 
        });
    });

    
    const quizButtons = document.querySelectorAll('.quiz-btn');
    quizButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Starting the quiz...'); 
        });
    });

    
    const enrollButtons = document.querySelectorAll('.enroll-btn');
    enrollButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Enrolling in the course...'); 
        });
    });
});



function applyTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    if (theme === 'dark') {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
}
document.addEventListener('DOMContentLoaded', applyTheme);


if (window.location.pathname.endsWith('setting.html')) {
    document.addEventListener('DOMContentLoaded', function () {
        const themeSelect = document.getElementById('theme');
        if (themeSelect) {
            themeSelect.value = localStorage.getItem('theme') || 'light';
            themeSelect.addEventListener('change', function () {
                localStorage.setItem('theme', themeSelect.value);
                applyTheme();
            });
        }

        const form = document.querySelector('.settings-form');
        if (form) {
            form.addEventListener('submit', function (e) {
                e.preventDefault();
                localStorage.setItem('theme', document.getElementById('theme').value);
                applyTheme();
                alert('تم حفظ التغييرات!');
            });
        }
    });
}




document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.logo img, #logo1 img').forEach(img => {
        img.addEventListener('mouseenter', () => {
            img.style.transition = 'transform 0.5s cubic-bezier(.4,0,.2,1)';
            img.style.transform = 'rotate(-10deg) scale(1.12)';
        });
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'rotate(0deg) scale(1)';
        });
    });
});


document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.sidebar .icon').forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.transition = 'transform 0.3s cubic-bezier(.4,0,.2,1)';
            icon.style.transform = 'scale(1.25) rotate(-8deg)';
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
});


document.querySelectorAll('.activity').forEach(el => {
    el.addEventListener('click', () => {
        el.style.transition = 'transform 0.2s cubic-bezier(.4,0,.2,1)';
        el.style.transform = 'scale(1.2) rotate(8deg)';
        setTimeout(() => {
            el.style.transform = 'scale(1) rotate(0deg)';
        }, 250);
        alert('نشاط قادم قريباً!');
    });
});


document.querySelectorAll('button, .view-btn, .quiz-btn, .enroll-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        btn.style.transition = 'transform 0.15s cubic-bezier(.4,0,.2,1)';
        btn.style.transform = 'scale(0.93)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 180);
    });
});