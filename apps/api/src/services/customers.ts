import { Client, Prisma } from '@repo/database';
import { CustomerCreatePayload, CustomerRepository } from '@repo/database/repositories/customer';
import { validateSchema } from '@repo/lib/utils';
import { UserService } from './users';

export class CustomerService {
	constructor(private readonly client: Client) {}

	private include = { user: true } satisfies Prisma.CustomerInclude;

	async list(where: Prisma.CustomerWhereInput) {
		return await this.client.customer.findMany({ where, include: this.include });
	}

	async find(where: Prisma.CustomerWhereUniqueInput) {
		return await this.client.customer.findUnique({ where, include: this.include });
	}

	async create(payload: CustomerCreatePayload) {
		validateSchema(CustomerRepository.create(), payload);

		const user = await new UserService(this.client).find({ id: payload.userId });
		if (!user) throw new Error('User not found');

		const customer = await this.find({ userId: payload.userId });
		if (customer) throw new Error('User is already registered as a customer');

		return await this.client.customer.create({ data: payload });
	}
}
