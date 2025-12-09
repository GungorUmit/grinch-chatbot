# 🎤 Cómo Añadir Voz Azure AI al Chatbot Grinch

## ✅ Ya está hecho en el código

He integrado Azure AI Speech en tu proyecto. Ahora solo necesitas configurar las credenciales.

---

## 📋 Pasos para configurar Azure Speech

### 1. Crear recurso de Azure AI Speech

#### Opción A: Desde Azure Portal
1. Ve a [portal.azure.com](https://portal.azure.com)
2. Click en **"Crear un recurso"**
3. Busca **"Speech"** o **"Servicios de Voz"**
4. Click en **"Crear"**
5. Completa:
   - **Suscripción**: Tu suscripción de Azure
   - **Grupo de recursos**: El mismo que tu OpenAI (f5-team3-resource)
   - **Región**: **Sweden Central** (la misma región que tu OpenAI)
   - **Nombre**: `f5-team3-speech` (o el que prefieras)
   - **Plan de tarifa**: **F0 (Gratis)** o **S0 (Estándar)**
6. Click **"Revisar y crear"** → **"Crear"**

#### Opción B: Desde Azure AI Foundry
1. Ve a [ai.azure.com](https://ai.azure.com)
2. Selecciona tu proyecto
3. En el menú izquierdo, ve a **"Connected resources"** o **"Recursos"**
4. Click **"+ New connection"** → **"Speech Services"**
5. Sigue el asistente para crear el recurso

---

### 2. Obtener las credenciales

Una vez creado el recurso:

1. Ve al recurso de Speech en Azure Portal
2. En el menú izquierdo, click en **"Keys and Endpoint"**
3. Copia:
   - **KEY 1** (o KEY 2)
   - **Location/Region** (debe ser `swedencentral`)

---

### 3. Configurar en tu proyecto

Edita el archivo `.env` en tu proyecto:

```env
# Azure Speech Configuration
AZURE_SPEECH_KEY=tu-key-aqui
AZURE_SPEECH_REGION=swedencentral
```

**Ejemplo:**
```env
AZURE_SPEECH_KEY=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
AZURE_SPEECH_REGION=swedencentral
```

---

### 4. Probar el chatbot con voz

Hay dos versiones disponibles:

#### Versión Simple (Web Speech API - navegador)
```
http://localhost:3000
```
- Usa la voz del navegador (gratis)
- No requiere Azure Speech
- Funciona inmediatamente

#### Versión Azure AI (Voz Neural de calidad)
```
http://localhost:3000/index-voice.html
```
- Usa Azure AI Speech con voz neural profesional
- Requiere AZURE_SPEECH_KEY configurado
- Mejor calidad y más natural

---

## 🎸 Características de la versión Azure AI

✅ **Speech-to-Text**:
- Click en 🎤 para hablar
- El Grinch reconoce tu voz en español
- Transcribe automáticamente

✅ **Text-to-Speech Neural**:
- Voz masculina española (AlvaroNeural)
- Tono gruñón configurado
- Alta calidad y natural

✅ **Controles**:
- 🎤 Micrófono para hablar
- 🔊/🔇 Activar/Desactivar voz
- Escribe o habla

---

## 🔧 Verificar que funciona

1. Inicia el servidor:
   ```bash
   npm run dev
   ```

2. Abre en el navegador:
   ```
   http://localhost:3000/index-voice.html
   ```

3. Prueba:
   - Click en 🎤 y di: "Hola Grinch, ¿qué opinas de la Navidad?"
   - El Grinch responderá por voz con su tono gruñón

---

## ⚠️ Troubleshooting

### Error: "Azure Speech no está configurado"
- Verifica que `AZURE_SPEECH_KEY` y `AZURE_SPEECH_REGION` estén en `.env`
- Reinicia el servidor: `npm run dev`

### Error: "No se pudo reconocer el audio"
- Permite acceso al micrófono en el navegador
- Verifica que el micrófono funcione
- Habla claro y cercano al micrófono

### Error 401 (No autorizado)
- Verifica que la KEY de Azure Speech sea correcta
- Asegúrate de copiar la key completa sin espacios

### No se escucha la voz
- Verifica que el botón 🔊 esté activado (no 🔇)
- Sube el volumen de tu sistema
- Verifica que la región en .env sea correcta

---

## 💰 Costes de Azure Speech

### Nivel Gratuito (F0)
- **5 horas/mes** de audio Speech-to-Text
- **5 millones caracteres/mes** Text-to-Speech (voz estándar)
- **0.5 millones caracteres/mes** Text-to-Speech Neural
- ✅ Suficiente para desarrollo y demos

### Nivel Estándar (S0)
- Pago por uso
- Speech-to-Text: ~$1 por hora
- Text-to-Speech Neural: ~$16 por millón de caracteres

---

## 📚 Recursos

- [Azure Speech Documentation](https://learn.microsoft.com/azure/cognitive-services/speech-service/)
- [Voces disponibles](https://learn.microsoft.com/azure/cognitive-services/speech-service/language-support?tabs=stt-tts)
- [Azure Speech Pricing](https://azure.microsoft.com/pricing/details/cognitive-services/speech-services/)

---

## 🎯 Siguiente paso

1. Crea el recurso de Azure Speech (5 minutos)
2. Copia las credenciales a `.env`
3. Reinicia el servidor
4. Abre `http://localhost:3000/index-voice.html`
5. ¡Habla con el Grinch! 🎤😠🎸
