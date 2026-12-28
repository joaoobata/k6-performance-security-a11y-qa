import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '20s',
  thresholds: {
    http_req_duration: ['p(95)<1200'],
    http_req_failed: ['rate<0.01']
  }
};

const BASE_URL = __ENV.BASE_URL || 'https://serverest.dev';

export default function () {
  const res = http.get(`${BASE_URL}/produtos`);
  check(res, {
    'status é 200 OK': (r) => r.status === 200,
    'payload contém lista de produtos': (r) => r.json('produtos') !== undefined,
    'tempo de resposta < 1200ms': (r) => r.timings.duration < 1200
  });
  sleep(1);
}
