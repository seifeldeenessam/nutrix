export function daysInMonth(month: number, year: number): number {
	return new Date(year, month, 0).getDate();
}

export function getDefaultDate() {
	const now = new Date();
	now.setFullYear(now.getFullYear() - 25);
	return { month: now.getMonth() + 1, day: now.getDate(), year: now.getFullYear() };
}

export function buildYears(): number[] {
	const now = new Date().getFullYear();
	const years: number[] = [];
	for (let y = now - 13; y >= now - 90; y--) {
		years.push(y);
	}
	return years;
}
