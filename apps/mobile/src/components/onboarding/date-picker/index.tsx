import { Row } from '@/components/ui/layout';
import React from 'react';
import { MONTHS, styles } from './lib';
import { buildYears, daysInMonth } from './utils';
import Wheel from './wheel';

interface Props {
	value: Date | string | null | undefined;
	onChange: (date: Date) => void;
}

export default function DatePicker({ value, onChange }: Props) {
	const [date, setDate] = React.useState<Date>(() => (typeof value === 'string' ? new Date(value) : value || new Date()));

	const days = React.useMemo(() => Array.from({ length: daysInMonth(date.getMonth(), date.getFullYear()) }, (_, i) => i + 1), [date]);
	const years = React.useMemo(() => buildYears(), []);
	const dayIndex = Math.min(date.getDate() - 1, days.length - 1);
	const monthIndex = date.getMonth();
	const yearIndex = years.indexOf(date.getFullYear());

	const handleDayChange = (index: number) => {
		const newDay = index + 1;
		setDate(new Date(date.getFullYear(), date.getMonth(), newDay));
	};

	const handleMonthChange = (index: number) => {
		const newMonth = index;
		setDate(new Date(date.getFullYear(), newMonth, date.getDate()));
	};

	const handleYearChange = (index: number) => {
		const newYear = years[index];
		setDate(new Date(newYear, date.getMonth(), date.getDate()));
	};

	React.useEffect(() => {
		onChange(date);
	}, [date]);

	return (
		<Row gap={16} style={styles.wheelsWrapper}>
			<Wheel selectedIndex={monthIndex} onIndexChange={handleMonthChange} items={MONTHS} flex={4} />
			<Wheel selectedIndex={dayIndex} onIndexChange={handleDayChange} items={days} flex={3} />
			<Wheel selectedIndex={yearIndex >= 0 ? yearIndex : 0} onIndexChange={handleYearChange} items={years} flex={3} />
		</Row>
	);
}
