import z from 'zod';
import { CustomerActivityLevel, CustomerGender } from '../generated/enums';

export class CustomerRepository {
	static gender = ['MALE', 'FEMALE'] satisfies CustomerGender[];

	static activityLevel = ['SEDENTARY', 'LIGHTLY_ACTIVE', 'MODERATELY_ACTIVE', 'VERY_ACTIVE', 'EXTREMELY_ACTIVE'] satisfies CustomerActivityLevel[];

	static get() {
		return z.object({
			id: z.uuid(),
			height: z.number(),
			weight: z.number(),
			bmi: z.number(),
			birthdate: z.iso.datetime(),
			gender: z.enum(CustomerRepository.gender),
			activityLevel: z.enum(CustomerRepository.activityLevel),
			latitude: z.number(),
			longitude: z.number(),
			userId: z.uuid(),
			createdAt: z.iso.datetime(),
			updatedAt: z.iso.datetime()
		});
	}

	static create() {
		return z.object({
			height: z.number(),
			weight: z.number(),
			bmi: z.number(),
			birthdate: z.iso.datetime(),
			gender: z.enum(CustomerRepository.gender),
			activityLevel: z.enum(CustomerRepository.activityLevel),
			latitude: z.number().nullable(),
			longitude: z.number().nullable(),
			userId: z.uuid()
		});
	}
}

export type Customer = z.infer<ReturnType<typeof CustomerRepository.get>>;
export type CustomerGenderEnum = (typeof CustomerRepository.gender)[number];
export type CustomerActivityLevelEnum = (typeof CustomerRepository.activityLevel)[number];
export type CustomerCreatePayload = z.infer<ReturnType<typeof CustomerRepository.create>>;
