// config/index.js
// Configuração central do sistema
// Importe este arquivo em vez de process.env espalhado pelo código

require('dotenv').config()

const config = {
  // Servidor
  porta: parseInt(process.env.PORT || '3000'),
  ambiente: process.env.NODE_ENV || 'development',

  // LLM
  llm: {
    providerPadrao: process.env.LLM_PROVIDER || 'gemini',
    gemini: {
      apiKey: process.env.GEMINI_API_KEY,
      model:  process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite',
    },
    deepseek: {
      apiKey: process.env.DEEPSEEK_API_KEY,
      model:  process.env.DEEPSEEK_MODEL || 'deepseek-v4-flash',
    },
  },

  // Supabase
  supabase: {
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_KEY,
  },

  // Evolution API (WhatsApp)
  whatsapp: {
    url:      process.env.EVOLUTION_API_URL || 'http://localhost:8080',
    apiKey:   process.env.EVOLUTION_API_KEY,
    instance: process.env.EVOLUTION_INSTANCE || 'default',
  },

  // Memória
  memoria: {
    limiteHistorico: parseInt(process.env.MEMORY_LIMIT || '20'),
  },

  // Features flags — liga/desliga partes do sistema sem tocar código
  features: {
    memoriaAtiva:  process.env.FEATURE_MEMORY   !== 'false',
    logsEmArquivo: process.env.FEATURE_FILE_LOG !== 'false',
  }
}

module.exports = config
