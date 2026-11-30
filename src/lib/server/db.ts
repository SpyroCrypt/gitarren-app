import { MongoClient, MongoError, type Db, type MongoClientOptions } from 'mongodb';
import { error as httpError } from '@sveltejs/kit';
import { MONGODB_URI } from '$app/env/private';

const options = {
	// Fail with an error before the Netlify function times out (driver default: 30 s).
	serverSelectionTimeoutMS: 5000,
	maxPoolSize: 5
} satisfies Partial<MongoClientOptions>;

/**
 * Thrown when the database cannot be reached or rejects an operation. Driver errors can contain
 * parts of the connection string (e.g. the host), so only the error type is kept.
 */
export class DatabaseError extends Error {
	constructor(message: string, cause: unknown) {
		super(`${message} (${cause instanceof Error ? cause.name : 'unknown error'})`);
		this.name = 'DatabaseError';
	}
}

async function connect(): Promise<MongoClient> {
	let client: MongoClient | undefined;
	try {
		// The cast is needed because the driver's option types depend on @types/node,
		// without which TypeScript treats all TLS options as required.
		client = new MongoClient(MONGODB_URI, options as MongoClientOptions);
		return await client.connect();
	} catch (error) {
		await client?.close().catch(() => {});
		throw new DatabaseError('Could not connect to MongoDB', error);
	}
}

// Shared by all requests of a server instance. Created on first use, not on import,
// so that the build does not need a database.
let clientPromise: Promise<MongoClient> | undefined;

/** Returns the database named in MONGODB_URI. */
async function getDb(): Promise<Db> {
	const pending = (clientPromise ??= connect());
	try {
		return (await pending).db();
	} catch (error) {
		// Do not keep a failed connection, so that the next request can try again.
		if (clientPromise === pending) clientPromise = undefined;
		throw error;
	}
}

/** Runs a database operation. Rejects with a `DatabaseError` if the database fails. */
export async function withDb<T>(operation: (db: Db) => Promise<T>): Promise<T> {
	const db = await getDb();
	try {
		return await operation(db);
	} catch (error) {
		if (error instanceof MongoError) throw new DatabaseError('MongoDB operation failed', error);
		throw error;
	}
}

/** For `load` functions: shows the error page with status 503 if the database fails. */
export async function orServiceUnavailable<T>(result: Promise<T>): Promise<T> {
	try {
		return await result;
	} catch (error) {
		if (!(error instanceof DatabaseError)) throw error;
		console.error(error.message);
		httpError(503, 'Service Unavailable');
	}
}
