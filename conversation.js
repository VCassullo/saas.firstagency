// memory/conversation.js
// Gerencia histórico de conversa no Supabase
// Cada session_id tem seu próprio histórico isolado

const supabase = require('../services/supabase')
const logger   = require('../logs/logger')

/**
 * Busca o histórico de uma sessão
 * @param {string} session_id
 * @param {number} limit - quantas mensagens carregar (default: 20)
 * @returns {Array} - Array de { role, content }
 */
async function carregar(session_id, limit = 20) {
  const { data, error } = await supabase
    .from('conversations')
    .select('role, content')
    .eq('session_id', session_id)
    .order('created_at', { ascending: true })
    .limit(limit)

  if (error) {
    logger.erro('conversation.carregar', error.message)
    return [] // falha silenciosa — agente continua sem histórico
  }

  return data || []
}

/**
 * Salva uma mensagem no histórico
 * @param {string} session_id
 * @param {string} role - 'user' | 'assistant'
 * @param {string} content
 * @param {Object} meta - { user_id, agent, provider }
 */
async function salvar(session_id, role, content, meta = {}) {
  const { error } = await supabase
    .from('conversations')
    .insert({
      session_id,
      role,
      content,
      user_id:  meta.user_id  || null,
      agent:    meta.agent    || null,
      provider: meta.provider || null,
    })

  if (error) {
    logger.erro('conversation.salvar', error.message)
  }
}

/**
 * Limpa o histórico de uma sessão
 * Use com cuidado — apaga permanentemente
 */
async function limpar(session_id) {
  const { error } = await supabase
    .from('conversations')
    .delete()
    .eq('session_id', session_id)

  if (error) {
    logger.erro('conversation.limpar', error.message)
  }
}

module.exports = { carregar, salvar, limpar }
