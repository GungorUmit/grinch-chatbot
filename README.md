# Grinch Chatbot with Azure OpenAI

🎄 **Anti-Navidad con Azure OpenAI**

Chatbot del Grinch para el hackathon de Microsoft. Cuando hablas de Navidad, el bot responde con sarcasmo y mal humor, pero siempre de forma segura y divertida.

![IMG_9589](https://github.com/user-attachments/assets/627d7b98-4411-409d-87b6-b4d18e9ce7df)

![IMG_9590 (1)](https://github.com/user-attachments/assets/58055614-f2bd-46c6-aba7-bdc0886c798d)


## 🚀 Inicio Rápido (2 horas)

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Azure OpenAI

Crea un archivo `.env` en la raíz del proyecto (copia `.env.sample`):

```bash
cp .env.sample .env
```

Edita `.env` con tus credenciales de Azure OpenAI:

```env
AZURE_OPENAI_ENDPOINT=https://your-resource-name.openai.azure.com
AZURE_OPENAI_KEY=tu-api-key-aqui
AZURE_OPENAI_DEPLOYMENT=gpt-4o-mini
PORT=3000
```

### 3. Ejecutar Localmente

```bash
npm run dev
```

Abre http://localhost:3000 en tu navegador.

### 4. Probar el Bot

Escribe algo relacionado con Navidad:
- "¿Qué opinas de la Navidad?"
- "Me encantan los villancicos"
- "¿Qué le pedirás a Santa?"

El Grinch responderá con su característico mal humor! 😠

---

## 📋 Características

### Grinch System Prompt
El bot usa un prompt personalizado que:
- Es sarcástico y gruñón sobre la Navidad
- Mantiene todo playful y seguro (sin odio, violencia o contenido explícito)
- Responde en modo Grinch cuando detecta palabras clave navideñas
- Si no es sobre Navidad, ayuda normalmente pero con tono gruñón

### Detección Automática de Navidad
Keywords detectadas:
- navidad, christmas, santa, papa noel, reyes magos
- árbol, villancico, regalos, belén
- Y más...

### Frontend Interactivo
- Interfaz verde "Grinch" con gradientes
- Detección visual de modo Christmas (borde rojo)
- Chat en tiempo real con Azure OpenAI
- Diseño responsive

---

## 🛠️ Estructura del Proyecto

```
grinch-chatbot/
├── server.js              # Backend con Express y Azure OpenAI
├── public/
│   ├── index.html        # Interfaz del chatbot
│   ├── styles.css        # Estilos tema Grinch
│   └── script.js         # Lógica del chat frontend
├── package.json          # Dependencias
├── .env                  # Configuración (NO subir a git)
├── .env.sample           # Template de configuración
└── README.md             # Este archivo
```

---

## 🎯 Para el Hackathon

### Prompt para GitHub Copilot

Si quieres que Copilot te ayude a extender el proyecto:

```markdown
# Grinch Chatbot with Azure OpenAI

We are in a Microsoft hackathon. We have Azure OpenAI (via Azure Developer CLI template) and we want this app to behave like "The Grinch" when users talk about Christmas.

Requirements:
- Use the existing chat app structure from the template.
- Add a Grinch system prompt that:
  - Is sarcastic and grumpy about Christmas.
  - Stays playful and safe (no hate, no explicit content, no real harm).
- When users mention Christmas-related topics (navidad, christmas, santa, etc.), the bot should answer in full Grinch mode.
- Otherwise, it behaves like a normal helpful assistant, but slightly grumpy.
- Keep all logic as simple as possible: one backend route for chat, one frontend page.

Please help me:
1. Locate the main API endpoint that calls Azure OpenAI.
2. Replace the system prompt with the Grinch system prompt.
3. Make sure the frontend clearly shows this is a Grinch chatbot.
```

### Ideas para Mejorar (si tienes tiempo)

- [ ] Añadir historial de conversación (mantener contexto)
- [ ] Añadir más emojis y GIFs del Grinch
- [ ] Modo "extra gruñón" para usuarios insistentes
- [ ] Integrar con Azure Speech para voz del Grinch
- [ ] Desplegar en Azure App Service

---

## 🌐 Despliegue en Azure

### Opción 1: Azure App Service (Recomendado)

```bash
# Login a Azure
az login

# Crear App Service
az webapp up --name grinch-chatbot-<tu-nombre> --runtime "NODE:18-lts"

# Configurar variables de entorno
az webapp config appsettings set --name grinch-chatbot-<tu-nombre> \
  --settings AZURE_OPENAI_ENDPOINT="<tu-endpoint>" \
             AZURE_OPENAI_KEY="<tu-key>" \
             AZURE_OPENAI_DEPLOYMENT="gpt-4o-mini"
```

### Opción 2: Azure Developer CLI (si está instalado)

```bash
azd auth login
azd up
azd deploy
```

---

## 📝 Configuración de Azure OpenAI

Si aún no tienes un recurso Azure OpenAI:

1. Ve a [portal.azure.com](https://portal.azure.com)
2. Crea un recurso "Azure OpenAI"
3. En "Keys and Endpoint" copia:
   - Endpoint
   - Key 1 o Key 2
4. En "Model deployments" despliega `gpt-4o-mini` (o `gpt-4`)
5. Copia el nombre del deployment

---

## 🐛 Troubleshooting

### Error: "Azure OpenAI client not configured"
- Verifica que tu archivo `.env` existe y tiene los valores correctos
- Asegúrate de que el endpoint termina en `.openai.azure.com`
- Verifica que la API key sea válida

### El bot no responde en modo Grinch
- Verifica que usas palabras clave de Navidad en español o inglés
- Revisa la función `isChristmasTopic()` en `server.js`
- Ajusta el system prompt si es necesario

### Error 429 (Too Many Requests)
- Estás excediendo el límite de tokens de tu recurso Azure OpenAI
- Espera unos minutos o aumenta el límite en Azure Portal

---

## 📄 Licencia

ISC - Proyecto para hackathon de Microsoft

---

## 🎄 ¡Feliz Anti-Navidad!

**"¡Bah! ¡Paparruchas!"** - El Grinch 😠🎄
