class UserSettings {
	screenertotalCharts = $state(4);
	screenerSector = $state<Sector>('all');
	isBrowser = typeof window !== 'undefined';

	constructor() {
		if (this.isBrowser) {
			const storedsSreenertotalCharts = localStorage.getItem('screenertotalCharts');
			this.screenertotalCharts = storedsSreenertotalCharts
				? JSON.parse(storedsSreenertotalCharts)
				: 1;

			const storedScreenerSector = localStorage.getItem('screenerSector');

			this.screenerSector = storedScreenerSector ? JSON.parse(storedScreenerSector) : 'all';
		}
	}

	setScreenerTotalCharts(screenertotalCharts: number) {
		this.screenertotalCharts = screenertotalCharts;
		localStorage.setItem('screenertotalCharts', JSON.stringify(this.screenertotalCharts));
	}

	setScreenerSector(sector: Sector) {
		this.screenerSector = sector;
		localStorage.setItem('screenerSector', JSON.stringify(sector));
	}
}

export const userSettings = new UserSettings();

// let userSettings: UserSettings | undefined;

// export const getUserSettings = (): UserSettings => {
// 	if (!userSettings) {
// 		userSettings = new UserSettings();
// 	}
// 	return userSettings;
// };
