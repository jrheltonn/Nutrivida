import { useState } from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { RegistroPeso } from '@/telas/paciente/Home/home';

interface Props {
  logs: RegistroPeso[];
}

export default function GraficoLinhaProntuario({ logs }: Props) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  if (logs.length === 0) return null;

  const sorted = [...logs].sort((a, b) => a.data.localeCompare(b.data));

  const data = sorted.map((log, index) => {
    const [, month, day] = log.data.split('-');
    return {
      value: log.peso,
      label: index % 5 === 0 ? `${day}/${month}` : '',
    };
  });

  const minWeight = Math.min(...sorted.map((l) => l.peso));

  return (
    <View
      style={{ flex: 1 }}
      onLayout={(e) => {
        const { width, height } = e.nativeEvent.layout;
        setSize({ width, height });
      }}
    >
      {size.width > 0 && (
        <LineChart
          data={data}
          width={size.width}
          height={size.height - 25}   
          adjustToWidth
          initialSpacing={5}
          endSpacing={5}
          yAxisLabelWidth={20}
          yAxisThickness={1}
          xAxisThickness={1}
          hideRules
          yAxisOffset={Math.floor(minWeight) - 2}
          color="#059669"
          thickness={4}
          dataPointsColor="#015a3eff"
          dataPointsRadius={3}
          areaChart
          startOpacity={1}
          endOpacity={1}
          xAxisLabelTextStyle={{ fontSize: 8, color: '#817d7d' }}
          yAxisTextStyle={{ fontSize: 8, color: '#817d7d' }}
          yAxisColor={'#817d7d'}
          xAxisColor={'#817d7d'}
          xAxisIndicesWidth={20}
          startFillColor="#f8f9fa"
          endFillColor="#f8f9fa"
          
        />
      )}
    </View>
  );
}