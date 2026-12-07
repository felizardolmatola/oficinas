/**
 * Gera src/environments/environment.ts a partir do ficheiro .env (desenvolvimento)
 * ou das variáveis de ambiente do sistema (Vercel, CI). O Angular não lê .env sozinho.
 * Só passa para o front-end o URL e a chave publishable do Supabase; as credenciais
 * do Google ficam no Supabase e nunca são escritas no código.
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const target = path.join(root, 'src', 'environments', 'environment.ts');

function readEnvFile() {
  const file = path.join(root, '.env');
  if (!fs.existsSync(file)) return {};
  const out = {};
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !line.trim().startsWith('#')) out[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
  return out;
}

const fromFile = readEnvFile();
const get = (k) => process.env[k] || fromFile[k] || '';
const url = get('SUPABASE_URL');
const key = get('SUPABASE_ANON_KEY');

if (!url || !key || url.includes('SEU') || key.includes('SUA')) {
  console.warn('[set-env] SUPABASE_URL / SUPABASE_ANON_KEY em falta: environment.ts mantido como está.');
  process.exit(0);
}
if (/service_role|sb_secret_/.test(key)) {
  console.error('[set-env] A chave indicada parece secreta. Use apenas a chave publishable/anon no front-end.');
  process.exit(1);
}

const content = `/**
 * FICHEIRO GERADO por scripts/set-env.js a partir do .env — não edite à mão.
 * A chave publishable é pública por desenho (a segurança vem das políticas RLS).
 */
export const environment = {
  supabaseUrl: ${JSON.stringify(url)},
  supabaseAnonKey: ${JSON.stringify(key)},
};
`;
fs.writeFileSync(target, content);
console.log('[set-env] environment.ts atualizado.');
