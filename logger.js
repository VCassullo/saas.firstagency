// logs/logger.js
// Logger simples — sem dependências externas no MVP
// Futuramente: substituir por Winston ou Pino se precisar

const fs   = require('fs')
const path = require('path')

const LOG_DIR  = path.join(__dirname, '../.logs')
const LOG_FILE = path.join(LOG_DIR, 'app.log')

// Cria pasta de logs se não existir
if (!fs.existsSync(LOG_DIR)) {
  fs.mkdirSync(LOG_DIR, { recursive: true })
}

function formatar(nivel, contexto, mensagem) {
  const ts = new Date().toISOString()
  return `[${ts}] [${nivel.toUpperCase()}] [${contexto}] ${mensagem}`
}

function escrever(linha) {
  console.log(linha)
  // Salva em arquivo também (rotação futura com logrotate no Linux)
  fs.appendFileSync(LOG_FILE, linha + '\n')
}

const logger = {
  info:  (ctx, msg) => escrever(formatar('info',  ctx, msg)),
  aviso: (ctx, msg) => escrever(formatar('warn',  ctx, msg)),
  erro:  (ctx, msg) => escrever(formatar('error', ctx, msg)),

  // Log de request HTTP (útil para debug)
  request: (agente, session_id, provider) => {
    escrever(formatar('info', 'request', `agente=${agente} | session=${session_id} | provider=${provider}`))
  },
}

module.exports = logger
