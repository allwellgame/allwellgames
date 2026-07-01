// UED100 Assessment 2 

document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Menu Interactivity (Responsive Drawer Toggle)
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navLinks.classList.toggle('active');
        });
    }

    // Client-Side Input Form Validation Engine (Secure Practices)
    const contactForm = document.getElementById('contactForm');
    
    // TARGET NEW FORM FIELDS HERE
    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const countryInput = document.getElementById('country');
    const emailInput = document.getElementById('email');
    const usageReasonInput = document.getElementById('usageReason');
    const messageInput = document.getElementById('message');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Prevent default structural submission actions initially
            
            let isFormValid = true;
            
            // 1. First Name Validation
            if (!firstNameInput || firstNameInput.value.trim().length < 2) {
                document.getElementById('firstNameError').textContent = "Please enter your first name.";
                if(firstNameInput) firstNameInput.classList.add("is-invalid");
                isFormValid = false;
            } else {
                document.getElementById('firstNameError').textContent = "";
                firstNameInput.classList.remove("is-invalid");
            }

            // 2. Last Name Validation
            if (!lastNameInput || lastNameInput.value.trim().length < 2) {
                document.getElementById('lastNameError').textContent = "Please enter your last name.";
                if(lastNameInput) lastNameInput.classList.add("is-invalid");
                isFormValid = false;
            } else {
                document.getElementById('lastNameError').textContent = "";
                lastNameInput.classList.remove("is-invalid");
            }

            // 3. Country Dropdown Validation
            if (!countryInput || countryInput.value === "") {
                document.getElementById('countryError').textContent = "Please select your country.";
                if(countryInput) countryInput.classList.add("is-invalid");
                isFormValid = false;
            } else {
                document.getElementById('countryError').textContent = "";
                countryInput.classList.remove("is-invalid");
            }

            // 4. Email Regex Pattern Structural Checks
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput || !emailPattern.test(emailInput.value.trim())) {
                document.getElementById('emailError').textContent = "Please provide a valid email (e.g. example@gmail.com).";
                if(emailInput) emailInput.classList.add("is-invalid");
                isFormValid = false;
            } else {
                document.getElementById('emailError').textContent = "";
                emailInput.classList.remove("is-invalid");
            }

            // 5. Usage Reason Dropdown Validation
            if (!usageReasonInput || usageReasonInput.value === "") {
                document.getElementById('usageError').textContent = "Please choose an option.";
                if(usageReasonInput) usageReasonInput.classList.add("is-invalid");
                isFormValid = false;
            } else {
                document.getElementById('usageError').textContent = "";
                usageReasonInput.classList.remove("is-invalid");
            }

            // 6. Case Message Validation
            if (!messageInput || messageInput.value.trim().length < 10) {
                document.getElementById('messageError').textContent = "Please write a bit more about your case (at least 10 characters).";
                if(messageInput) messageInput.classList.add("is-invalid");
                isFormValid = false;
            } else {
                document.getElementById('messageError').textContent = "";
                messageInput.classList.remove("is-invalid");
            }

            // Evaluation Successful
            if (isFormValid) {
                // Show your successful message box text block
                const successContainer = document.getElementById('formSuccess');
                if (successContainer) {
                    successContainer.style.display = 'block';
                }
                
                // Hide the form fields so the user sees it sent cleanly
                contactForm.style.display = 'none';

                // FORCE THE FORM TO SUBMIT NATURALLY TO FORMSPREE
                contactForm.submit(); 
                
                console.log("Secure verification checks completed. Form payload safely processed.");
            }
        });
    }
});