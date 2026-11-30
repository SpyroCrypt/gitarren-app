import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: {
		description: 'MongoDB connection string including the database name',
		// Server-only and read at runtime (defaults: public: false, static: false).
		// Error messages must never contain the value.
		schema: (value) => {
			if (!value) throw new Error('MONGODB_URI is not set');
			if (!/^mongodb(\+srv)?:\/\//.test(value)) {
				throw new Error('MONGODB_URI must start with mongodb:// or mongodb+srv://');
			}
			return value;
		}
	}
});
