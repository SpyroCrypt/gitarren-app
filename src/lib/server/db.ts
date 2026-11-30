import { MongoClient, type Db, type MongoClientOptions } from 'mongodb';
import { MONGODB_URI } from '$app/env/private';

const options = {
	// Fail with an error before the Netlify function times out (driver default: 30 s).
	serverSelectionTimeoutMS: 5000,
	maxPoolSize: 5
} satisfies Partial<MongoClientOptions>;

/**
 * Thrown when no connection can be established. Driver errors can contain parts of the
 * connection string (e.g. the host), so only the error type is kept.
 */
export class DatabaseConnectionError extends Error {
	constructor(reason: string) {
		super(`Could not connect to MongoDB (${reason})`);
		this.name = 'DatabaseConnectionError';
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
		throw new DatabaseConnectionError(error instanceof Error ? error.name : 'unknown error');
	}
}

// Shared by all requests of a server instance. Created on first use, not on import,
// so that the build does not need a database.
let clientPromise: Promise<MongoClient> | undefined;

/** Returns the database named in MONGODB_URI. */
export async function getDb(): Promise<Db> {
	const pending = (clientPromise ??= connect());
	try {
		return (await pending).db();
	} catch (error) {
		// Do not keep a failed connection, so that the next request can try again.
		if (clientPromise === pending) clientPromise = undefined;
		throw error;
	}
}
