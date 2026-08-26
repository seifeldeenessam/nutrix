import Layout from '@/components/onboarding/layout';
import { Column } from '@/components/ui/layout';
import React from 'react';
import { ActivityIndicator } from 'react-native';

const STEPS: Array<React.LazyExoticComponent<React.ComponentType>> = [
	React.lazy(() => import('./steps/goal')),
	React.lazy(() => import('./steps/gender')),
	React.lazy(() => import('./steps/birthdate')),
	React.lazy(() => import('./steps/height')),
	React.lazy(() => import('./steps/weight')),
	React.lazy(() => import('./steps/activity')),
	React.lazy(() => import('./steps/location')),
	React.lazy(() => import('./steps/summary'))
];

function FallbackSpinner() {
	return <Column flex={1} justify='center' align='center'>
		<ActivityIndicator />
	</Column>
}

export default function CustomerOnboardingScreen() {
	const [currentStep, setCurrentStep] = React.useState(0);

	const goNext = React.useCallback(() => {
		setCurrentStep((c) => Math.min(c + 1, STEPS.length - 1));
	}, []);

	const goBack = React.useCallback(() => {
		setCurrentStep((c) => Math.max(c - 1, 0));
	}, []);

	const ActiveStep = STEPS[currentStep];

	return (
		<Layout step={currentStep} onNext={goNext} onBack={goBack} negativeAction={currentStep === 0 ? 'logout' : 'back'} hideCTA={currentStep === 7}>
			<React.Suspense fallback={<FallbackSpinner />}>
				<ActiveStep />
			</React.Suspense>
		</Layout>
	);
}
