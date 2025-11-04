// Show/Hide functions for Login/Signup
function showSignup() {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('signupSection').classList.remove('hidden');
    document.getElementById('headerToggleBtn').textContent = 'LOG IN';
    document.getElementById('headerToggleBtn').onclick = showLogin;
}

function showLogin() {
    document.getElementById('signupSection').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');
    document.getElementById('headerToggleBtn').textContent = 'SIGN UP';
    document.getElementById('headerToggleBtn').onclick = showSignup;
}

// When the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Show appropriate section based on URL hash
    if (window.location.hash === '#signup') {
        showSignup();
    } else {
        showLogin();
    }

    // Handle login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            $.ajax({
                url: 'api.php?action=login',
                type: 'POST',
                data: {
                    email: email,
                    password: password
                },
                success: function(response) {
                    response = response.trim();
                    if (response === 'success') {
                        ztoast.success('✅ Login successful!');
                        setTimeout(() => window.location.href = 'dashboard.php', 1500);
                    } else {
                        ztoast.error('❌ Invalid email or password');
                    }
                },
                error: function() {
                    ztoast.error('❌ Server error. Please try again.');
                }
            });
        });
    }

    // Handle signup form password validation
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            // Get password and confirm password
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;

            // Validate password
            if (password !== confirmPassword) {
                e.preventDefault();
                ztoast.error('❌ Passwords do not match!');
                return false;
            }

            // Password validation rules
            const passwordRules = {
                len: password.length >= 8,
                upper: /[A-Z]/.test(password),
                lower: /[a-z]/.test(password),
                num: /[0-9]/.test(password),
                special: /[@#$%^&*]/.test(password),
                space: !/\s/.test(password)
            };

            // Check if all password rules pass
            const failedRules = Object.entries(passwordRules)
                .filter(([rule, passes]) => !passes)
                .map(([rule]) => rule);

            if (failedRules.length > 0) {
                e.preventDefault();
                ztoast.error('❌ Password does not meet all requirements!');
                return false;
            }
        });        // Password toggle functionality
        document.querySelectorAll('.toggle-password').forEach(toggle => {
            toggle.addEventListener('click', function() {
                const targetId = this.getAttribute('data-target');
                const input = document.getElementById(targetId);
                if (input) {
                    if (input.type === 'password') {
                        input.type = 'text';
                        this.classList.remove('fa-eye');
                        this.classList.add('fa-eye-slash');
                    } else {
                        input.type = 'password';
                        this.classList.remove('fa-eye-slash');
                        this.classList.add('fa-eye');
                    }
                }
            });
        });

        // Password validation
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirmPassword');
        const rules = {
            len: /.{8,}/,
            upper: /[A-Z]/,
            lower: /[a-z]/,
            num: /[0-9]/,
            special: /[!@#$%^&*]/,
            space: /^\S*$/
        };

        function validatePassword() {
            if (!password || !confirmPassword) return;

            let allValid = true;
            // Check each rule
            for (let rule in rules) {
                const element = document.getElementById(rule);
                if (!element) continue;
                
                const isValid = rules[rule].test(password.value);
                if (isValid) {
                    element.classList.add('valid');
                } else {
                    element.classList.remove('valid');
                    allValid = false;
                }
            }

            // Check password match
            const passwordsMatch = password.value === confirmPassword.value && confirmPassword.value !== '';
            
            // Update confirm password field style
            if (passwordsMatch) {
                confirmPassword.style.borderColor = '#059669';
            } else if (confirmPassword.value !== '') {
                confirmPassword.style.borderColor = '#dc2626';
            } else {
                confirmPassword.style.borderColor = '';
            }
        }

        // Add input listeners
        if (password) {
            password.addEventListener('input', validatePassword);
        }
        if (confirmPassword) {
            confirmPassword.addEventListener('input', validatePassword);
        }
    }
});