import { colors } from '@/lib/tokens';
import { Tabs } from 'expo-router';
import { CompassIcon, DumbbellIcon, HomeIcon, UserIcon, UtensilsCrossedIcon } from 'lucide-react-native';

const tabs = [
	{ name: 'index', title: 'Home', icon: HomeIcon },
	{ name: 'nutrition', title: 'Nutrition', icon: UtensilsCrossedIcon },
	{ name: 'explore', title: 'Explore', icon: CompassIcon },
	{ name: 'workout', title: 'Workouts', icon: DumbbellIcon },
	{ name: 'profile', title: 'Profile', icon: UserIcon }
];

export default function TabLayout() {
	return (
		<Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.accent, tabBarStyle: { backgroundColor: colors.text } }}>
			{tabs.map((tab) => (
				<Tabs.Screen key={tab.name} name={tab.name} options={{ title: tab.title, tabBarIcon: ({ color }) => <tab.icon color={color} /> }} />
			))}
		</Tabs>
	);
}
