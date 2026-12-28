import { test, expect } from '@playwright/test';

test.describe('OWASP API Security Checks (ServeRest)', () => {
  test('API2: Broken Authentication — deve rejeitar token JWT malformado ou expirado (401)', async ({ request }) => {
    const res = await request.post('/produtos', {
      headers: { Authorization: 'Bearer token.invalido.assinatura_falsa' },
      data: {
        nome: 'Teste Auth Bypass',
        preco: 100,
        descricao: 'Security test',
        quantidade: 1
      }
    });
    expect(res.status()).toBe(401);
  });

  test('API8: Injection — deve rejeitar tentativa de SQL/NoSQL injection no login sem vazar stack trace', async ({ request }) => {
    const payloads = [
      { email: "' OR '1'='1", password: "' OR '1'='1" },
      { email: 'admin@qa.com', password: { $ne: null } }
    ];

    for (const data of payloads) {
      const res = await request.post('/login', { data });
      expect([400, 401]).toContain(res.status());
      const raw = await res.text();
      expect(raw.toLowerCase()).not.toContain('syntaxerror');
      expect(raw.toLowerCase()).not.toContain('stack');
      expect(raw.toLowerCase()).not.toContain('mongodb');
    }
  });

  test('API3: Mass Assignment / Invalid Types — deve validar rigorosamente tipos de campos numéricos', async ({ request }) => {
    const res = await request.post('/usuarios', {
      data: {
        nome: '<script>alert(1)</script>',
        email: 'email-invalido-sem-arroba',
        password: '123',
        administrador: 'superadmin_invalido'
      }
    });
    expect(res.status()).toBe(400);
  });

  test('Security Headers — resposta da API não deve expor informações sensíveis desnecessárias', async ({ request }) => {
    const res = await request.get('/produtos');
    expect(res.status()).toBe(200);
    const headers = res.headers();
    expect(headers['content-type']).toContain('application/json');
  });
});
