const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const statusDiv = document.getElementById('status');

// Text-to-Speech configuration
let speechSynthesis = window.speechSynthesis;
let spanishVoice = null;

// Initialize Spanish voice
function initVoice() {
    const voices = speechSynthesis.getVoices();
    // Buscar voz masculina en español
    spanishVoice = voices.find(v => v.lang === 'es-ES' && v.name.includes('Jorge')) ||
                   voices.find(v => v.lang === 'es-ES') ||
                   voices.find(v => v.lang.startsWith('es'));
    
    console.log('Voz seleccionada:', spanishVoice?.name || 'Voz por defecto');
}

// Speak text in Spanish
function speakText(text) {
    if (!voiceEnabled) return;
    if (!spanishVoice) initVoice();
    
    // Cancel any ongoing speech
    speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = spanishVoice;
    utterance.lang = 'es-ES';
    utterance.rate = 0.85; // Más lento y pesado como el Grinch
    utterance.pitch = 0.5; // Mucho más grave (voz del Grinch)
    utterance.volume = 1.0;
    
    speechSynthesis.speak(utterance);
}

// Load voices when available
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = initVoice;
}
setTimeout(initVoice, 100);

// Check server health on load
async function checkHealth() {
    try {
        const response = await fetch('/api/health');
        const data = await response.json();
        if (!data.configured) {
            statusDiv.textContent = '⚠️ Advertencia: Azure OpenAI no está configurado. Revisa tu archivo .env';
        }
    } catch (error) {
        statusDiv.textContent = '⚠️ Error: No se puede conectar con el servidor';
    }
}

// Add message to chat
function addMessage(text, isUser, isChristmasMode = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    if (!isUser && isChristmasMode) {
        messageDiv.classList.add('christmas-mode');
    }

    const prefix = isUser ? '<strong>Tú:</strong> ' : '<strong>El Grinch:</strong> ';
    
    // Add speaker icon for bot messages
    const speakerIcon = !isUser ? ' <span class="speaker-icon" title="Escuchar">🔊</span>' : '';
    messageDiv.innerHTML = prefix + escapeHtml(text) + speakerIcon;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Add click event to speaker icon
    if (!isUser) {
        const speaker = messageDiv.querySelector('.speaker-icon');
        if (speaker) {
            speaker.onclick = () => speakText(text);
            speaker.style.cursor = 'pointer';
            speaker.style.marginLeft = '8px';
        }
        
        // Auto-speak bot messages
        speakText(text);
    }
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Send message to backend
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message) return;

    // Disable input while processing
    userInput.disabled = true;
    sendBtn.disabled = true;
    statusDiv.textContent = '';

    // Add user message
    addMessage(message, true);
    userInput.value = '';

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }

        // Add bot response
        addMessage(data.message, false, data.isChristmasMode);

    } catch (error) {
        console.error('Error:', error);
        addMessage(`Error: ${error.message}. Asegúrate de que tu archivo .env esté configurado correctamente.`, false);
        statusDiv.textContent = '⚠️ Error al comunicarse con el servidor';
    } finally {
        // Re-enable input
        userInput.disabled = false;
        sendBtn.disabled = false;
        userInput.focus();
    }
}

// Voice control
const voiceToggle = document.getElementById('voiceToggle');
let voiceEnabled = true;

voiceToggle.addEventListener('click', () => {
    voiceEnabled = !voiceEnabled;
    voiceToggle.textContent = voiceEnabled ? '🔊' : '🔇';
    voiceToggle.classList.toggle('muted', !voiceEnabled);
    
    if (!voiceEnabled) {
        speechSynthesis.cancel();
    }
});

// Event listeners
sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Azure Speech-to-Text with microphone
const micBtn = document.getElementById('micBtn');
let isListening = false;

micBtn.addEventListener('click', async () => {
    if (isListening) return;
    
    isListening = true;
    micBtn.textContent = '🔴';
    micBtn.style.background = '#FF0000';
    statusDiv.textContent = '🎤 Escuchando... Habla ahora';
    
    try {
        // Get Speech token from backend
        const tokenResponse = await fetch('/api/speech-token');
        const { token, region } = await tokenResponse.json();
        
        // Use Speech SDK
        const SpeechSDK = window.SpeechSDK;
        
        const speechConfig = SpeechSDK.SpeechConfig.fromSubscription(token, region);
        speechConfig.speechRecognitionLanguage = 'es-ES';
        
        const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
        const recognizer = new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);
        
        recognizer.recognizeOnceAsync(
            result => {
                if (result.reason === SpeechSDK.ResultReason.RecognizedSpeech) {
                    userInput.value = result.text;
                    statusDiv.textContent = '✅ Texto reconocido: "' + result.text + '"';
                    setTimeout(() => sendMessage(), 500);
                } else {
                    statusDiv.textContent = '❌ No se pudo reconocer. Intenta de nuevo.';
                }
                recognizer.close();
                isListening = false;
                micBtn.textContent = '🎤';
                micBtn.style.background = '#FF4444';
            },
            error => {
                console.error('Error de reconocimiento:', error);
                statusDiv.textContent = '❌ Error: ' + error;
                recognizer.close();
                isListening = false;
                micBtn.textContent = '🎤';
                micBtn.style.background = '#FF4444';
            }
        );
    } catch (error) {
        console.error('Error:', error);
        statusDiv.textContent = '❌ Error al iniciar micrófono: ' + error.message;
        isListening = false;
        micBtn.textContent = '🎤';
        micBtn.style.background = '#FF4444';
    }
});

// Check health on load
checkHealth();

// Focus input on load
userInput.focus();
