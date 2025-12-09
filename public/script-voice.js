const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const micBtn = document.getElementById('micBtn');
const voiceToggle = document.getElementById('voiceToggle');
const statusDiv = document.getElementById('status');

// Azure Speech SDK (cargado desde CDN)
const SpeechSDK = window.SpeechSDK;
let voiceEnabled = true;
let isListening = false;

// Configuración de Azure Speech (se obtiene del servidor)
let speechConfig = null;

// Initialize Azure Speech
async function initSpeech() {
    try {
        const response = await fetch('/api/speech-config');
        const config = await response.json();
        
        speechConfig = SpeechSDK.SpeechConfig.fromSubscription(
            config.key,
            config.region
        );
        speechConfig.speechRecognitionLanguage = 'es-ES';
        speechConfig.speechSynthesisLanguage = 'es-ES';
        speechConfig.speechSynthesisVoiceName = 'es-ES-AlvaroNeural'; // Voz masculina gruñona
        
        console.log('Azure Speech inicializado correctamente');
    } catch (error) {
        console.error('Error inicializando Speech:', error);
        statusDiv.textContent = '⚠️ No se pudo inicializar Azure Speech. Verifica tu configuración.';
    }
}

// Speech-to-Text: Escuchar micrófono
async function listenToMicrophone() {
    if (!speechConfig) {
        statusDiv.textContent = '⚠️ Azure Speech no está configurado';
        return;
    }

    if (isListening) return;
    
    isListening = true;
    micBtn.textContent = '🔴';
    micBtn.disabled = true;
    statusDiv.textContent = '🎤 Escuchando...';

    const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
    const recognizer = new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);

    recognizer.recognizeOnceAsync(
        result => {
            isListening = false;
            micBtn.textContent = '🎤';
            micBtn.disabled = false;
            statusDiv.textContent = '';

            if (result.reason === SpeechSDK.ResultReason.RecognizedSpeech) {
                const text = result.text;
                userInput.value = text;
                console.log('Reconocido:', text);
                
                // Enviar automáticamente
                sendMessage();
            } else {
                statusDiv.textContent = '⚠️ No se pudo reconocer el audio';
            }
            
            recognizer.close();
        },
        error => {
            isListening = false;
            micBtn.textContent = '🎤';
            micBtn.disabled = false;
            statusDiv.textContent = '⚠️ Error: ' + error;
            console.error('Error de reconocimiento:', error);
            recognizer.close();
        }
    );
}

// Text-to-Speech: Hablar respuesta del Grinch
async function speakText(text) {
    if (!voiceEnabled || !speechConfig) return;

    const synthesizer = new SpeechSDK.SpeechSynthesizer(speechConfig);
    
    synthesizer.speakTextAsync(
        text,
        result => {
            if (result.reason === SpeechSDK.ResultReason.SynthesizingAudioCompleted) {
                console.log('Audio sintetizado correctamente');
            }
            synthesizer.close();
        },
        error => {
            console.error('Error en síntesis:', error);
            synthesizer.close();
        }
    );
}

// Check server health on load
async function checkHealth() {
    try {
        const response = await fetch('/api/health');
        const data = await response.json();
        if (!data.configured) {
            statusDiv.textContent = '⚠️ Advertencia: Azure OpenAI no está configurado';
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
        
        // Auto-speak bot messages using Azure Speech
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
    micBtn.disabled = true;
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
        micBtn.disabled = false;
        userInput.focus();
    }
}

// Voice control
voiceToggle.addEventListener('click', () => {
    voiceEnabled = !voiceEnabled;
    voiceToggle.textContent = voiceEnabled ? '🔊' : '🔇';
    voiceToggle.classList.toggle('muted', !voiceEnabled);
});

// Event listeners
micBtn.addEventListener('click', listenToMicrophone);
sendBtn.addEventListener('click', sendMessage);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

// Initialize
checkHealth();
initSpeech();
userInput.focus();
