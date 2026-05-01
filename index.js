// skills/index.js
// Registro central de skills
// Agentes importam daqui — não importam skills diretamente

const enviarMensagem = require('./whatsapp/send_message')
const salvarLead     = require('./crm/save_lead')

// Mapa de skills disponíveis
// Para adicionar nova skill: crie o arquivo e registre aqui
const SKILLS = {
  'enviar_mensagem':  enviarMensagem,
  'salvar_lead':      salvarLead,
  // 'buscar_produto':  require('./vendas/buscar_produto'),
  // 'agendar_reuniao': require('./crm/agendar_reuniao'),
}

/**
 * Executa uma skill pelo nome
 * Interface única para os agentes chamarem skills
 *
 * @param {string} nome   - Nome da skill (ex: 'salvar_lead')
 * @param {Object} params - Parâmetros para a skill
 * @returns {Object}      - { sucesso, dados, erro }
 *
 * @example
 * const { executarSkill } = require('../skills')
 * const resultado = await executarSkill('salvar_lead', { user_id: '123', phone: '5511...' })
 */
async function executarSkill(nome, params = {}) {
  const skill = SKILLS[nome]

  if (!skill) {
    const disponiveis = Object.keys(SKILLS).join(', ')
    return { sucesso: false, dados: null, erro: `Skill "${nome}" não existe. Disponíveis: ${disponiveis}` }
  }

  return await skill.executar(params)
}

/**
 * Lista todas as skills disponíveis
 */
function listarSkills() {
  return Object.keys(SKILLS)
}

module.exports = { executarSkill, listarSkills }
