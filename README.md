# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- Complete the form and see a success toast message upon successful submission
- Receive form validation messages if:
  - A required field has been missed
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Vanilla JavaScript

### What I learned

This project was a great exercise in form creation and validation. The main focus was on creating a clean, responsive layout using CSS Grid and Flexbox to handle the two-column design on desktop and a single-column layout on mobile.

A significant part of the project was implementing client-side validation with JavaScript. I learned how to check for various conditions (required fields, email format, checkbox consent) and dynamically display or hide error messages. This involved manipulating the DOM to add and remove CSS classes to show visual feedback to the user.

Finally, styling the radio buttons and success "toast" message to match the design provided valuable practice in creating custom-styled components that are both functional and visually appealing.

```js
const validateForm = () => {
    let isValid = true;
    // ... (reset errors)

    // First Name
    const firstName = document.getElementById('firstName');
    if (firstName.value.trim() === '') {
        showError('firstNameError', 'This field is required');
        firstName.parentElement.classList.add('error');
        isValid = false;
    }

    // ... (other validations)
    
    return isValid;
};
```

## Author

- Frontend Mentor - https://www.frontendmentor.io/profile/kris-sand0

## Acknowledgments

This project was completed as part of the [Frontend Mentor](https://www.frontendmentor.io) curriculum. The provided designs and requirements were essential for the final result.