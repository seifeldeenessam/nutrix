import { Column } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { colors } from '@/lib/tokens';
import { CustomerActivityLevelEnum } from '@repo/database/repositories/customer';
import { Pressable, View } from 'react-native';
import { ACTIVITY_LEVELS, styles } from './lib';

interface Props {
	value: string;
	onSelect: (activityLevel: CustomerActivityLevelEnum) => void;
}

export default function ActivityPicker({ value, onSelect }: Props) {
	return (
		<Column gap={12}>
			{ACTIVITY_LEVELS.map((level) => {
				const selected = value === level.key;
				return (
					<Pressable key={level.key} onPress={() => onSelect(level.key as CustomerActivityLevelEnum)} style={[styles.card, selected && styles.cardSelected]}>
						<View style={[styles.iconContainer, selected && styles.iconContainerSelected]}>
							<level.icon size={16} color={selected ? colors.background : colors.accent} />
						</View>
						<Column flex={1} gap={2}>
							<Text weight="semibold">{level.label}</Text>
							<Text variant="body-sm" color="subtle">
								{level.description}
							</Text>
						</Column>
					</Pressable>
				);
			})}
		</Column>
	);
}
