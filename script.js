
const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const strength = document.getElementById("strength");
const strengthProgress = document.getElementById("strengthProgress");
const copyMessage = document.getElementById("copyMessage");

// Character sets
const characterSets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?"
};

// Cryptographically secure random integer
function randomInt(max) {
    const limit = Math.floor(4294967296 / max) * max;
    const array = new Uint32Array(1);

    do {
        crypto.getRandomValues(array);
    } while (array[0] >= limit);

    return array[0] % max;
}

// Generate secure random character
function randomCharacter(characters) {
    return characters[randomInt(characters.length)];
}

// Shuffle characters
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = randomInt(i + 1);

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// Update password length
lengthInput.addEventListener("input", function() {
    lengthValue.textContent = this.value;
});

// Generate password
function generatePassword() {

    const length = Number(lengthInput.value);

    const selectedSets = [];

    if (uppercase.checked) {
        selectedSets.push(characterSets.uppercase);
    }

    if (lowercase.checked) {
        selectedSets.push(characterSets.lowercase);
    }

    if (numbers.checked) {
        selectedSets.push(characterSets.numbers);
    }

    if (symbols.checked) {
        selectedSets.push(characterSets.symbols);
    }

    if (selectedSets.length === 0) {
        alert("Please select at least one character option!");
        return;
    }

    if (length < selectedSets.length) {
        alert("Password length must fit every selected character type.");
        return;
    }

    let passwordCharacters = [];

    // Include at least one character from each selected set
    selectedSets.forEach(set => {
        passwordCharacters.push(randomCharacter(set));
    });

    // Combine all selected character sets
    const allCharacters = selectedSets.join("");

    // Fill remaining positions
    while (passwordCharacters.length < length) {
        passwordCharacters.push(
            randomCharacter(allCharacters)
        );
    }

    // Shuffle password characters
    passwordCharacters = shuffle(passwordCharacters);

    const password = passwordCharacters.join("");

    passwordInput.value = password;

    updateStrength(password, selectedSets.length);

    copyMessage.textContent = "";
}

// Password strength indicator
function updateStrength(password, types) {

    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (types >= 2) score++;
    if (types >= 3) score++;
    if (types === 4) score++;

    let label = "Weak";
    let color = "#ef4444";
    let percentage = 25;

    if (score >= 3 && score < 5) {
        label = "Medium";
        color = "#f59e0b";
        percentage = 55;
    }

    if (score >= 5) {
        label = "Strong";
        color = "#16a34a";
        percentage = 100;
    }

    strength.textContent = label;
    strength.style.color = color;

    strengthProgress.style.width = percentage + "%";
    strengthProgress.style.background = color;
}

// Copy password
async function copyPassword() {

    if (!passwordInput.value) {
        copyMessage.textContent = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordInput.value);

        copyMessage.textContent = "✅ Password copied successfully!";

    } catch (error) {
        copyMessage.textContent =
            "Copy unavailable. Please select and copy the password manually.";
    }
}

// Generate button
generateBtn.addEventListener("click", generatePassword);

// Copy button
copyBtn.addEventListener("click", copyPassword);

// Generate initial password
generatePassword();
