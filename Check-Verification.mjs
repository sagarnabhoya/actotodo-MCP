import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';

const host = 'https://mcp.actotodo.io';
const issuer = 'https://actotodo.io';
const resource = host + '/mcp';
const openAiHost = process.env.OPENAI_CHALLENGE_ORIGIN || host;
if (![host, issuer].includes(openAiHost)) throw new Error('Unexpected challenge host');

async function check(url, type, validate) {
  try {
    const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(12000) });
    if (response.status !== 200) throw new Error('HTTP ' + response.status);
    if (response.headers.get('content-type')?.split(';')[0] !== type) throw new Error('Unexpected content type');
    const result = validate(type === 'text/plain' ? await response.text() : await response.json());
    if (!result) throw new Error('Challenge or metadata mismatch');
    console.log(result === 'shape' ? 'FORMAT ONLY (no issued value supplied)' : 'PASS', url);
    if (result === 'shape') process.exitCode = 1;
  } catch (error) {
    console.error('FAIL', url, error instanceof SyntaxError ? 'Invalid JSON' : error.message);
    process.exitCode = 1;
  }
}
const json = 'application/json';
const scopes = list => ['tasks.read', 'tasks.write'].every(s => list?.includes(s));
await Promise.all([
  ...['', '/mcp'].map(path => check(host + '/.well-known/oauth-protected-resource' + path, json,
    doc => doc.resource === resource && doc.authorization_servers?.includes(issuer) && scopes(doc.scopes_supported))),
  ...['oauth-authorization-server', 'openid-configuration'].map(path => check(issuer + '/.well-known/' + path, json,
    doc => doc.issuer === issuer && doc.authorization_endpoint === issuer + '/oauth/authorize' &&
      doc.token_endpoint === issuer + '/oauth/token' && doc.registration_endpoint === issuer + '/oauth/register' &&
      doc.code_challenge_methods_supported?.includes('S256') && scopes(doc.scopes_supported))),
  check(openAiHost + '/.well-known/openai-apps-challenge', 'text/plain', text => {
    if (!text || /\s/.test(text)) return false;
    return process.env.OPENAI_PUBLIC_CHALLENGE ? text === process.env.OPENAI_PUBLIC_CHALLENGE : 'shape';
  }),
  check(host + '/.well-known/google-connected-apps', json, doc => {
    const tokens = doc.verification_tokens;
    if (!Array.isArray(tokens) || !tokens.length || !tokens.every(t => typeof t === 'string' && /^\S+$/.test(t))) return false;
    return process.env.GOOGLE_PUBLIC_CHALLENGE_FILE
      ? isDeepStrictEqual(doc, JSON.parse(readFileSync(process.env.GOOGLE_PUBLIC_CHALLENGE_FILE, 'utf8'))) : 'shape';
  }),
]);
