import { Column } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { colors } from '@/lib/tokens';
import { PhysiqueGoalKind } from '@repo/database/generated/enums';
import { Pressable, View } from 'react-native';
import { PHYSIQUE_GOALS, styles } from './lib';

interface Props {
	value: string;
	onSelect: (goal: PhysiqueGoalKind) => void;
}

export default function GoalPicker({ value, onSelect }: Props) {
	return (
		<Column gap={12}>
			{PHYSIQUE_GOALS.map((goal) => {
				const selected = value === goal.key;
				return (
					<Pressable key={goal.key} onPress={() => onSelect(goal.key as PhysiqueGoalKind)} style={[styles.card, selected && styles.cardSelected]}>
						<View style={[styles.iconContainer, selected && styles.iconContainerSelected]}>
							<goal.icon size={16} color={selected ? colors.background : colors.accent} />
						</View>
						<Column flex={1} gap={2}>
							<Text weight="semibold">{goal.label}</Text>
							<Text variant="body-sm" color="subtle">
								{goal.description}
							</Text>
						</Column>
					</Pressable>
				);
			})}
		</Column>
	);
}
