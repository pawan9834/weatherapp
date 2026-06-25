import React from 'react';
import { CloudRain, CloudLightning, Snowflake, Cloud, Sun, Haze, CloudSun } from 'lucide-react-native';

export const getWeatherIcon = (text: string, color: string = '#FFFFFF', size: number = 24) => {
  const t = text?.toLowerCase() || '';
  if (t.includes('rain') || t.includes('drizzle')) return <CloudRain color={color} size={size} />;
  if (t.includes('thunder') || t.includes('lightning')) return <CloudLightning color={color} size={size} />;
  if (t.includes('snow') || t.includes('ice') || t.includes('blizzard')) return <Snowflake color={color} size={size} />;
  if (t.includes('cloud') || t.includes('overcast')) return <Cloud color={color} size={size} />;
  if (t.includes('clear') || t.includes('sunny')) return <Sun color={color} size={size} />;
  if (t.includes('fog') || t.includes('mist')) return <Haze color={color} size={size} />;
  return <CloudSun color={color} size={size} />;
};
