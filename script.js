document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const isValid = validateForm();

        if (isValid) {
            successMessage.classList.add('show');
            contactForm.reset();
            // Hide the message after a few seconds
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 4000);
        }
    });

    const validateForm = () => {
        let isValid = true;

        // Reset all errors
        document.querySelectorAll('.error-message').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.form-group, input, textarea').forEach(el => el.classList.remove('error'));
        document.querySelectorAll('.radio-group').forEach(el => el.classList.remove('error'));


        // First Name
        const firstName = document.getElementById('firstName');
        if (firstName.value.trim() === '') {
            showError('firstNameError', 'This field is required');
            firstName.parentElement.classList.add('error');
            firstName.classList.add('error');
            isValid = false;
        }

        // Last Name
        const lastName = document.getElementById('lastName');
        if (lastName.value.trim() === '') {
            showError('lastNameError', 'This field is required');
            lastName.parentElement.classList.add('error');
            lastName.classList.add('error');
            isValid = false;
        }

        // Email
        const email = document.getElementById('email');
        if (email.value.trim() === '') {
            showError('emailError', 'This field is required');
            email.parentElement.classList.add('error');
            email.classList.add('error');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError('emailError', 'Please enter a valid email address');
            email.parentElement.classList.add('error');
            email.classList.add('error');
            isValid = false;
        }

        // Query Type
        const queryType = document.querySelector('input[name="queryType"]:checked');
        if (!queryType) {
            showError('queryTypeError', 'Please select a query type');
             document.querySelector('input[name="queryType"]').closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Message
        const message = document.getElementById('message');
        if (message.value.trim() === '') {
            showError('messageError', 'This field is required');
            message.parentElement.classList.add('error');
            message.classList.add('error');
            isValid = false;
        }

        // Consent
        const consent = document.getElementById('consent');
        if (!consent.checked) {
            showError('consentError', 'To submit this form, please consent to being contacted');
            consent.closest('.form-group').classList.add('error');
            isValid = false;
        }
        
        return isValid;
    };

    const showError = (elementId, message) => {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    };

    const isValidEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };
});
