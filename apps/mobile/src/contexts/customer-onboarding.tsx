import { PhysiqueGoalKind } from '@repo/database/generated/enums';
import { CustomerActivityLevelEnum, CustomerGenderEnum } from '@repo/database/repositories/customer';
import React from 'react';

interface CustomerOnboardingData {
	goal: PhysiqueGoalKind;
	gender: CustomerGenderEnum;
	birthdate: Date;
	height: number;
	weight: number;
	bmi: number;
	activityLevel: CustomerActivityLevelEnum;
	latitude: number | null;
	longitude: number | null;
}

interface CustomerOnboardingContextValue {
	data: CustomerOnboardingData;
	setData: (patch: Partial<CustomerOnboardingData>) => void;
}

function getDefaultDate() {
	const now = new Date();
	now.setFullYear(now.getFullYear() - 25);
	return now;
}

const CustomerOnboardingContext = React.createContext<CustomerOnboardingContextValue | null>(null);

const initialData: CustomerOnboardingData = {
	goal: 'LOSE_WEIGHT',
	gender: 'MALE',
	birthdate: getDefaultDate(),
	height: 170,
	weight: 70,
	bmi: 22,
	activityLevel: 'SEDENTARY',
	latitude: null,
	longitude: null
};

export function CustomerOnboardingProvider({ children }: { children: React.ReactNode }) {
	const [data, setDataState] = React.useState<CustomerOnboardingData>(initialData);

	const setData = React.useCallback((patch: Partial<CustomerOnboardingData>) => {
		setDataState((prev) => ({ ...prev, ...patch }));
	}, []);

	return <CustomerOnboardingContext.Provider value={{ data, setData }}>{children}</CustomerOnboardingContext.Provider>;
}

export function useCustomerOnboarding() {
	const ctx = React.useContext(CustomerOnboardingContext);
	if (!ctx) throw new Error('useCustomerOnboarding must be used within CustomerOnboardingProvider');
	return ctx;
}
