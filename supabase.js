// services/supabase.js
// Cliente Supabase — singleton, importe onde precisar
// npm install @supabase/supabase-js

const { createClient } = require('@supabase/supabase-js')

const url = process.env.SUPABASE_URL
const key = process.env.SUPABASE_KEY

if (!url || !key) {
  throw new Error('[Supabase] SUPABASE_URL e SUPABASE_KEY são obrigatórios no .env')
}

const supabase = createClient(url, key)

module.exports = supabase
