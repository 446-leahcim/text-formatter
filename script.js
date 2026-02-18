const container = document.querySelector('.container');
let outputDiv = document.getElementById('output');
if (!outputDiv) {
    outputDiv = document.createElement('div');
    outputDiv.id = 'output';
    outputDiv.style.marginTop = '10px';
    container.appendChild(outputDiv);
}

// Helper to get textarea value
function getInputText() {
    return document.getElementById('inputText').value;
}

// Function 1: Convert Text to Uppercase
function convertToUppercase() {
    const text = getInputText();
    outputDiv.innerText = text.toUpperCase();
    countCharacters();
}

// Function 2: Convert Text to Lowercase
function convertToLowercase() {
    const text = getInputText();
    outputDiv.innerText = text.toLowerCase();
    countCharacters();
}

// Function 3: Capitalize Each Word
function capitalizeEachWord() {
    const text = getInputText();
    const words = text.split(' ');
    const capitalized = words.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
    outputDiv.innerText = capitalized;
    countCharacters();
}

// Function 4: Remove Extra Spaces
function removeExtraSpaces() {
    const text = getInputText();
    const cleaned = text.trim().replace(/\s+/g, ' ');
    outputDiv.innerText = cleaned;
    countCharacters();
}

// Function 5: Replace a Word
function replaceWord() {
    const text = getInputText();
    const wordToReplace = prompt('Enter the word to replace:');
    const replacementWord = prompt('Enter the replacement word:');
    const replaced = text.replaceAll(wordToReplace, replacementWord);
    outputDiv.innerText = replaced;
    countCharacters();
}

// Function 6: Count Characters
function countCharacters() {
    let chars = outputDiv.innerText.length;
    let charCountDiv = document.getElementById('charCount');
    if (!charCountDiv) {
        charCountDiv = document.createElement('div');
        charCountDiv.id = 'charCount';
        charCountDiv.style.marginTop = '5px';
        container.appendChild(charCountDiv);
    }
    charCountDiv.innerText = 'Character count: ' + chars;
}

// Add buttons for all functions
function addButton(id, text, handler) {
    let btn = document.getElementById(id);
    if (!btn) {
        btn = document.createElement('button');
        btn.id = id;
        btn.innerText = text;
        container.appendChild(btn);
    }
    btn.onclick = handler;
}

addButton('uppercase', 'Uppercase', convertToUppercase);
addButton('lowercase', 'Lowercase', convertToLowercase);
addButton('capitalize', 'Capitalize Each Word', capitalizeEachWord);
addButton('removeSpaces', 'Remove Extra Spaces', removeExtraSpaces);
addButton('replace', 'Replace Word', replaceWord);
