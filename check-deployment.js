import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

async function listDeployments() {
  try {
    // Intenta con diferentes deployments comunes
    const commonDeployments = ['gpt-4o', 'gpt-4', 'gpt-35-turbo', 'gpt-4-turbo'];
    
    console.log('\n🔍 Probando deployments comunes en Azure AI Foundry...\n');
    
    for (const deployment of commonDeployments) {
      try {
        const client = new OpenAI({
          apiKey: process.env.AZURE_OPENAI_KEY,
          baseURL: `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${deployment}`,
          defaultQuery: { 'api-version': '2024-08-01-preview' },
          defaultHeaders: { 'api-key': process.env.AZURE_OPENAI_KEY },
        });

        const response = await client.chat.completions.create({
          messages: [{ role: "user", content: "Hi" }],
          max_tokens: 5
        });

        console.log(`✅ ${deployment} - FUNCIONA`);
        console.log(`   Respuesta: ${response.choices[0].message.content}\n`);
        return deployment;
      } catch (error) {
        if (error.status === 404) {
          console.log(`❌ ${deployment} - No existe`);
        } else if (error.status === 401) {
          console.log(`⚠️  ${deployment} - Error de autenticación`);
        } else {
          console.log(`⚠️  ${deployment} - Error: ${error.message}`);
        }
      }
    }
    
    console.log('\n❌ No se encontró ningún deployment válido.');
    console.log('\n💡 Necesitas crear un deployment en Azure AI Foundry:');
    console.log('   1. Ve a https://ai.azure.com');
    console.log('   2. Selecciona tu proyecto');
    console.log('   3. Ve a "Deployments"');
    console.log('   4. Crea un nuevo deployment con un modelo como gpt-4o o gpt-35-turbo');
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

listDeployments();
