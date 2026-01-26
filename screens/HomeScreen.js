import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Animated } from 'react-native';

const MENU_ITEMS = [
	{ label: '📥 Data input', route: 'dataInput' },
	{ label: '🧪 Container Analysis', route: 'containerAnalysis' },
	{ label: '📊 Predictions History', route: 'predictionHistory' },
	{ label: '📈 Analytics', route: 'analysis' },
	{ label: '⚙️ Settings', route: null },
	{ label: '👤 Profile', route: 'profile' },
	{ label: '🚪 Logout', route: 'logout' },
];

const HomeScreen = ({ onNavigate, onLogout }) => {
	const [menuOpen, setMenuOpen] = useState(false);
	const anim = useRef(new Animated.Value(0)).current;

	useEffect(() => {
		Animated.timing(anim, {
			toValue: menuOpen ? 1 : 0,
			duration: 200,
			useNativeDriver: true,
		}).start();
	}, [menuOpen, anim]);

	return (
		<View className="flex-1 bg-aquadark">
			{/* Top bar with title + hamburger */}
			<View className="px-5 pt-10 pb-3 flex-row items-center justify-between">
				<View>
					<Text className="text-[22px] font-bold text-sky-100">
						Water Quality Dashboard
					</Text>
					<Text className="mt-1 text-[13px] text-slate-400">
						Physicochemical profile & image-assisted disease risk.
					</Text>
				</View>
				<TouchableOpacity
					className="h-9 w-9 items-center justify-center rounded-full border border-sky-800 bg-aquadark/80"
					activeOpacity={0.8}
					onPress={() => setMenuOpen((open) => !open)}
				>
					<Animated.View
						style={{
							transform: [
								{
									translateY: anim.interpolate({
										inputRange: [0, 1],
										outputRange: [-4, 0],
									}),
								},
								{
									rotate: anim.interpolate({
										inputRange: [0, 1],
										outputRange: ['0deg', '45deg'],
									}),
								},
							],
						}}
						className="h-[1.5px] w-4 rounded-full bg-sky-200"
					/>
					<Animated.View
						style={{
							opacity: anim.interpolate({
								inputRange: [0, 1],
								outputRange: [1, 0],
							}),
						}}
						className="mt-[3px] h-[1.5px] w-4 rounded-full bg-sky-300"
					/>
					<Animated.View
						style={{
							transform: [
								{
									translateY: anim.interpolate({
										inputRange: [0, 1],
										outputRange: [4, 0],
									}),
								},
								{
									rotate: anim.interpolate({
										inputRange: [0, 1],
										outputRange: ['0deg', '-45deg'],
									}),
								},
							],
						}}
						className="mt-[3px] h-[1.5px] w-4 rounded-full bg-sky-400"
					/>
				</TouchableOpacity>
			</View>

			<ScrollView
				className="px-5"
				contentContainerClassName="pb-10 gap-4"
				showsVerticalScrollIndicator={false}
			>
				{/* Sample snapshot */}
				<View className="mt-1 rounded-2xl border border-sky-900/70 bg-sky-950/40 p-4">
					<Text className="text-[11px] font-medium uppercase tracking-wide text-sky-300">
						Current sample
					</Text>
					<View className="mt-2 flex-row items-center justify-between">
						<View>
							<Text className="text-base font-semibold text-sky-50">
								Lake Biwa intake
							</Text>
							<Text className="mt-0.5 text-[11px] text-slate-400">
								ID #AQ-024 • 09:41 UTC
							</Text>
						</View>
						<View className="rounded-full bg-emerald-500/15 px-3 py-1">
							<Text className="text-[11px] font-medium text-emerald-400">
								Stable
							</Text>
						</View>
					</View>
				</View>

				{/* Core parameters */}
				<View className="mt-2 flex-row">
					<View className="mr-3 flex-1 rounded-2xl border border-blue-900/80 bg-aquadark/80 p-3.5">
						<Text className="mb-1 text-[12px] text-sky-200">pH</Text>
						<Text className="text-lg font-semibold text-sky-50">7.2</Text>
						<Text className="mt-1 text-[12px] text-slate-400">Neutral range</Text>
					</View>
					<View className="flex-1 rounded-2xl border border-blue-900/80 bg-aquadark/80 p-3.5">
						<Text className="mb-1 text-[12px] text-sky-200">Turbidity</Text>
						<Text className="text-lg font-semibold text-sky-50">1.4 NTU</Text>
						<Text className="mt-1 text-[12px] text-slate-400">Clear sample</Text>
					</View>
				</View>
				<View className="mt-3 flex-row">
					<View className="mr-3 flex-1 rounded-2xl border border-blue-900/80 bg-aquadark/80 p-3.5">
						<Text className="mb-1 text-[12px] text-sky-200">Temperature</Text>
						<Text className="text-lg font-semibold text-sky-50">18.4°C</Text>
						<Text className="mt-1 text-[12px] text-slate-400">Within target band</Text>
					</View>
					<View className="flex-1 rounded-2xl border border-blue-900/80 bg-aquadark/80 p-3.5">
						<Text className="mb-1 text-[12px] text-sky-200">Conductivity</Text>
						<Text className="text-lg font-semibold text-sky-50">410 µS/cm</Text>
						<Text className="mt-1 text-[12px] text-slate-400">Mineral load normal</Text>
					</View>
				</View>

				{/* Risk & image analysis */}
				<View className="mt-3 rounded-2xl border border-emerald-500/70 bg-emerald-900/10 p-4">
					<Text className="mb-1 text-[12px] text-emerald-300">
						Health risk index
					</Text>
					<Text className="text-[15px] font-semibold text-emerald-200">
						Low risk • 0.18
					</Text>
					<View className="mt-3 h-1.5 w-full rounded-full bg-emerald-900/40">
						<View className="h-full w-[30%] rounded-full bg-emerald-400" />
					</View>
					<Text className="mt-2 text-[11px] text-slate-400">
						Based on turbidity, pH, conductivity and last image batch.
					</Text>
				</View>

				<View className="mt-3 rounded-2xl border border-emerald-500/70 bg-aquadark/80 p-3.5">
					<Text className="mb-1 text-[12px] text-sky-200">Image analysis</Text>
					<Text className="text-[12px] text-slate-400">
						No anomalies detected in last microscopy run. Detected profiles
						match healthy baseline.
					</Text>
				</View>

				{/* Recent batches */}
				<View className="mt-3 rounded-2xl border border-sky-900/80 bg-aquadark/80 p-4">
					<Text className="mb-2 text-[12px] text-sky-200">Recent batches</Text>
					<View className="mb-1 flex-row items-center justify-between">
						<Text className="text-[13px] text-sky-50">Rural well cluster</Text>
						<Text className="text-[11px] text-emerald-300">Cleared</Text>
					</View>
					<Text className="text-[11px] text-slate-500">6 samples • last 3h</Text>
					<View className="mt-3 mb-1 flex-row items-center justify-between">
						<Text className="text-[13px] text-sky-50">Irrigation canal</Text>
						<Text className="text-[11px] text-amber-300">Review</Text>
					</View>
					<Text className="text-[11px] text-slate-500">3 samples • flagged turbidity</Text>
				</View>
			</ScrollView>

			{/* Dropdown menu rendered last so it sits on top */}
			{menuOpen && (
				<View className="absolute right-5 top-16 w-52 rounded-2xl border border-sky-900/80 bg-slate-950/95 p-2 shadow-xl shadow-sky-900/60 z-50">
					{MENU_ITEMS.map((item, index) => {
						return (
							<TouchableOpacity
									key={item.label}
									activeOpacity={0.9}
									className={`flex-row items-center rounded-xl px-3 py-2 ${
										index === 0 ? 'bg-sky-900/40' : 'bg-transparent'
									}`}
									onPress={() => {
										setMenuOpen(false);
										if (item.route === 'logout') {
											if (onLogout) {
												onLogout();
											}
										} else if (onNavigate && item.route) {
											onNavigate(item.route);
										}
									}}
								>
									<Text className="text-[13px] text-sky-100">{item.label}</Text>
								</TouchableOpacity>
						);
					})}
				</View>
			)}
		</View>
	);
};

export default HomeScreen;
