import { Column } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import React from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView, View } from 'react-native';
import { ROW_HEIGHT, styles } from './lib';

interface Props {
	selectedIndex: number;
	onIndexChange: (index: number) => void;
	items: (string | number)[];
	flex: number;
}

export default function Wheel({ items, selectedIndex, onIndexChange, flex }: Props) {
	const scrollRef = React.useRef<ScrollView>(null);
	const isMomentumScroll = React.useRef(false);

	React.useEffect(() => {
		const offset = selectedIndex * ROW_HEIGHT;
		scrollRef.current?.scrollTo({ y: offset, animated: false });
	}, []);

	const handleMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
		isMomentumScroll.current = false;
		const y = e.nativeEvent.contentOffset.y;
		const index = Math.round(y / ROW_HEIGHT);
		const clamped = Math.max(0, Math.min(index, items.length - 1));
		onIndexChange(clamped);
	};

	const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
		if (isMomentumScroll.current) return;
		const y = e.nativeEvent.contentOffset.y;
		const index = Math.round(y / ROW_HEIGHT);
		const clamped = Math.max(0, Math.min(index, items.length - 1));
		onIndexChange(clamped);
	};

	return (
		<Column flex={flex} style={styles.wheelContainer}>
			<View style={styles.highlightBand} pointerEvents="none" />
			<ScrollView
				ref={scrollRef}
				showsVerticalScrollIndicator={false}
				snapToInterval={ROW_HEIGHT}
				decelerationRate="fast"
				onScrollBeginDrag={() => {
					isMomentumScroll.current = false;
				}}
				onMomentumScrollBegin={() => {
					isMomentumScroll.current = true;
				}}
				onMomentumScrollEnd={handleMomentumEnd}
				onScrollEndDrag={handleScrollEnd}
				contentContainerStyle={{ paddingVertical: ROW_HEIGHT * 2 }}
				scrollEventThrottle={16}
			>
				{items.map((item, i) => {
					const isSelected = i === selectedIndex;

					return (
						<Column key={String(item)} style={styles.row}>
							<Text
								variant={isSelected ? 'h3' : 'body'}
								weight={isSelected ? 'extrabold' : 'regular'}
								style={[styles.rowText, isSelected ? styles.rowTextSelected : styles.rowTextOther]}
							>
								{String(item)}
							</Text>
						</Column>
					);
				})}
			</ScrollView>
		</Column>
	);
}
