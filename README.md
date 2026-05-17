# RefreshAuto Frontend

Frontend ERP-системы для автосервиса и сети СТО. Приложение предоставляет интерфейс для сотрудников, мастеров и руководителей: список машин, учет запчастей, зарплаты, расходы, кассу, KPI, шахматку загрузки и управление справочником СТО.

Текущий стек:

- `React 18`
- `TypeScript`
- `Vite`
- `React Router`
- `React Query`
- `Axios`
- `Ant Design`
- `SCSS`

## Назначение

Frontend работает поверх backend API и решает несколько ключевых задач:

- авторизация пользователей по JWT
- выбор СТО и работа только в контексте нужного сервиса
- ведение списка машин в ремонте
- контроль запчастей и заказ-нарядов
- работа с зарплатами, выплатами и расходами
- кассовый учет
- отображение статистики и KPI
- управление сотрудниками и фотографиями
- визуальная шахматка загрузки по датам и часам

## Основные разделы интерфейса

Маршруты собираются в [AppLayout.tsx](C:/projects/RefreshAuto/frontend/src/components/AppLayout.tsx). Основные страницы:

- `/login`: авторизация
- `/list`: основной список машин
- `/parts`: запчасти
- `/order-list`: заказ-наряд и связанные таблицы
- `/salary`: зарплаты, начисления, выплаты
- `/expenses`: расходы
- `/cashregister`: общая касса
- `/daily-cashregister`: дневная касса
- `/chess`: шахматка загрузки сотрудников
- `/statistics`: статистика
- `/kpi`: KPI
- `/selection-service-station`: выбор СТО
- `/info-about-service-station`: данные СТО и сотрудники

## Связь с backend

HTTP-клиент настраивается в [src/components/http/index.ts](C:/projects/RefreshAuto/frontend/src/components/http/index.ts).

Логика такая:

- в development запросы `/api/*` проксируются через `Vite` на `http://localhost:5080`
- в production можно передать `VITE_API_URL`
- если `VITE_API_URL` не задан, frontend строит URL автоматически как `http(s)://<host>:5080/api`

Это важно для Docker/VPS-сценариев: env должен быть задан до сборки, потому что Vite подставляет его на этапе build.

## Переменные окружения

Минимально для production:

```env
VITE_API_URL=http://your-host:5080/api
```

Примеры:

- локальная разработка: можно не задавать, достаточно Vite proxy
- production на VPS: `VITE_API_URL=http://192.168.1.19:5080/api`

## Локальный запуск

1. Установить зависимости:

```bash
npm install
```

2. При необходимости создать `.env`
3. Запустить dev-сервер:

```bash
npm run dev
```

По умолчанию frontend поднимается на `http://localhost:5173`.

## Production build

Сборка:

```bash
npm run build
```

Preview:

```bash
npm run preview
```

## Docker

Файлы:

- [docker-compose.yml](C:/projects/RefreshAuto/frontend/docker-compose.yml)
- [Dockerfile](C:/projects/RefreshAuto/frontend/Dockerfile)
- [nginx.conf](C:/projects/RefreshAuto/frontend/nginx.conf)

Сценарий:

- Vite собирает frontend в `dist`
- Nginx раздаёт собранные статические файлы на порту `5173`

Команда:

```bash
docker compose up -d --build
```

Важно: если меняется `VITE_API_URL`, контейнер нужно именно пересобирать, а не просто перезапускать.

## Структура проекта

Ключевые директории в [src/components](C:/projects/RefreshAuto/frontend/src/components):

- `loginComponents`: логин и валидация токена
- `listComponents`: основной список машин
- `partsComponents`: таблицы запчастей
- `OrderList`: заказ-наряды и связанные таблицы
- `financeComponents`: зарплаты и расходы
- `cashRegister`: дневная и общая касса
- `ChessComponents`: шахматка
- `infoAboutServiceStation`: карточка СТО и сотрудники
- `statisticComponents`: статистика и KPI
- `UI`: общие селекты, инпуты и UI-элементы

Основные layout-компоненты лежат рядом в `src/components/*Layout.tsx`.

## Реализованный функционал

- логин и хранение JWT в `localStorage`
- защита маршрутов через проверку токена
- выбор текущего СТО
- редактирование и создание машин
- просмотр и редактирование запчастей
- работа с заказ-нарядом
- отображение статусов деталей и подсветок по срокам
- загрузка фото сотрудников через backend + MinIO
- отображение фото в карточке сотрудников и шахматке
- редактирование зарплат, выплат, расходов и кассы
- просмотр статистики, KPI и финансовых агрегатов

## Скрипты

- `npm run dev`: Vite dev server
- `npm run build`: production build
- `npm run preview`: локальный preview собранного приложения
- `npm run lint`: ESLint

## Типовой production-flow

1. Обновить код из git
2. Проверить `.env`
3. Пересобрать frontend:

```bash
docker compose up -d --build --force-recreate frontend
```

4. Проверить, что запросы уходят в backend, а не возвращают `index.html`

## Диагностика

Частые проблемы:

- запросы уходят на `/login` или `/cars/update`, но получают HTML
  Причина: фронт обращается не в backend API, а в Nginx со статикой; проверь `VITE_API_URL`

- после изменения `.env` ничего не поменялось
  Причина: контейнер не был пересобран

- картинки сотрудников не загружаются
  Причина: backend не может загрузить файл в MinIO или не существует bucket

- логин возвращает `400`
  Причина может быть как в backend env (`secret`), так и в данных пользователя; проверяется по логам backend

## Связанный backend

- backend: [C:/projects/RefreshAuto/backend](C:/projects/RefreshAuto/backend)

