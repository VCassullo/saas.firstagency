// memory/memory_manager.js
// Interface única de memória — agentes só falam com este arquivo
// Desacopla os agentes dos detalhes de implementação

const conversation = require('./conversation')
const userMemory   = require('./user_memory')
const logger       = require('../logs/logger')

/**
 * Carrega todo o contexto necessário para um agente processar uma mensagem
 * Retorna: histórico + dados do usuário
 */
async function carregarContexto(session_id, user_id) {
  const [historico, usuario] = await Promise.all([
    conversation.carregar(session_id),
    user_id ? userMemory.buscar(user_id) : Promise.resolve(null)
  ])

  logger.info('memory', `Contexto carregado | sessão: ${session_id} | msgs: ${historico.length}`)

  return { historico, usuario }
}

/**
 * Salva uma troca completa (mensagem do usuário + resposta do agente)
 */
async function salvarTroca(session_id, mensagem, resposta, meta = {}) {
  await Promise.all([
    conversation.salvar(session_id, 'user',      mensagem, meta),
    conversation.salvar(session_id, 'assistant', resposta, meta),
  ])
}

/**
 * Atualiza dados do usuário
 * Atalho para não importar user_memory direto nos agentes
 */
async function atualizarUsuario(user_id, dados) {
  return await userMemory.atualizarContexto(user_id, dados)
}

module.exports = {
  carregarContexto,
  salvarTroca,
  atualizarUsuario,
  // Expõe módulos internos para casos avançados
  conversation,
  userMemory,
}
