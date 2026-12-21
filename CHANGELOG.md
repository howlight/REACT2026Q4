# ENG Decision log — Character Catalog (Task 2)

## Decision: router and working mode

### Choice: React Router, data mode

**What we chose between:** `React Router` vs `TanStack Router`, and within
`React Router` — between two setup approaches: `declarative` (just describe
routes) and `data mode` (routes + data loading via `loader`).

**What we chose:** `React Router` in `data mode`.

### Why React Router, not TanStack Router

1. **Lower entry barrier.** `React Router` is the most common router for `React`.
   A popular router means many projects built on it, plenty of learning
   materials, and an easy learning curve.
2. **It covers our needs.** We need nested routes, `URL` params, syncing
   pagination and search with the `URL`, and `404` — all of this `React Router`
   supports out of the box. `TanStack`'s advantages (stricter typing, powerful
   search-params handling) don't pay off in a learning project given the added
   complexity.
3. **Stack compatibility.** `React Router` fits well with the
   `Vite + React + TypeScript` stack we already use.

### Why data mode, not declarative

1. **We need to load data on `URL` navigation.** In `declarative mode`, each
   component has to watch the `URL` itself and request data itself (via
   `useEffect`). In `data mode`, data loading is described right in the route
   (`loader`), and `React Router` calls it on navigation.
2. **Less manual code and fewer bugs.** No need to write "when the `URL`
   changes — call the `API` — show loading — show error" in every component.
   This is already built into the router.
3. **Loading and error state out of the box.** While data is loading, the
   router knows a load is in progress and can show an indicator. If the request
   fails, an error can be shown. In `declarative mode`, this would have to be
   written by hand on every page.
4. **URL is the single source of truth.** Pagination and search live in the
   `URL`. In `data mode`, the `loader` reads params straight from the `URL` and
   loads the needed data. The component simply renders what it receives.
5. **This is the recommended approach in the current version.** In modern
   `React Router (v7)`, data mode is the main path for data-driven apps.
   `Declarative mode` is kept mainly for simple cases and migration from older
   versions.

## Decision: URL schema for pagination and details

**We chose:** page and search in query, details on a separate path:
`/details/:characterId?page=N`, `/?page=2&search=rick`.

**Why:**

1. The task requires a "route with a param" and rendering via `Outlet` — the
   `/details/:id` path maps directly to that. The `?details=5` schema would
   force rendering details conditionally inside `MainPage` instead of through a
   nested route.
2. A direct visit to `/details/5` works without extra logic — the id is already
   in the URL.
3. Whether details are open is determined by a single line:
   `useMatch('/details/:characterId')`.
4. Pagination and search are list state, so they live in the query; details are
   a separate resource, so they live in the path.

**What we did not choose:** `?page=2&details=5` — shorter, but details stop
being a separate route, the `Outlet` requirement breaks, and direct visits get
more complicated.

## E2E tests (Playwright)

**Coverage:** pagination (next/prev navigation, direct visit to ?page=2),
master-detail (opening/closing the panel, direct visit to /details/1), search
(filtering, empty result), 404 (unknown route, link back).

**Mocks:** `e2e/fixtures/api.ts` intercepts `rickandmortyapi.com/api/character**`
via `page.route`. Tests are deterministic and don't depend on the real API's
rate limit. Response shapes match `isApiResponse`/`isCharacter` from
`src/api/rick-morty.types.ts`.

**Structure:** one spec per scenario, no page-objects — 4 scenarios, selectors
aren't duplicated critically. Selectors use roles and `aria-label`
(`getByRole('button', { name: 'Next' })`, `getByLabel('Search query')`) rather
than CSS classes — more resilient to refactoring.

# RU Decision log — Character Catalog (Task 2)

## Решение: роутер и режим работы

### Выбор: React Router, режим data mode

**Что выбирали:** между `React Router` и `TanStack Router`, а внутри `React Router` -
между двумя способами настройки: `declarative` (просто описываем маршруты) и
`data mode` (маршруты + загрузка данных через `loader`).

**Что выбрали:** `React Router` в режиме `data mode`.

### Почему React Router, а не TanStack Router

1. **Меньше порог входа.** `React Router` самый распространённый роутер для `React`.
   Популярность роутера = много проектов на нем сделано, много обучающих материалов, простой в освоении.
2. **Для нашей задачи хватает возможностей.** Нам нужны вложенные маршруты,
   параметры в `URL`, синхронизация пагинации и поиска с `URL`, `404` - всё это
   `React Router` умеет из коробки. Плюсы `TanStack` (более строгая типизация,
   мощный поиск по параметрам) в учебном проекте не окупаются усложнением.
3. **Совместимость со стеком.** `React Router` хорошо ложится на связку
   `Vite + React + TypeScript`, которую мы уже используем.

### Почему data mode, а не declarative

1. **Нам нужно загружать данные при переходе по `URL`.** В `declarative mode`
   каждый компонент сам должен следить за `URL` и сам запрашивать данные
   (через `useEffect`). В `data mode` загрузка данных описывается прямо в
   маршруте (`loader`), и `React Router` сам вызывает её при переходе.
2. **Меньше ручного кода и ошибок.** Не нужно в каждом компоненте писать
   "при изменении `URL` - сходи в `API` - покажи загрузку - покажи ошибку".
   Это уже встроено в роутер.
3. **Состояние загрузки и ошибок - из коробки.** Пока данные грузятся,
   роутер сам знает, что идёт загрузка, и может показать индикатор.
   Если запрос упал - можно показать ошибку. В `declarative mode` это
   пришлось бы писать руками на каждой странице.
4. **URL - единственный источник правды.** Пагинация и поиск живут в `URL`.
   В `data mode` `loader` читает параметры прямо из `URL` и загружает нужные
   данные. Компонент просто показывает то, что пришло.
5. **Это рекомендуемый способ в актуальной версии.** В современном
   `React Router (v7)` data mode - основной путь для приложений, которые
   работают с данными. `Declarative mode` оставлен в основном для простых
   случаев и миграции со старых версий.

## Решение: URL-схема для пагинации и деталей

**Выбрали:** страница и поиск — в query, деталь — отдельный путь:
`/details/:characterId?page=N`, `/?page=2&search=rick`.

**Почему:**

1. Требование задания просит «route with a param» и рендер через `Outlet` —
   путь `/details/:id` ложится на это напрямую. Схема `?details=5` заставила бы
   показывать деталь условно внутри `MainPage`, а не через вложенный маршрут.
2. Прямой заход на `/details/5` работает без дополнительной логики — id уже в URL.
3. Открыта ли деталь, определяется одной строкой: `useMatch('/details/:characterId')`.
4. Пагинация и поиск — это состояние списка, поэтому они в query, а деталь —
   отдельный ресурс, поэтому в пути.

**Не выбрали:** `?page=2&details=5` — короче, но деталь перестаёт быть
отдельным маршрутом, ломается требование про `Outlet` и усложняется прямой заход.

## E2E-тесты (Playwright)

**Покрытие:** пагинация (переход вперёд/назад, прямой заход на ?page=2),
master-detail (открытие/закрытие панели, прямой заход на /details/1),
поиск (фильтрация, пустой результат), 404 (неизвестный маршрут, ссылка назад).

**Моки:** `e2e/fixtures/api.ts` перехватывает `rickandmortyapi.com/api/character**`
через `page.route`. Тесты детерминированы и не зависят от rate limit реального API.
Формы ответов совпадают с `isApiResponse`/`isCharacter` из `src/api/rick-morty.types.ts`.

**Структура:** один спек на сценарий, page-objects не выносил — 4 сценария,
селекторы не дублируются критично. Селекторы по ролям и `aria-label`
(`getByRole('button', { name: 'Next' })`, `getByLabel('Search query')`),
а не по CSS-классам — устойчивее к рефакторингу.
