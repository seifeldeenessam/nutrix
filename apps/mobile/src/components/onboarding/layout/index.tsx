import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { colors } from '@/lib/tokens';
import { router } from 'expo-router';
import { ChevronLeftIcon } from 'lucide-react-native';
import React from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';

interface Props {
	kicker: string;
	hero: string;
	sub: string;
	onSubmit: () => void;
	buttonLabel?: string;
	step?: number;
	total?: number;
	disabled?: boolean;
	loading?: boolean;
	hideBack?: boolean;
	showSkip?: boolean;
	onSkip?: () => void;
}

export default function Layout({ step, total, kicker, hero, sub, buttonLabel = 'Continue', onSubmit, disabled, loading, hideBack, showSkip, onSkip, children }: React.PropsWithChildren<Props>) {
	const progressAnim = React.useRef(new Animated.Value(0)).current;
	const [containerWidth, setContainerWidth] = React.useState(0);

	React.useEffect(() => {
		Animated.timing(progressAnim, {
			toValue: (step || 6) / (total || 6),
			duration: 350,
			useNativeDriver: false,
			easing: (t) => {
				const p = t;
				return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
			}
		}).start();
	}, [step, total]);

	const progressWidth = progressAnim.interpolate({
		inputRange: [0, 1],
		outputRange: [0, containerWidth]
	});

	return (
		<View style={styles.container}>
			<View style={[styles.header, hideBack && { marginTop: 16 }]}>
				{!hideBack && <Button onPress={() => router.back()} variant="ghost" size="icon-md" startIcon={ChevronLeftIcon} />}
				{!!step && !!total && (
					<Text variant="subheading" weight="semibold" style={styles.headerStep}>
						{String(step).padStart(2, '0')} / {String(total).padStart(2, '0')}
					</Text>
				)}
			</View>

			<View style={styles.progressTrack} onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}>
				<Animated.View style={[styles.progressFill, { width: progressWidth }]} />
			</View>

			<View style={styles.hero}>
				<Text variant="caption" style={styles.kicker}>
					{kicker}
				</Text>
				<Text style={styles.heroText}>{hero}</Text>
				<Text variant="caption" style={styles.sub}>
					{sub}
				</Text>
			</View>

			<View style={styles.content}>{children}</View>

			<View style={styles.footer}>
				{showSkip && (
					<TouchableOpacity onPress={onSkip} style={styles.skipPill}>
						<Text variant="caption" style={styles.skipLabel}>
							Skip
						</Text>
					</TouchableOpacity>
				)}
				<View style={styles.ctaWrap}>
					<Button label={buttonLabel} onPress={onSubmit} state={disabled || loading ? 'disabled' : 'default'} loading={loading} />
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, gap: 24, paddingBottom: 8 },
	header: { flexDirection: 'row', alignItems: 'center' },
	headerStep: { position: 'absolute', left: 0, right: 0, textAlign: 'center', color: colors.textSecondary, fontFamily: 'BebasNeue', zIndex: -1 },
	progressTrack: { height: 4, backgroundColor: colors.surface, borderRadius: 2, overflow: 'hidden' },
	progressFill: { height: 4, backgroundColor: colors.accent, borderRadius: 2 },
	hero: { gap: 6 },
	kicker: { color: colors.textMuted, letterSpacing: 1 },
	heroText: { fontFamily: 'BebasNeue', fontSize: 40, lineHeight: 44, color: colors.black },
	sub: { color: colors.textSecondary },
	content: { flex: 1, justifyContent: 'center' },
	footer: { gap: 12 },
	skipPill: { alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.surface },
	skipLabel: { color: colors.textSecondary },
	ctaWrap: { width: '100%' }
});
