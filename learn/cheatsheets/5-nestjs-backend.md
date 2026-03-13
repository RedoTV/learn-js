# Шпора 5 — NestJS Backend

## Главная мысль

NestJS полезен не декораторами, а дисциплиной слоёв и DI.

- `@Module` задаёт границы части системы.
- `@Controller` работает на уровне HTTP или другого транспорта.
- `@Injectable` делает класс участником DI-контейнера.
- Сервис должен описывать use case, а не детали транспорта.

## Базовая структура

```ts
@Module({
	controllers: [UsersController],
	providers: [UsersService, UsersRepository],
})
export class UsersModule {}
```

```ts
@Controller("users")
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Post()
	create(@Body() dto: CreateUserDto) {
		return this.usersService.create(dto);
	}
}
```

```ts
@Injectable()
export class UsersService {
	constructor(private readonly usersRepository: UsersRepository) {}

	async create(dto: CreateUserDto) {
		return this.usersRepository.create(dto);
	}
}
```

## Где что должно жить

### Controller

- принимает HTTP-запрос;
- получает `params`, `query`, `body`;
- вызывает service;
- возвращает ответ.

### Service

- реализует use case;
- координирует доменные шаги;
- обращается к repository, cache, другим сервисам.

### Repository

- знает про ORM, SQL, query builder;
- не знает про HTTP;
- не принимает DTO контроллера, если это уже мешает слою.

## DTO

DTO это контракт входа или выхода транспорта.

```ts
export class CreateUserDto {
	@IsEmail()
	email: string;

	@MinLength(8)
	password: string;
}
```

DTO не обязано быть вашей доменной моделью или ORM-entity.

## Pipes, Guards, Interceptors, Filters

### Pipe

Нужен для преобразования и валидации входных данных.

Примеры:

- `ValidationPipe`;
- `ParseIntPipe`.

```ts
@Get(":id")
findOne(@Param("id", ParseIntPipe) id: number) {
	return this.usersService.findById(id);
}
```

### Guard

Решает, можно ли допустить запрос к обработчику.

Примеры:

- проверка JWT;
- проверка ролей.

### Interceptor

Оборачивает выполнение handler.

Примеры:

- логирование;
- преобразование ответа;
- тайминг;
- кэширование.

### Filter

Централизованно маппит исключения в ответ.

Пример:

```ts
@Catch(EntityNotFoundError)
export class EntityNotFoundFilter implements ExceptionFilter {
	catch(exception: EntityNotFoundError, host: ArgumentsHost) {
		const response = host.switchToHttp().getResponse();
		response.status(404).json({ message: exception.message });
	}
}
```

## Что часто делают неправильно

### Вся логика в контроллере

Плохо:

```ts
@Post()
async create(@Body() dto: CreateUserDto) {
	const existing = await this.usersRepository.findByEmail(dto.email);

	if (existing) {
		throw new ConflictException("Email already exists");
	}

	const passwordHash = await this.hashService.hash(dto.password);
	return this.usersRepository.create({ ...dto, passwordHash });
}
```

Почему плохо:

- контроллер стал толстым;
- use case нельзя нормально переиспользовать;
- тестировать сложнее;
- transport и business logic смешались.

### Модуль без границы

Если один модуль знает и про пользователей, и про заказы, и про платежи, это уже не модуль, а свалка.

## Пример нормального use case

```ts
@Injectable()
export class UsersService {
	constructor(
		private readonly usersRepository: UsersRepository,
		private readonly hashService: HashService,
	) {}

	async create(dto: CreateUserDto) {
		const existingUser = await this.usersRepository.findByEmail(dto.email);

		if (existingUser) {
			throw new ConflictException("Email already exists");
		}

		const passwordHash = await this.hashService.hash(dto.password);

		return this.usersRepository.create({
			email: dto.email,
			passwordHash,
		});
	}
}
```

## Подключение БД и Redis

Не подключай инфраструктуру ради галочки.

Сначала формулируй use case:

- БД нужна для хранения пользователей, заказов, транзакций.
- Redis нужен для кэша, rate limit, сессий, очередей, idempotency или временных ключей.

Плохой ответ на вопрос "зачем Redis":

- "потому что так современно".

## Тестируемость

NestJS хорош тогда, когда зависимости можно заменить в тесте.

Если сервис жёстко завязан на статические вызовы, глобальные состояния и побочные эффекты, DI почти теряет смысл.

## Мини-чеклист

- Могу ли я описать границу каждого модуля.
- Тонкие ли у меня контроллеры.
- Понимаю ли я различие между pipe и guard.
- Есть ли у каждого инфраструктурного элемента реальный use case.
- Можно ли протестировать service отдельно от HTTP-слоя.