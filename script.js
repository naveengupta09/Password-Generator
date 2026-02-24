// Character sets
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// DOM Elements
const passwordLengthInput = document.getElementById('passwordLength');
const lengthValue = document.getElementById('lengthValue');
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox = document.getElementById('numbers');
const symbolsCheckbox = document.getElementById('symbols');
const passwordOutput = document.getElementById('passwordOutput');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const messageElement = document.getElementById('message');

// Update length display
passwordLengthInput.addEventListener('input', (e) => {
    lengthValue.textContent = e.target.value;
});

// Generate password
function generatePassword() {
    const length = parseInt(passwordLengthInput.value);
    
    // Check if at least one option is selected
    if (!uppercaseCheckbox.checked && !lowercaseCheckbox.checked && 
        !numbersCheckbox.checked && !symbolsCheckbox.checked) {
        showMessage('Please select at least one character type!', 'error');
        return;
    }

    // Build character set
    let characters = '';
    if (uppercaseCheckbox.checked) characters += UPPERCASE;
    if (lowercaseCheckbox.checked) characters += LOWERCASE;
    if (numbersCheckbox.checked) characters += NUMBERS;
    if (symbolsCheckbox.checked) characters += SYMBOLS;

    // Generate password
    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    passwordOutput.value = password;
    showMessage('Password generated successfully!', 'success');
}

// Copy password to clipboard
function copyPassword() {
    if (!passwordOutput.value) {
        showMessage('Please generate a password first!', 'error');
        return;
    }

    navigator.clipboard.writeText(passwordOutput.value).then(() => {
        showMessage('Password copied to clipboard!', 'success');
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = 'Copy';
        }, 2000);
    }).catch(() => {
        showMessage('Failed to copy password!', 'error');
    });
}

// Show message
function showMessage(text, type) {
    messageElement.textContent = text;
    messageElement.className = `message ${type}`;
    
    if (type === 'success') {
        setTimeout(() => {
            messageElement.textContent = '';
            messageElement.className = 'message';
        }, 3000);
    }
}

// Event listeners
generateBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyPassword);

// Generate password on Enter key
passwordLengthInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generatePassword();
    }
});

// Generate initial password
generatePassword();
