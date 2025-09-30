document.addEventListener('DOMContentLoaded', function () {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const forms = document.querySelectorAll('.form');

    // Toggle between login and signup forms
    toggleButtons.forEach(button => {
        button.addEventListener('click', function () {
            const formToShow = this.getAttribute('data-form');

            // Update active button
            toggleButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Show selected form
            forms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${formToShow}-form`) {
                    form.classList.add('active');
                }
            });
        });
    });

    // Password visibility toggle
    function togglePasswordVisibility(input, toggle) {
        if (input.type === 'password') {
            input.type = 'text';
            toggle.classList.remove('fa-eye');
            toggle.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            toggle.classList.remove('fa-eye-slash');
            toggle.classList.add('fa-eye');
        }
    }

    document.querySelectorAll('.password-toggle').forEach(toggle => {
        toggle.addEventListener('click', function () {
            const input = this.previousElementSibling;
            togglePasswordVisibility(input, this);
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const signupForm = document.getElementById("signup-form");
    const loginForm = document.getElementById("login-form");

    // Handle Sign Up
    signupForm.addEventListener("submit", (e) => {
        // e.preventDefault();

        const name = signupForm.querySelector("input[name='name']").value;
        const email = signupForm.querySelector("input[name='email']").value;
        const phone = signupForm.querySelector("input[name='phone']").value;
        const password = signupForm.querySelector("input[name='password']").value;

        // Save to localStorage
        const userData = { name, email, phone, password };
        localStorage.setItem("user", JSON.stringify(userData));

        alert("Sign up successful! Now you can log in.");

        // signupForm.reset();
    });

    // Handle Login
    loginForm.addEventListener("submit", (e) => {
        // e.preventDefault();

        const username = loginForm.querySelector("input[name='username']").value;
        const password = loginForm.querySelector("input[name='password']").value;

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (!savedUser) {
            alert("No account found. Please sign up first!");
            return;
        }

        if ((username === savedUser.email || username === savedUser.name) &&
            password === savedUser.password) {
            alert("Login successful! 🎉");
        } else {
            alert("Invalid username or password!");
        }
    });
});
