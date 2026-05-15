import { Client, Prisma } from '@repo/database';
import { UserService } from './users';

export class PersonalTrainerService {
	constructor(private readonly client: Client) {}

	private include = { user: true } satisfies Prisma.PersonalTrainerInclude;

	async list(where: Prisma.PersonalTrainerWhereInput) {
		return await this.client.personalTrainer.findMany({ where, include: this.include });
	}

	async find(where: Prisma.PersonalTrainerWhereUniqueInput) {
		return await this.client.personalTrainer.findUnique({ where, include: this.include });
	}

	async create(userId: string) {
		const user = await new UserService(this.client).find({ id: userId });
		if (!user) throw new Error('User not found');

		const personalTrainer = await this.find({ userId });
		if (personalTrainer) throw new Error('User is already registered as a personal trainer');

		return await this.client.personalTrainer.create({ data: { user: { connect: { id: user.id } } } });
	}
}
