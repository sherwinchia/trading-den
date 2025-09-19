<script lang="ts">
	interface Props {
		children?: any;
		type?: 'submit' | 'button' | 'reset';
		class?: string;
		isIcon?: boolean;
		iconSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
		onclick?: () => void;
		variant?: 'neutral' | 'ghost' | 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
	}

	let {
		children,
		type = 'button',
		class: className,
		isIcon,
		iconSize = 'md',
		onclick,
		variant = 'neutral'
	}: Props = $props();

	let variantClass = $state('');
	switch (variant) {
		case 'neutral':
			variantClass = 'bg-neutral-500 hover:bg-neutral-700 text-white';
			break;
		case 'ghost':
			variantClass = 'hover:text-white border-dark-border hover:bg-neutral-900/90 text-neutral-400';
			break;
		case 'primary':
			variantClass = 'bg-blue-500 hover:bg-blue-700 text-white';
			break;
		case 'secondary':
			variantClass = 'bg-gray-500 hover:bg-gray-700 text-white';
			break;
		case 'danger':
			variantClass = 'hover:text-red-500 border-red-500 hover:bg-neutral-900/90 text-neutral-400';
			break;
		case 'success':
			variantClass = 'bg-green-500 hover:bg-green-700 text-white';
			break;
		case 'warning':
			variantClass = 'bg-yellow-500 hover:bg-yellow-700 text-white';
			break;
		default:
			variantClass = 'bg-blue-500 hover:bg-blue-700 text-white';
			break;
	}

	const getIconSize = () => {
		switch (iconSize) {
			case 'xs':
				return 'text-xs min-h-7 min-w-7';
			case 'sm':
				return 'text-sm min-h-7 min-w-7';
			case 'md':
				return 'text-base min-h-8 min-w-8';
			case 'lg':
				return 'text-lg min-h-9 min-w-9';
			case 'xl':
				return 'text-xl min-h-10 min-w-10';
			default:
				return 'text-base min-h-9 min-w-9';
		}
	};
</script>

<button
	{type}
	class={`focus:ring-opacity-75 flex cursor-pointer  items-center justify-center rounded-md border transition-all duration-200 focus:outline-none ${isIcon ? getIconSize() : 'px-4 py-2 '} ${className} ${variantClass}`}
	{onclick}
>
	{@render children()}
</button>
