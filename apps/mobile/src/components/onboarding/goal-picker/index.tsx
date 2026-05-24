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
		<View style={styles.form}>
			{PHYSIQUE_GOALS.map((goal) => {
				const selected = value === goal.key;
				return (
					<Pressable key={goal.key} onPress={() => onSelect(goal.key as PhysiqueGoalKind)} style={[styles.card, selected && styles.cardSelected]}>
						<View style={[styles.iconContainer, selected && styles.iconContainerSelected]}>
							<goal.icon size={16} color={selected ? colors.background : colors.accent} />
						</View>
						<View style={styles.cardText}>
							<Text weight="semibold">{goal.label}</Text>
							<Text variant="body-sm" color="subtle">
								{goal.description}
							</Text>
						</View>
					</Pressable>
				);
			})}
		</View>
	);
}
