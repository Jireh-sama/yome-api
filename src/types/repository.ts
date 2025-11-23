export interface DBRepository<T, K> {
	findAll: () => Promise<T[]>;
	findById: (id: string) => Promise<T | null | undefined>;
	create: (data: K) => Promise<T>;
	remove: (id: string) => Promise<T>;
	update: (id: string, data: Partial<K>) => Promise<T>;
}
