import { View, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface MeiaLuaProps {
  value: number;
  max: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
}

export default function MeiaLua({
  value,
  max,
  size = 180,
  strokeWidth = 10,
  color = '#52b788',
  trackColor = '#E0F5E3',
}: MeiaLuaProps) {
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;

  const arc = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;

  const length = Math.PI * radius;              
  const progress = Math.min(value / max, 1);    
  const offset = length * (1 - progress);

  return (
    <View style={{ alignItems: 'center' }}>
      <Svg width={size} height={size / 2 + strokeWidth / 2}>
        <Path d={arc} stroke={trackColor} strokeWidth={strokeWidth} fill="none" strokeLinecap="round" />
        <Path
          d={arc}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={length}
          strokeDashoffset={offset}
        />
      </Svg>

      <View style={{ position: 'absolute', bottom: 0, alignItems: 'center' }}>
        <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#1b4332' }}>{Math.round(value)}</Text>
        <Text style={{ color: 'gray' }}>de {max} kcal</Text>
      </View>
    </View>
  );
}