import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '10s',
  thresholds: {
    checks: ['rate==1.0'],             // 100% проверок должны пройти
    http_req_failed: ['rate==0.0'],    // 0% ошибок сети
    http_req_duration: ['p(95)<1500'], // 95% ответов быстрее 1500 мс
  },
};

const BASE_URL = 'https://hououinkyouma11.github.io/Kalkylator/';

export default function () {
  const res = http.get(BASE_URL);

check(res, {
    'статус ответа 200 OK': (r) => r.status === 200,
    'тип контента text/html': (r) =>
      (r.headers['Content-Type'] || r.headers['content-type'] || '').includes('text/html'),
      
    // ⚠️ ЗДЕСЬ ДОЛЖНО БЫТЬ ТО, ЧТО НАПИСАНО В ВАШЕМ <h1>
    'есть заголовок страницы': (r) =>
      r.body.includes('Калькулятор'), 
      
    // ⚠️ ЗДЕСЬ ДОЛЖЕН БЫТЬ ВАШ РЕАЛЬНЫЙ ID ПОЛЯ ВВОДА (сейчас frameTime)
    'есть поле ввода': (r) =>
      r.body.includes('id="frameTime"'),
      
    // ⚠️ ЗДЕСЬ ДОЛЖЕН БЫТЬ ВАШ ТЕКСТ КНОПКИ
    'есть кнопка расчёта': (r) =>
      r.body.includes('Рассчитать'),
  });

  sleep(1);
}
