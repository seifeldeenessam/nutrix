import { api } from '@/lib/api';
import { User } from '@repo/database/repositories/user';

export class UserService {
	async get() {
		return await api.get<User | null>('/users');
	}
}
