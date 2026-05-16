import { api } from '@/lib/api';
import { Customer, CustomerCreatePayload } from '@repo/database/repositories/customer';

export class RegisterService {
	async customer(data: CustomerCreatePayload) {
		return await api.post<Customer>('/register/customer', data);
	}
}
