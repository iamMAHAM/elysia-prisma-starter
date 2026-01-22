import Elysia from 'elysia';
import { betterAuthPlugin } from '../../plugin/better-auth';

export const user = new Elysia({ prefix: '/user' }).use(betterAuthPlugin).get(
	'/me',
	({ user }) => {
		return user;
	},
	{ auth: true, tags: ['User'] },
);
