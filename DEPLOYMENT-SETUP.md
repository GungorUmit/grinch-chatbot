# 🚨 Error: Deployment No Encontrado

Tu recurso Azure AI Foundry **no tiene ningún deployment de modelo creado**.

## 📋 Cómo crear un deployment (5 minutos)

### Opción 1: Azure AI Foundry Portal (Recomendado)

1. **Ve a Azure AI Foundry:**
   ```
   https://ai.azure.com
   ```

2. **Selecciona tu proyecto:**
   - Busca el proyecto asociado a `f5-team3-resource`
   - O crea uno nuevo si no existe

3. **Crea un deployment:**
   - En el menú izquierdo, ve a **"Deployments"** o **"Models + endpoints"**
   - Click en **"+ Create deployment"** o **"Deploy model"**
   - Selecciona un modelo:
     - **gpt-4o** (recomendado, más rápido y económico)
     - **gpt-4** (más potente pero más caro)
     - **gpt-35-turbo** (económico)
   
4. **Configura el deployment:**
   - Nombre del deployment: `gpt-4o` (o el que prefieras)
   - Acepta los valores por defecto
   - Click en **"Deploy"**

5. **Espera 2-3 minutos** hasta que el deployment esté listo

6. **Copia el nombre del deployment** y actualiza tu `.env`:
   ```env
   AZURE_OPENAI_DEPLOYMENT=gpt-4o
   ```

### Opción 2: Azure Portal (Clásico)

1. **Ve a Azure Portal:**
   ```
   https://portal.azure.com
   ```

2. **Busca tu recurso:**
   - Busca "f5-team3-resource" o "Azure OpenAI"
   - Abre tu recurso de Azure OpenAI

3. **Ve a Model deployments:**
   - En el menú izquierdo, click en **"Model deployments"**
   - O click en el botón **"Go to Azure OpenAI Studio"**

4. **En Azure OpenAI Studio:**
   - Ve a **"Deployments"**
   - Click **"+ Create new deployment"**
   - Selecciona modelo: `gpt-4o` o `gpt-35-turbo`
   - Nombre: `gpt-4o` (debe coincidir con tu .env)
   - Click **"Create"**

---

## 🔧 Después de crear el deployment

1. **Actualiza tu `.env`** con el nombre exacto del deployment:
   ```env
   AZURE_OPENAI_DEPLOYMENT=nombre-de-tu-deployment
   ```

2. **Reinicia el servidor:**
   ```bash
   # Para el servidor actual (Ctrl+C si está corriendo)
   npm run dev
   ```

3. **Prueba el chatbot** en http://localhost:3000

---

## 📝 Nombres comunes de deployments

Si no sabes qué nombre usaste, estos son los más comunes:
- `gpt-4o`
- `gpt-4`
- `gpt-35-turbo`
- `gpt-4-turbo`

---

## 🆘 Si sigues con problemas

Ejecuta este comando para probar diferentes deployments:
```bash
node check-deployment.js
```

O contacta con tu equipo para verificar:
1. Que tengas permisos en el recurso Azure
2. Que el recurso tenga cuota disponible
3. Que la región (Sweden Central) permita el modelo que quieres usar

---

## 💡 Verificación rápida

Tu configuración actual:
- ✅ Endpoint: `https://f5-team3-resource.services.ai.azure.com/`
- ✅ API Key: Configurada
- ❌ Deployment: **No existe o nombre incorrecto**
- 🌍 Región: Sweden Central

**Necesitas crear un deployment en Azure AI Foundry para continuar.**
