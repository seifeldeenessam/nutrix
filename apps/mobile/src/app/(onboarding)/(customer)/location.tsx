import Layout from '@/components/onboarding/layout';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { colors } from '@/lib/tokens';
import { router } from 'expo-router';
import { CheckCircleIcon, MapPinIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function LocationScreen() {
	const { data, setData } = useCustomerOnboarding();

	const [locationStatus, setLocationStatus] = React.useState<'idle' | 'fetching' | 'fetched'>(data.latitude !== null ? 'fetched' : 'idle');

	function handleGetLocation() {
		setLocationStatus('fetching');
		setTimeout(() => {
			setData({ latitude: 40.7484, longitude: -73.9857 });
			setLocationStatus('fetched');
		}, 1200);
	}

	function handleSkip() {
		setData({ latitude: null, longitude: null });
		router.push('./summary');
	}

	function handleSubmit() {
		router.push('./summary');
	}

	return (
		<Layout
			step={6}
			total={6}
			kicker="STEP 06 · LOCATION"
			hero={'WHERE ARE\nYOU BASED?'}
			sub="Helps us find nearby coaches and gyms."
			disabled={false}
			onSubmit={handleSubmit}
			showSkip={true}
			onSkip={handleSkip}
		>
			{locationStatus === 'idle' || locationStatus === 'fetching' ?
				<View style={styles.card}>
					<MapPinIcon size={40} color={colors.textSecondary} />
					<Text weight="semibold" style={styles.cardTitle}>
						Allow location access
					</Text>
					<Text variant="caption" style={styles.cardSub}>
						We use your location to suggest nearby coaches.
					</Text>
					<Button label="Find my location" state={locationStatus === 'fetching' ? 'disabled' : 'default'} onPress={handleGetLocation} />
				</View>
			:	<View style={styles.successCard}>
					<CheckCircleIcon size={36} color={colors.success} />
					<Text weight="semibold" style={styles.successTitle}>
						Location found
					</Text>
					<Text variant="caption" style={styles.successSub}>
						New York, NY
					</Text>
				</View>
			}
		</Layout>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: colors.surface,
		borderRadius: 16,
		padding: 24,
		alignItems: 'center',
		gap: 16
	},
	cardTitle: {
		fontSize: 16
	},
	cardSub: {
		color: colors.textSecondary,
		textAlign: 'center'
	},
	successCard: {
		backgroundColor: '#34C75914',
		borderRadius: 16,
		padding: 24,
		alignItems: 'center',
		gap: 12
	},
	successTitle: {
		color: colors.success
	},
	successSub: {
		color: colors.textSecondary
	}
});
