import { Button } from '@/components/ui/button';
import { Column } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { useCustomerOnboarding } from '@/contexts/customer-onboarding';
import { colors } from '@/lib/tokens';
import { CheckCircleIcon, MapPinIcon } from 'lucide-react-native';
import React from 'react';
import { StyleSheet } from 'react-native';

export default function LocationStep() {
	const { data, setData } = useCustomerOnboarding();
	const [locationStatus, setLocationStatus] = React.useState<'idle' | 'fetching' | 'fetched'>(data.latitude !== null ? 'fetched' : 'idle');

	function handleGetLocation() {
		setLocationStatus('fetching');
		setTimeout(() => {
			setData({ latitude: 40.7484, longitude: -73.9857 });
			setLocationStatus('fetched');
		}, 1200);
	}

	if (locationStatus === 'idle' || locationStatus === 'fetching') {
		return (
			<Column align="center" gap={16} style={styles.card}>
				<MapPinIcon size={40} color={colors.textTertiary} strokeWidth={1.75} />
				<Text weight="semibold" style={styles.cardTitle}>
					Allow location access
				</Text>
				<Text variant="body-sm" color="muted" style={styles.cardSub}>
					We use your location to suggest nearby coaches.
				</Text>
				<Button variant="outlined" label="Find my location" disabled={locationStatus === 'fetching'} onPress={handleGetLocation} fullWidth />
			</Column>
		);
	}

	return (
		<Column align="center" gap={12} style={styles.successCard}>
			<CheckCircleIcon size={36} color={colors.success} strokeWidth={1.75} />
			<Text weight="semibold" style={styles.successTitle}>
				Location found
			</Text>
			<Text variant="body-sm" color="muted">
				Cairo, CA
			</Text>
		</Column>
	);
}

const styles = StyleSheet.create({
	card: { backgroundColor: colors.surface, borderRadius: 14, padding: 24 },
	cardTitle: { fontSize: 16 },
	cardSub: { textAlign: 'center' },
	successCard: { backgroundColor: colors.surface, borderRadius: 14, padding: 24 },
	successTitle: { color: colors.success }
});
