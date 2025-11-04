$(document).ready(function() {
    // LOGIN
    $('#loginForm').submit(function(e) {
        e.preventDefault();
        
        var email = $('#loginEmail').val();
        var password = $('#loginPassword').val();

        $.ajax({
            url: 'api.php?action=login',
            type: 'POST',
            data: {
                email: email,
                password: password
            },
            success: function(response) {
                alert(response);
                if (response.trim() === "success") {
                    alert("Login successful!");
                    window.location.href = "dashboard.php";
                } else {
                    alert("Invalid email or password");
                }
            },
            error: function() {
                alert("Connection error. Please try again.");
            }
        });
    });

    // SIGNUP
    $('#signupForm').submit(function(e) {
        e.preventDefault();
        console.log('Signup form submitted');
        
        var formData = {
            firstname: $('#firstName').val(),
            lastname: $('#lastName').val(),
            phone: $('#phone').val(),
            birthdate: $('#birthday').val(),
            suffix: $('#suffix').val(),
            email: $('#signupEmail').val(),
            password: $('#password').val(),
            gender: $('input[name="gender"]:checked').val() || ''
        };

        console.log('Sending data to server...');
        
        $.ajax({
            url: 'api.php?action=signup',
            type: 'POST',
            data: formData,
            success: function(response) {
                console.log('Server response:', response);
                
                var cleanResponse = response.trim();
                if (cleanResponse === "success") {
                    window.alert("✅ Registration successful! You can now log in.");
                    $('#signupForm')[0].reset();
                    showLogin();
                } else if (cleanResponse === "exists") {
                    window.alert("⚠️ This email is already registered. Please use another one.");
                } else {
                    window.alert("❌ Registration failed. Please try again. Error: " + cleanResponse);
                    console.error('Unexpected response:', cleanResponse);
                }
            },
            error: function(xhr, status, error) {
                console.error('AJAX Error:', error);
                window.alert("❌ Connection error. Please try again.");
            }
        });
    });
});
