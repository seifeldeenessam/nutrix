import { Text } from '@/components/ui/text';
import { CustomerActivityLevelEnum } from '@repo/database/repositories/customer';
import React from 'react';
import { Pressable, View } from 'react-native';
import { IntensityBars } from './intensity-bars';
import { ACTIVITY_LEVELS, styles } from './lib';

interface Props {
	value: string;
	onSelect: (level: CustomerActivityLevelEnum) => void;
}

export default function ActivityPicker({ value, onSelect }: Props) {
	return (
		<View style={styles.form}>
			{ACTIVITY_LEVELS.map((level) => {
				const selected = value === level.key;
				return (
					<Pressable key={level.key} onPress={() => onSelect(level.key as CustomerActivityLevelEnum)} style={[styles.card, selected && styles.cardSelected]}>
						<IntensityBars count={level.bars} selected={selected} />
						<View style={styles.cardText}>
							<Text style={[styles.cardLabel, selected && styles.cardLabelSelected]}>{level.label}</Text>
							<Text style={[styles.cardDesc, selected && styles.cardDescSelected]}>{level.desc}</Text>
						</View>
					</Pressable>
				);
			})}
		</View>
	);
}
