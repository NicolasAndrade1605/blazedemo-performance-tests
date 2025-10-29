import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '15s', target: 250 }, // ramp-up
    { duration: '45s', target: 250 }, // constant load
    { duration: '15s', target: 0 },   // ramp-down
  ],
  thresholds: {
    http_req_duration: ['p(90)<2000'],
    http_req_failed: ['rate<0.01'],   
  },
};

export default function () {
  let res = http.get('https://www.blazedemo.com/');
  check(res, {
    'status 200 - home': (r) => r.status === 200,
    'home contém “Welcome”': (r) => r.body.includes('Welcome'),
  });

  res = http.post('https://www.blazedemo.com/reserve.php', {
    fromPort: 'Boston',
    toPort: 'London',
  });
  check(res, {
    'status 200 - reserve': (r) => r.status === 200,
    'página contém “Flights”': (r) => r.body.includes('Flights'),
  });

  res = http.post('https://www.blazedemo.com/purchase.php', {
    flight: '43',
    price: '472.56',
    airline: 'Virgin America',
  });
  check(res, {
    'status 200 - purchase': (r) => r.status === 200,
    'página contém “Your flight from”': (r) => r.body.includes('Your flight from'),
  });

  res = http.post('https://www.blazedemo.com/confirmation.php', {
    inputName: 'Nicolas Andrade',
    address: 'Rua QA Automation, 123',
    city: 'São Paulo',
    state: 'SP',
    zipCode: '01000-000',
    creditCardNumber: '4111111111111111',
    nameOnCard: 'Nicolas Andrade',
  });
  check(res, {
    'status 200 - confirmation': (r) => r.status === 200,
    'contém ID de compra': (r) => r.body.includes('Id'),
  });

  sleep(1);
}
