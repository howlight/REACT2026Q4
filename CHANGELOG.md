# Decision log — Mini-shop (Task 3) ENG

## State library: Redux Toolkit

**Choice:** Redux Toolkit (RTK).

**Why:** I chose RTK because it provides a predictable data flow and fits the "partial updates" requirement well: selectors subscribe a component only to the necessary slice of state, so when the cart changes, only the affected cards re-render. Additionally, the built-in `createAsyncThunk` handles catalog fetching without manual `useEffect` or `loading`/`error` state management inside components. Zustand is lighter and more minimalist, but RTK offers more structure out of the box (DevTools, Immer, thunk), which is great for testability and code reviews.

## Store shape / slices

**Store structure:**

```
store
├── products: { items, status, error }   ← catalog
└── cart:     { items }                  ← cart
```

**Why this structure:**

- `products` is a separate slice because the catalog and the cart change for different reasons and at different times. Fetching the catalog (`createAsyncThunk`) shouldn't touch the cart.
- `status` (`idle | loading | succeeded | failed`) and `error` follow the standard thunk lifecycle pattern; `CatalogPage` uses them to render a skeleton, an error message, or the product list.
- `cart.items` stores `{ product, quantity }` — a snapshot of the product plus its quantity. This decouples the cart from whether the catalog is loaded and allows it to survive page reloads.
- `total` and `count` **are not stored** in state — they are derived via selectors (`selectCartTotal`, `selectCartCount`). This prevents state desynchronization between `items` and the calculated totals.
- `selectItemQuantity(productId)` is a parameterized selector so that each `ProductCard` subscribes only to the quantity of its own product.

## Context vs store: theme and cart

**Theme in Context, cart in the store.**

**Why theme is in Context:** The theme changes rarely (maybe one click per session), is needed everywhere, and re-rendering the entire tree on toggle isn't an issue. Context doesn't support granular subscriptions (via selectors): any consumer component re-renders whenever the context value changes. For a theme (light/dark), this is completely fine.

**Why cart is in the store:** The cart updates frequently (on every "Add" click), is needed across multiple parts of the app, and it's crucial that only the affected components re-render. A store with selectors provides exactly that — `selectItemQuantity(id)` prevents unrelated product cards from re-rendering. Using Context for the cart would be a poor choice, as any quantity update would re-render all subscribed components.

---

# Decision log — Mini-shop (Task 3) RU

## State library: Redux Toolkit

**Выбор:** Redux Toolkit (RTK).

**Почему:** выбрал RTK, потому что он даёт предсказуемый поток данных и хорошо ложится на требование «partial updates»: селекторы подписывают компонент только на нужный срез, и при изменении корзины ререндерятся только затронутые карточки. Плюс встроенный `createAsyncThunk` закрывает загрузку каталога без ручных `useEffect`/`loading/error` в компонентах. Zustand легче и минималистичнее, но у RTK больше структуры «из коробки» (DevTools, Immer, thunk), что удобно для тестируемости и для ревью.

## Store shape / slices

**Структура стора:**

```
store
├── products: { items, status, error }   ← каталог
└── cart:     { items }                  ← корзина
```

**Почему так:**

- `products` - отдельный слайс, потому что каталог и корзина меняются по разным причинам и в разное время. Загрузка каталога (`createAsyncThunk`) не должна трогать корзину.
- `status` (`idle | loading | succeeded | failed`) и `error` - стандартная модель жизненного цикла thunk'а; по ним `CatalogPage` показывает скелетон, ошибку или товары.
- `cart.items` хранит `{ product, quantity }` - снимок товара + количество. Так корзина не зависит от того, загружен ли каталог, и переживает reload.
- `total` и `count` **не хранятся** в state - считаются селекторами (`selectCartTotal`, `selectCartCount`). Это исключает рассинхрон между `items` и суммой.
- `selectItemQuantity(productId)` - селектор с параметром, чтобы `ProductCard` подписывалась только на количество своего товара.

## Context vs store: theme и cart

**Тема — в Context, корзина — в store.**

**Почему тема в Context:** тема меняется редко (клик раз в сессию), нужна везде, и ререндер всего дерева при переключении не проблема. Context не умеет в точечную подписку (через селекторы): любой компонент-потребитель ререндерится при любом изменении значения. Для темы (light/dark) это нормально.

**Почему корзина в store:** корзина меняется часто (каждый клик Add), нужна в разных местах, и важно, чтобы ререндерились только затронутые компоненты. Store с селекторами даёт именно это - `selectItemQuantity(id)` не ререндерит чужие карточки. Context для корзины был бы плохим выбором: любое изменение количества ререндерило бы все подписанные компоненты.
