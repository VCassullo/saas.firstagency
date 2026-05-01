// skills/crm/save_lead.js
// Skill: Salva ou atualiza um lead no Supabase
// Usada pelo agente de vendas para registrar contatos

const SkillBase  = require('../skill_base')
const supabase   = require('../../services/supabase')

class SalvarLead extends SkillBase {
  constructor() {
    super(
      'SalvarLead',
      'Cria ou atualiza um lead no banco de dados'
    )
  }

  /**
   * @param {Object} params
   * @param {string} params.user_id  - ID único do usuário
   * @param {string} params.phone    - Telefone
   * @param {string} params.name     - Nome (opcional)
   * @param {string} params.status   - 'novo' | 'qualificado' | 'perdido' | 'convertido'
   * @param {Object} params.extras   - Dados adicionais em JSON livre
   */
  async executar({ user_id, phone, name, status = 'novo', extras = {} }) {
    if (!user_id && !phone) {
      return this.falhou('Obrigatório: user_id ou phone')
    }

    const { error } = await supabase
      .from('user_memory')
      .upsert({
        user_id: user_id || phone,
        phone,
        name,
        context: { status, ...extras },
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' })

    if (error) return this.falhou(error.message)

    return this.ok({ salvo: true, status })
  }
}

module.exports = new SalvarLead()
