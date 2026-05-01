// skills/whatsapp/send_message.js
// Skill: Envia mensagem via Evolution API
// Usada pelo agente para responder no WhatsApp

const SkillBase = require('../skill_base')

class EnviarMensagemWhatsApp extends SkillBase {
  constructor() {
    super(
      'EnviarMensagemWhatsApp',
      'Envia uma mensagem de texto para um número via Evolution API'
    )

    this.baseUrl  = process.env.EVOLUTION_API_URL   // ex: http://localhost:8080
    this.apiKey   = process.env.EVOLUTION_API_KEY
    this.instance = process.env.EVOLUTION_INSTANCE  // nome da instância configurada
  }

  /**
   * @param {Object} params
   * @param {string} params.numero   - Número destino com DDI (ex: "5511999999999")
   * @param {string} params.mensagem - Texto a enviar
   */
  async executar({ numero, mensagem }) {
    if (!numero || !mensagem) {
      return this.falhou('Parâmetros obrigatórios: numero, mensagem')
    }

    try {
      const response = await fetch(
        `${this.baseUrl}/message/sendText/${this.instance}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': this.apiKey
          },
          body: JSON.stringify({
            number: numero,
            text: mensagem
          })
        }
      )

      if (!response.ok) {
        const err = await response.text()
        return this.falhou(`Evolution API erro: ${err}`)
      }

      const data = await response.json()
      return this.ok({ messageId: data?.key?.id })

    } catch (e) {
      return this.falhou(e.message)
    }
  }
}

module.exports = new EnviarMensagemWhatsApp()
