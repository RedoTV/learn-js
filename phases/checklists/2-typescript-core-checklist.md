# Фаза 2. TypeScript Core checklist

1. Создай структуру из основной фазы в `sandbox/phase-2`.
2. Создай `tsconfig.json` и включи strict mode.
3. В `models.ts` опиши `User`, `Product`, `Order`, `OrderItem`.
4. В `dto.ts` опиши `CreateUserDto`, `UpdateUserDto`, `CreateOrderDto`, `UpdateOrderDto`.
5. В `responses.ts` опиши `ApiSuccess`, `ApiFailure`, `Result<TSuccess, TError>`.
6. В `guards.ts` сделай хотя бы один type guard, например `isApiFailure`.
7. В `utils.ts` сделай `formatValue` и еще 2-3 функции, где нужно narrowing.
8. В `generics.ts` сделай `paginate<T>`, `groupBy<T, K>`, `getEntityById<T extends { id: string }>`.
9. В `config.ts` опиши типизированный config объект.
10. В `index.ts` собери несколько примеров использования всех типов и функций.
11. Отдельно проверь `Partial`, `Pick`, `Omit`, `Record` на реальных сущностях.
12. Не используй `any`, пока не упрешься в реальную причину.
13. Если хочется написать `as`, сначала попробуй выразить тип через narrowing или generic.
14. В `notes.md` запиши, где TypeScript реально помог, а где ты сам запутался.
15. Переходи дальше только когда сможешь объяснить, зачем тебе каждый тип в проекте.
