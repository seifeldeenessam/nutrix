import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NutrixIconName } from '../ui/icon';
import { Icon } from '../ui/icon';

export type TabId = 'home' | 'nutrition' | 'explore' | 'workout' | 'profile';

const TABS: { id: TabId; icon: NutrixIconName }[] = [
	{ id: 'home', icon: 'house' },
	{ id: 'nutrition', icon: 'fork-knife' },
	{ id: 'explore', icon: 'compass' },
	{ id: 'workout', icon: 'barbell' },
	{ id: 'profile', icon: 'user' }
];

const VOLT = '#FEE540';
const MUTE = '#C0C0C0';

interface Props {
	active: TabId;
	onChange: (tab: TabId) => void;
}

export function BottomBar({ active, onChange }: Props) {
	const insets = useSafeAreaInsets();

	return (
		<View style={[styles.container, { paddingBottom: insets.bottom }]}>
			{TABS.map((tab) => {
				const isActive = tab.id === active;
				return (
					<Pressable key={tab.id} onPress={() => onChange(tab.id)} style={styles.tab}>
						{({ pressed }) => (
							<View style={{ opacity: pressed ? 0.7 : 1 }}>
								<Icon name={tab.icon} size={28} color={isActive ? VOLT : MUTE} />
							</View>
						)}
					</Pressable>
				);
			})}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		width: '100%',
		backgroundColor: 'rgba(0,0,0,0.78)',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: -4 },
		shadowOpacity: 0.25,
		shadowRadius: 4,
		elevation: 10
	},
	tab: { flex: 1, height: 83, alignItems: 'center', justifyContent: 'center' }
});
