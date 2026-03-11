export function paginate<T>(items: T[], page = 1, pageSize = 10) {
  const total = items.length;
  const start = (page - 1) * pageSize;
  const data = items.slice(start, start + pageSize);
  return { data, page, pageSize, total } as const;
}

export function getEntityById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((i) => i.id === id);
}

export function assertNever(x: never): never {
  throw new Error('Unexpected object: ' + JSON.stringify(x));
}
