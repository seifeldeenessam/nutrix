import z from 'zod';

export class PersonalTrainerRepository {
	static get() {
		return z.object({
			id: z.uuid(),
			userId: z.uuid(),
			createdAt: z.iso.datetime(),
			updatedAt: z.iso.datetime()
		});
	}

	static create() {
		return z.object({
			userId: z.uuid()
		});
	}
}

export type PersonalTrainer = z.infer<ReturnType<typeof PersonalTrainerRepository.get>>;
export type PersonalTrainerCreatePayload = z.infer<ReturnType<typeof PersonalTrainerRepository.create>>;
