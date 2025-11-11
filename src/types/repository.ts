export interface DBRepository<T> {
	findAll: () => Promise<T[]>;
	findById: (id: string) => Promise<T | null | undefined>;
}
