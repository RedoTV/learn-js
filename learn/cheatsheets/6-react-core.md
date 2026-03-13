# Шпора 6 — React Core

## Главная мысль

React не про "писать HTML в JavaScript", а про управление состоянием интерфейса.

- UI это функция от state.
- Props текут сверху вниз.
- Компонент должен иметь одну понятную ответственность.
- `useEffect` нужен для side effects, а не для любых вычислений.

## Props и state

```tsx
type CounterProps = {
	initialValue?: number;
};

export function Counter({ initialValue = 0 }: CounterProps) {
	const [count, setCount] = useState(initialValue);

	return (
		<button onClick={() => setCount((value) => value + 1)}>
			Count: {count}
		</button>
	);
}
```

- Props приходят извне.
- State живёт внутри компонента.
- Если одно состояние нужно нескольким потомкам, поднимай его выше.

## Как не дублировать состояние

Плохо:

```tsx
const [user, setUser] = useState<User | null>(null);
const [userName, setUserName] = useState("");
```

Если `userName` можно получить из `user`, не храни вторую копию состояния без причины.

Лучше:

```tsx
const userName = user?.name ?? "";
```

## Controlled inputs

```tsx
export function LoginForm() {
	const [email, setEmail] = useState("");

	return (
		<input
			value={email}
			onChange={(event) => setEmail(event.target.value)}
			placeholder="Email"
		/>
	);
}
```

Почему это удобно:

- можно валидировать ввод;
- можно блокировать submit;
- можно синхронизировать форму с UI;
- проще отлаживать.

## `useEffect`: когда нужен, а когда нет

Нужен для side effects:

- запросов;
- подписок;
- таймеров;
- работы с DOM API;
- синхронизации с внешней системой.

```tsx
useEffect(() => {
	document.title = `Users: ${users.length}`;
}, [users.length]);
```

Не нужен для простых вычислений из props и state.

Плохо:

```tsx
const [fullName, setFullName] = useState("");

useEffect(() => {
	setFullName(`${user.firstName} ${user.lastName}`);
}, [user.firstName, user.lastName]);
```

Лучше:

```tsx
const fullName = `${user.firstName} ${user.lastName}`;
```

## Состояния экрана

Нормальный экран почти всегда имеет минимум четыре состояния:

- loading;
- error;
- empty;
- success.

```tsx
if (isLoading) {
	return <Spinner />;
}

if (error) {
	return <ErrorMessage text={error.message} />;
}

if (users.length === 0) {
	return <EmptyState text="No users yet" />;
}

return <UsersTable users={users} />;
```

Если ты не спроектировал эти состояния, экран почти наверняка сырой.

## Разделение компонентов

### Хорошие признаки

- компонент решает одну задачу;
- props понятные;
- компонент можно переиспользовать или хотя бы легко читать;
- локальный state относится только к его ответственности.

### Плохие признаки

- компонент на 300 строк с логикой формы, списка, модалки и запросов;
- пропсы вроде `data`, `config`, `options`, `helpers` без ясного смысла;
- одно и то же состояние в трёх местах.

## Обновление состояния

Если следующее значение зависит от предыдущего, используй functional update.

```tsx
setCount((current) => current + 1);
```

Это надёжнее, чем:

```tsx
setCount(count + 1);
```

## Работа со списками

Нужен стабильный `key`.

```tsx
{users.map((user) => (
	<UserRow key={user.id} user={user} />
))}
```

Не используй индекс как `key`, если список может меняться по порядку или фильтроваться.

## Частые ошибки

- `useEffect` вместо обычного вычисления.
- Дублирование derived state.
- Слишком высокий state без причины.
- Слишком низкий state, который нужен нескольким компонентам.
- Отсутствие `loading`, `error`, `empty` состояний.

## Мини-чеклист

- Понимаю ли я, какой state локальный, а какой общий.
- Есть ли у экрана все базовые состояния.
- Нет ли `useEffect`, который можно удалить и заменить вычислением.
- Не дублирую ли я одни и те же данные в нескольких `useState`.
- Можно ли объяснить ответственность компонента одним предложением.