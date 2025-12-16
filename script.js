document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const rememberMe = document.getElementById('remember');
    const loginButton = document.getElementById('loginButton');
    const passwordError = document.getElementById('passwordError');
    const errorBanner = document.getElementById('errorBanner');

    // Load saved credentials if "Remember me" was checked
    const savedEmail = localStorage.getItem('savedEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberMe.checked = true;
        passwordInput.focus();
    }

    // Validate email format in real-time
    emailInput.addEventListener('input', validateEmail);
    
    // Validate password in real-time
    passwordInput.addEventListener('input', validatePassword);

    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            return false;
        }
        
        if (!emailRegex.test(email)) {
            showError('Please enter a valid email address');
            return false;
        }
        
        clearError();
        return true;
    }

    function validatePassword() {
        const password = passwordInput.value;
        
        if (!password) {
            passwordError.textContent = '';
            return false;
        }
        
        if (password.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters long';
            return false;
        }
        
        passwordError.textContent = '';
        return true;
    }

    function showError(message) {
        errorBanner.textContent = message;
        errorBanner.style.display = 'block';
        setTimeout(() => {
            errorBanner.style.display = 'none';
        }, 5000);
    }

    function clearError() {
        errorBanner.style.display = 'none';
    }

    function setLoading(isLoading) {
        if (isLoading) {
            loginButton.disabled = true;
            loginButton.classList.add('loading');
        } else {
            loginButton.disabled = false;
            loginButton.classList.remove('loading');
        }
    }

    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        const password = passwordInput.value;
        
        // Validate form
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        
        if (!isEmailValid || !isPasswordValid) {
            showError('Please correct the errors in the form');
            return;
        }
        
        // Save email to localStorage if "Remember me" is checked
        if (rememberMe.checked) {
            localStorage.setItem('savedEmail', email);
        } else {
            localStorage.removeItem('savedEmail');
        }
        
        // Show loading state
        setLoading(true);
        
        try {
            // In a real application, you would make an API call here
            // For demo purposes, we'll simulate a network request
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Redirect to the target URL
            window.location.href = 'https://projecte-commercesite.netlify.app';
            
        } catch (error) {
            console.error('Login error:', error);
            showError('An error occurred. Please try again.');
            setLoading(false);
        }
    });

    // Handle "Forgot Password" link
    document.querySelector('.forgot-password')?.addEventListener('click', function(e) {
        e.preventDefault();
        showError('Please contact support to reset your password.');
    });
});
