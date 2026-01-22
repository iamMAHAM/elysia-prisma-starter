import openapi from '@elysiajs/openapi';
import { OpenAPI } from '../lib/auth';

export const openApiPlugin = openapi({
	documentation: {
		components: await OpenAPI.components,
		paths: await OpenAPI.getPaths(),
	},
});
