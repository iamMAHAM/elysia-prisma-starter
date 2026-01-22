import { cors } from '@elysiajs/cors';
import { Elysia } from 'elysia';
import { user } from './modules/user';
import { betterAuthPlugin } from './plugin/better-auth';
import { openApiPlugin } from './plugin/openapi';

const app = new Elysia()
	.use(cors())
	.use(openApiPlugin)
	.use(betterAuthPlugin)
	.use(user) // user controller
	.listen(3000);

console.log(
	`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
