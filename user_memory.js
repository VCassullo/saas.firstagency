// memory/user_memory.js
// Memória persistente do usuário — dados que não mudam entre sessões
// Ex: nome, preferências, histórico de compras, status no CRM

const supabase = require('../services/supabase')
const logger   = require('../logs/logger')

/**
 * Busca os dados de um usuário
 * Retorna null se não existir ainda
 */
async function buscar(user_id) {
  const { data, error } = await supabase
    .from('user_memory')
    .select('*')
    .eq('user_id', user_id)
    .single()

  if (error && error.code !== 'PGRST116') { // PGRST116 = não encontrado
    logger.erro('user_memory.buscar', error.message)
  }

  return data || null
}

/**
 * Cria ou atualiza os dados de um usuário
 * Usa upsert — cria se não existe, atualiza se existe
 */
async function salvar(user_id, dados = {}) {
  const { error } = await supabase
    .from('user_memory')
    .upsert({
      user_id,
      ...dados,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' })

  if (error) {
    logger.erro('user_memory.salvar', error.message)
    return false
  }

  return true
}

/**
 * Atualiza apenas campos específicos do contexto JSON
 * Útil para salvar dados avulsos sem sobrescrever o resto
 *
 * @example
 * await atualizarContexto('user_123', { plano: 'premium', score: 8 })
 */
async function atualizarContexto(user_id, novosDados = {}) {
  // Busca dados atuais
  const atual = await buscar(user_id)
  const contextoAtual = atual?.context || {}

  // Merge dos dados
  const contextoCombinado = { ...contextoAtual, ...novosDados }

  return await salvar(user_id, { context: contextoCombinado })
}

module.exports = { buscar, salvar, atualizarContexto }
