import React, { useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import InputField from '../components/InputField';
import PredictButton from '../components/PredictButton';

const colorOptions = ['Clear', 'Slightly tinted', 'Yellow-brown', 'Greenish'];
const sourceOptions = ['Surface water', 'Groundwater', 'Treated supply', 'Industrial effluent', 'Agricultural runoff'];

const DataInputScreen = ({ onNavigate }) => {
  const [form, setForm] = useState({
    pH: '',
    turbidity: '',
    temperature: '',
    conductivity: '',
    dissolvedOxygen: '',
    tds: '',
    nitrate: '',
    phosphate: '',
    chlorine: '',
    hardness: '',
    color: 'Clear',
    source: 'Surface water',
  });

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    // For now, just a placeholder – hook to backend or prediction later
    console.log('Sample payload', form);
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-aquadark"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View className="px-5 pt-10 pb-3">
        <View className="mb-2 flex-row items-center justify-between">
          <TouchableOpacity
            activeOpacity={0.8}
            className="rounded-full border border-sky-900/70 bg-aquadark/80 px-3 py-1.5"
            onPress={() => onNavigate && onNavigate('home')}
          >
            <Text className="text-[12px] font-medium text-sky-100">⟵ Dashboard</Text>
          </TouchableOpacity>
          <View className="h-9 w-9 items-center justify-center rounded-full border border-sky-800 bg-aquadark/80">
            <View className="h-[1.5px] w-4 rounded-full bg-sky-200" />
            <View className="mt-[3px] h-[1.5px] w-4 rounded-full bg-sky-300" />
            <View className="mt-[3px] h-[1.5px] w-4 rounded-full bg-sky-400" />
          </View>
        </View>
        <Text className="text-[22px] font-bold text-sky-100">New water sample</Text>
        <Text className="mt-1 text-[13px] text-slate-400">
          Capture physicochemical parameters for downstream analysis and risk scoring.
        </Text>
      </View>

      <ScrollView
        className="px-5"
        contentContainerClassName="pb-10 gap-4"
        showsVerticalScrollIndicator={false}
      >
        <View className="mt-1 rounded-2xl border border-sky-900/70 bg-sky-950/40 p-4">
          <Text className="text-[11px] font-medium uppercase tracking-wide text-sky-300">
            Core parameters
          </Text>
          <View className="mt-3 flex-row gap-3">
            <View className="flex-1">
              <InputField
                label="pH"
                placeholder="e.g. 7.2"
                keyboardType="numeric"
                value={form.pH}
                onChangeText={(v) => updateField('pH', v)}
              />
            </View>
            <View className="flex-1">
              <InputField
                label="Turbidity (NTU)"
                placeholder="e.g. 1.4"
                keyboardType="numeric"
                value={form.turbidity}
                onChangeText={(v) => updateField('turbidity', v)}
              />
            </View>
          </View>
          <View className="mt-3 flex-row gap-3">
            <View className="flex-1">
              <InputField
                label="Temperature (°C)"
                placeholder="e.g. 18.4"
                keyboardType="numeric"
                value={form.temperature}
                onChangeText={(v) => updateField('temperature', v)}
              />
            </View>
            <View className="flex-1">
              <InputField
                label="Conductivity (µS/cm)"
                placeholder="e.g. 410"
                keyboardType="numeric"
                value={form.conductivity}
                onChangeText={(v) => updateField('conductivity', v)}
              />
            </View>
          </View>
        </View>

        <View className="rounded-2xl border border-sky-900/70 bg-aquadark/80 p-4">
          <Text className="text-[11px] font-medium uppercase tracking-wide text-sky-300">
            Dissolved & solids
          </Text>
          <View className="mt-3 flex-row gap-3">
            <View className="flex-1">
              <InputField
                label="Dissolved Oxygen (mg/L)"
                placeholder="e.g. 7.8"
                keyboardType="numeric"
                value={form.dissolvedOxygen}
                onChangeText={(v) => updateField('dissolvedOxygen', v)}
              />
            </View>
            <View className="flex-1">
              <InputField
                label="Total Dissolved Solids (mg/L)"
                placeholder="e.g. 220"
                keyboardType="numeric"
                value={form.tds}
                onChangeText={(v) => updateField('tds', v)}
              />
            </View>
          </View>
          <View className="mt-3 flex-row gap-3">
            <View className="flex-1">
              <InputField
                label="Hardness (mg/L as CaCO₃)"
                placeholder="e.g. 160"
                keyboardType="numeric"
                value={form.hardness}
                onChangeText={(v) => updateField('hardness', v)}
              />
            </View>
          </View>
        </View>

        <View className="rounded-2xl border border-sky-900/70 bg-aquadark/80 p-4">
          <Text className="text-[11px] font-medium uppercase tracking-wide text-sky-300">
            Nutrients & disinfectant
          </Text>
          <View className="mt-3 flex-row gap-3">
            <View className="flex-1">
              <InputField
                label="Nitrate / Nitrogen (mg/L)"
                placeholder="e.g. 3.2"
                keyboardType="numeric"
                value={form.nitrate}
                onChangeText={(v) => updateField('nitrate', v)}
              />
            </View>
            <View className="flex-1">
              <InputField
                label="Phosphate / Phosphorus (mg/L)"
                placeholder="e.g. 0.12"
                keyboardType="numeric"
                value={form.phosphate}
                onChangeText={(v) => updateField('phosphate', v)}
              />
            </View>
          </View>
          <View className="mt-3 flex-row gap-3">
            <View className="flex-1">
              <InputField
                label="Chlorine / Disinfectant (mg/L)"
                placeholder="e.g. 0.6"
                keyboardType="numeric"
                value={form.chlorine}
                onChangeText={(v) => updateField('chlorine', v)}
              />
            </View>
          </View>
        </View>

        <View className="rounded-2xl border border-sky-900/80 bg-sky-950/40 p-4">
          <Text className="text-[11px] font-medium uppercase tracking-wide text-sky-300">
            Visual & context
          </Text>

          <View className="mt-3">
            <Text className="mb-1.5 text-[13px] font-medium text-sky-100">Color</Text>
            <View className="flex-row flex-wrap gap-2">
              {colorOptions.map((option) => {
                const selected = form.color === option;
                return (
                  <TouchableOpacity
                    key={option}
                    activeOpacity={0.85}
                    className={`rounded-full border px-3 py-1.5 ${
                      selected
                        ? 'border-aquaprimary bg-aquaprimary/20'
                        : 'border-sky-900 bg-aquadark'
                    }`}
                    onPress={() => updateField('color', option)}
                  >
                    <Text
                      className={`text-[12px] ${
                        selected ? 'text-sky-50' : 'text-slate-300'
                      }`}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View className="mt-4">
            <Text className="mb-1.5 text-[13px] font-medium text-sky-100">
              Source (sampling context)
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {sourceOptions.map((option) => {
                const selected = form.source === option;
                return (
                  <TouchableOpacity
                    key={option}
                    activeOpacity={0.85}
                    className={`rounded-full border px-3 py-1.5 ${
                      selected
                        ? 'border-emerald-400 bg-emerald-500/20'
                        : 'border-sky-900 bg-aquadark'
                    }`}
                    onPress={() => updateField('source', option)}
                  >
                    <Text
                      className={`text-[12px] ${
                        selected ? 'text-emerald-50' : 'text-slate-300'
                      }`}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        <View className="mt-2">
          <PredictButton
            title="Save sample & run checks"
            onPress={handleSubmit}
            className="mt-1"
          />
          <Text className="mt-2 text-center text-[11px] text-slate-500">
            Values will feed into image-assisted models for early disease detection.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default DataInputScreen;
