import { useLocalStorage } from './localStorage';

export const isSidebarOpen = useLocalStorage('isSidebarOpen', true);

export const handleToggleSidebar = () => {
	let currentValue = false;
	isSidebarOpen.subscribe((value) => (currentValue = value));

	isSidebarOpen.set(!currentValue);
};
