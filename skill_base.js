// skills/skill_base.js
// Classe base para todas as skills
// Toda skill herda daqui — garante interface padronizada

class SkillBase {
  /**
   * @param {string} nome        - Nome da skill (ex: "EnviarMensagem")
   * @param {string} descricao   - O que ela faz (usado nos logs)
   */
  constructor(nome, descricao) {
    this.nome      = nome
    this.descricao = descricao
  }

  /**
   * Executa a skill — DEVE ser implementado na subclasse
   * @param {Object} params - Parâmetros específicos de cada skill
   * @returns {Object} - { sucesso: bool, dados: any, erro: string|null }
   */
  async executar(params = {}) {
    throw new Error(`[${this.nome}] Método executar() não implementado`)
  }

  /**
   * Retorna resultado padronizado de sucesso
   */
  ok(dados) {
    return { sucesso: true, dados, erro: null }
  }

  /**
   * Retorna resultado padronizado de erro
   */
  falhou(mensagem) {
    return { sucesso: false, dados: null, erro: mensagem }
  }
}

module.exports = SkillBase
