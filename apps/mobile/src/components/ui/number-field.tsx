import { colors } from '@/lib/tokens';
import { LucideIcon, Minus, Plus } from 'lucide-react-native';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { TextField } from './text-field';

type FieldState = 'default' | 'success' | 'error' | 'warning' | 'info' | 'disabled';
type FieldVariant = 'filled' | 'outlined';

interface NumberFieldProps {
	state?: FieldState;
	variant?: FieldVariant;
	label?: string;
	topCaption?: string | React.ReactNode;
	bottomCaption?: string | React.ReactNode;
	errorMessage?: string | null;
	leading?: LucideIcon | React.ReactNode;
	min?: number;
	max?: number;
	step?: number;
	value?: number;
	onChange?: (value: number) => void;
}

export function NumberField({ state = 'default', variant = 'filled', label, topCaption, bottomCaption, errorMessage, leading, min, max, step = 1, value = 0, onChange }: NumberFieldProps) {
	const [text, setText] = useState(String(value));
	const isDisabled = state === 'disabled';
	const iconColor = isDisabled ? colors.grayMid : colors.text;

	const clamp = (n: number): number => {
		let v = n;
		if (min !== undefined) v = Math.max(min, v);
		if (max !== undefined) v = Math.min(max, v);
		return v;
	};

	const commit = (raw: string) => {
		const parsed = parseFloat(raw);
		const clamped = clamp(isNaN(parsed) ? (min ?? 0) : parsed);
		setText(String(clamped));
		onChange?.(clamped);
	};

	const adjust = (delta: number) => {
		const current = parseFloat(text) || 0;
		const next = clamp(current + delta);
		setText(String(next));
		onChange?.(next);
	};

	const Trailing = (
		<View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
			<TouchableOpacity onPress={() => adjust(-step)} disabled={isDisabled} hitSlop={8}>
				<Minus size={20} color={iconColor} />
			</TouchableOpacity>
			<TouchableOpacity onPress={() => adjust(step)} disabled={isDisabled} hitSlop={8}>
				<Plus size={20} color={iconColor} />
			</TouchableOpacity>
		</View>
	);

	return (
		<TextField
			state={state}
			variant={variant}
			label={label}
			topCaption={topCaption}
			bottomCaption={bottomCaption}
			errorMessage={errorMessage}
			leading={leading}
			trailing={Trailing}
			keyboardType="numeric"
			value={text}
			onChangeText={setText}
			onBlur={() => commit(text)}
		/>
	);
}
