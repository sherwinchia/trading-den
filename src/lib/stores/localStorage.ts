import { writable, type Writable } from 'svelte/store';

export function useLocalStorage<T>(key: string, initialValue: T): Writable<T> {
	if (typeof window === 'undefined') {
		return writable<T>(initialValue);
	}

	let storedValue: T;
	try {
		const item = localStorage.getItem(key);
		storedValue = item ? JSON.parse(item) : initialValue;
	} catch (error) {
		console.error(error);
		storedValue = initialValue;
	}

	const store = writable<T>(storedValue, (set) => {
		const handleStorageChange = (event: StorageEvent) => {
			if (event.key === key) {
				try {
					set(event.newValue ? JSON.parse(event.newValue) : initialValue);
				} catch (error) {
					console.error(error);
				}
			}
		};

		window.addEventListener('storage', handleStorageChange);

		return () => {
			window.removeEventListener('storage', handleStorageChange);
		};
	});

	// Wrap `set` to ensure store updates are propagated
	const { subscribe, set, update } = store;

	return {
		subscribe,
		set: (value: T) => {
			try {
				localStorage.setItem(key, JSON.stringify(value));
				set(value); // Ensure all subscribers get updated
			} catch (error) {
				console.error(error);
			}
		},
		update
	};
}
