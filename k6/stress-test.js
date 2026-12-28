import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '20s', target: 30 },
    { duration: '30s', target: 80 },
    { duration: '20s', target: 120 },
    { duration: '15s', target: 0 }
  ],
  thresholds: {
    http_req_failed: ['rate<0.05'],
    http_req_duration: ['p(95)<2500']
  }
};

const BASE_URL = __ENV.BASE_URL || 'https://serverest.dev';

export default function () {
  const res = http.get(`${BASE_URL}/produtos`);
  check(res, {
    'sem erro 5xx sob estresse': (r) => r.status < 500
  });
  sleep(0.5);
}
