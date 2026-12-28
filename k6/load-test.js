import http from 'k6/http';
import { check, group, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 20 }, // Ramp-up
    { duration: '40s', target: 20 }, // Carga sustentada
    { duration: '15s', target: 0 }   // Ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(90)<900', 'p(95)<1500'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99']
  }
};

const BASE_URL = __ENV.BASE_URL || 'https://serverest.dev';

export default function () {
  group('Catálogo de Produtos', () => {
    const res = http.get(`${BASE_URL}/produtos`);
    check(res, {
      'GET /produtos -> 200': (r) => r.status === 200,
      'quantidade >= 0': (r) => r.json('quantidade') >= 0
    });
  });

  sleep(0.5 + Math.random());

  group('Listagem de Usuários', () => {
    const res = http.get(`${BASE_URL}/usuarios`);
    check(res, {
      'GET /usuarios -> 200': (r) => r.status === 200
    });
  });

  sleep(0.5 + Math.random());
}
