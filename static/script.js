// Toast notification system for short validation feedback.
function createToast(message) {
    // Ensure a single container exists for stacking toasts
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }

    // Keep a small stack so repeated clicks always create a fresh toast instead of extending the previous one.
    const existingToasts = toastContainer.querySelectorAll('.validation-toast');
    if (existingToasts.length >= 3) {
        existingToasts[0].remove();
    }

    // Build the toast element with a subtle glassy style
    const toast = document.createElement('div');
    toast.className = 'validation-toast';
    toast.textContent = message;

    toastContainer.appendChild(toast);

    // Each toast gets its own timer so repeated clicks add a new notification.
    setTimeout(() => {
        if (!toast.isConnected) return;
        toast.style.animation = 'fadeOutToast 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, 4000);
}

// Simple form validation used before sending analysis requests.
function validateForm() {
    const goalInput = document.querySelector('.goal-input');
    const codeEditor = document.querySelector('.code-editor');
    const languageSelector = document.getElementById('language-selector');

    const missingItems = [];

    if (!goalInput || !goalInput.value.trim()) {
        missingItems.push('goal');
    }

    if (!editor || !editor.getValue().trim()) {
        missingItems.push('code');
    }

    if (!languageSelector || !languageSelector.value) {
        missingItems.push('language');
    }

    if (missingItems.length > 0) {
        // Build a readable missing-items message and show toast
        let errorMessage = '⚠️ Missing: ';
        const itemNames = [];
        if (missingItems.includes('goal')) itemNames.push('goal');
        if (missingItems.includes('code')) itemNames.push('code');
        if (missingItems.includes('language')) itemNames.push('language');
        errorMessage += itemNames.join(', ');

        createToast(errorMessage);
        return false;
    }

    return true;
}

// Initialise CodeMirror editor and language selector 
const languageSelector = document.getElementById('language-selector');
const languageModes = {
    python: 'python',
    c: 'text/x-csrc',
    cpp: 'text/x-c++src',
};

const editor = CodeMirror.fromTextArea(document.querySelector('.code-editor'), {
    lineNumbers: true,
    mode: languageModes[languageSelector ? languageSelector.value : 'python'],
    theme: 'material-darker',
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: true,
    lineWrapping: true,
});

function updateEditorLanguage(language) {
    const mode = languageModes[language] || languageModes.python;
    editor.setOption('mode', mode);
}

if (languageSelector) {
    languageSelector.addEventListener('change', (event) => {
        updateEditorLanguage(event.target.value);
    });
}

// Populate the hint panel with an initial friendly message
function defaultHintMessage() {
    const hintBody = document.querySelector('.hint-body');
    hintBody.innerHTML = `<div class="hint-icon">💬</div>
                          <div class="hint-text">Your hints will appear here<br>Analyse your code to get started.</div>`;
}

// Set the initial hint content on page load
defaultHintMessage();

// Adding function that highlight the line number in the editor based on the feedback received from the backend.
function highlightErrorLine(line_numbers) {
    for (let i = 0; i < line_numbers.length; i++) {
        editor.addLineClass(line_numbers[i] - 1, 'background', 'error-line');
    }
}

// Clear all highlighted error lines in the editor
function clearErrorHighlight() {
    const lineCount = editor.lineCount();
    for (let i = 0; i < lineCount; i++) {
        editor.removeLineClass(i, 'background', 'error-line');
    }
}

// Show a loading state while the backend analyzes code
function setHintLoadingState() {
    const hintBody = document.querySelector('.hint-body');
    const analyseButton = document.querySelector('.analyse-code-btn');

    if (hintBody) {
        hintBody.innerHTML = `
            <div class="hint-loading">
                <div class="loading-spinner" aria-hidden="true"></div>
                <div class="hint-loading-text">Analyzing your code…</div>
            </div>
        `;
    }

    if (analyseButton) {
        analyseButton.disabled = true;
        analyseButton.innerHTML = `
            <span class="analyse-code-icon">⏳</span>
            <span>Analyzing...</span>
        `;
    }
}

// Restore the analyse button to its default state
function resetHintButtonState() {
    const analyseButton = document.querySelector('.analyse-code-btn');

    if (analyseButton) {
        analyseButton.disabled = false;
        analyseButton.innerHTML = `
            <span class="analyse-code-icon">✦</span>
            <span>Analyse Code</span>
        `;
    }
}

// Wire analyze button to send code + goal to backend and show hints
document.querySelector('.analyse-code-btn').addEventListener('click', async () => {
    // Validate form before proceeding
    if (!validateForm()) {
        return;
    }

    clearErrorHighlight();
    setHintLoadingState();

    const code = editor.getValue();
    // Read goal text and language selection.
    const goalInput = document.querySelector('.goal-input');
    const goalText = goalInput.value;
    const goalLang = languageSelector.value;

    try {
        const response = await fetch('/debugger', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ code: code, goal: goalText, language: goalLang }),
        });

        if (!response.ok) {
            throw new Error('Unable to analyze code right now.');
        }

        const data = await response.json();
        if (data['line_numbers'] && data.feedback_text) {
            highlightErrorLine(data['line_numbers']);
            const hintBody = document.querySelector('.hint-body');
            hintBody.innerHTML = `
                <div class="hint-line-number">Line: ${data['line_numbers'].join(', ')}</div>
                <div class="hint-api-response">${data.feedback_text}</div>
            `;
        } else {
            defaultHintMessage();
        }
    } catch (error) {
        const hintBody = document.querySelector('.hint-body');
        hintBody.innerHTML = `
            <div class="hint-loading">
                <div class="hint-loading-text">${error.message}</div>
            </div>
        `;
    } finally {
        resetHintButtonState();
    }
});
 