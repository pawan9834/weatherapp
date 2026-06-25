import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, Animated, Easing } from 'react-native';

interface Props {
  condition: string;
}

const { width, height } = Dimensions.get('window');

const WeatherBackground = ({ condition }: Props) => {
  const normalizedCondition = condition.toLowerCase();

  const cloudAnim = useRef(new Animated.Value(0)).current;
  const rainAnim = useRef(new Animated.Value(0)).current;
  const lightningAnim = useRef(new Animated.Value(0)).current;
  const sunAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Cloud drift
    Animated.loop(
      Animated.sequence([
        Animated.timing(cloudAnim, { toValue: 1, duration: 15000, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(cloudAnim, { toValue: 0, duration: 15000, easing: Easing.inOut(Easing.sin), useNativeDriver: true })
      ])
    ).start();

    // Rain fall
    Animated.loop(
      Animated.timing(rainAnim, { toValue: 1, duration: 800, easing: Easing.linear, useNativeDriver: true })
    ).start();

    // Lightning flash
    Animated.loop(
      Animated.sequence([
        Animated.timing(lightningAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
        Animated.timing(lightningAnim, { toValue: 0, duration: 100, useNativeDriver: true }),
        Animated.timing(lightningAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
        Animated.timing(lightningAnim, { toValue: 0, duration: 1000, useNativeDriver: true }),
        Animated.delay(3000)
      ])
    ).start();

    // Sun & Star pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(sunAnim, { toValue: 1.1, duration: 3000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(sunAnim, { toValue: 1, duration: 3000, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
      ])
    ).start();
  }, []);

  const cloudTranslateX = cloudAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 20]
  });

  const rainTranslateY = rainAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 150]
  });

  const renderClouds = (isDark = false) => (
    <>
      <Animated.View style={[styles.cloud, isDark ? styles.cloudDark1 : styles.cloud1, { transform: [{ translateX: cloudTranslateX }] }]} />
      <Animated.View style={[styles.cloud, isDark ? styles.cloudDark2 : styles.cloud2, { transform: [{ translateX: cloudTranslateX }] }]} />
      <Animated.View style={[styles.cloud, isDark ? styles.cloudDark3 : styles.cloud3, { transform: [{ translateX: cloudTranslateX }] }]} />
    </>
  );

  const renderRain = () => (
    <>
      {renderClouds(true)}
      <View style={styles.rainContainer}>
        {[...Array(10)].map((_, i) => (
          <Animated.View
            key={i}
            style={[
              styles.raindrop,
              {
                left: 20 + i * 35,
                top: (i % 3) * -40, // Start slightly higher
                transform: [{ translateY: rainTranslateY }, { rotate: '15deg' }]
              }
            ]}
          />
        ))}
      </View>
    </>
  );

  const renderSunny = () => (
    <Animated.View style={[styles.sun, { transform: [{ scale: sunAnim }] }]} />
  );

  const renderThunderstorm = () => (
    <>
      {renderClouds(true)}
      <Animated.View style={[styles.lightning1, { opacity: lightningAnim }]} />
      <Animated.View style={[styles.lightning2, { opacity: lightningAnim }]} />
    </>
  );

  const renderDust = () => (
    <View style={styles.dustOverlay} />
  );

  const renderMoonlight = () => (
    <>
      <View style={styles.moon} />
      <Animated.View style={[styles.star, { top: 50, left: 100, transform: [{ scale: sunAnim }] }]} />
      <Animated.View style={[styles.star, { top: 120, left: 50, transform: [{ scale: sunAnim }] }]} />
      <Animated.View style={[styles.star, { top: 80, left: 250, transform: [{ scale: sunAnim }] }]} />
      <Animated.View style={[styles.star, { top: 150, left: 300, transform: [{ scale: sunAnim }] }]} />
    </>
  );

  // Mapping conditions
  if (normalizedCondition.includes('rain') || normalizedCondition.includes('drizzle')) {
    return <View style={styles.bgContainer}>{renderRain()}</View>;
  } else if (normalizedCondition.includes('thunder') || normalizedCondition.includes('storm')) {
    return <View style={styles.bgContainer}>{renderThunderstorm()}</View>;
  } else if (normalizedCondition.includes('sunny') || normalizedCondition.includes('hot')) {
    return <View style={styles.bgContainer}>{renderSunny()}</View>;
  } else if (normalizedCondition.includes('clear')) {
    return <View style={styles.bgContainer}>{renderSunny()}</View>;
  } else if (normalizedCondition.includes('dust') || normalizedCondition.includes('haze')) {
    return <View style={styles.bgContainer}>{renderDust()}</View>;
  } else {
    // Default to cloudy/overcast/breezy
    return (
      <View style={styles.bgContainer}>
        <View style={styles.bgCircleLarge} />
        {renderClouds(false)}
      </View>
    );
  }
};

const styles = StyleSheet.create({
  bgContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: -1,
  },
  // Default Cloudy/Overcast base
  bgCircleLarge: {
    position: 'absolute',
    top: -80,
    left: -120,
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: '#212D38', // Dark muted blue
    opacity: 0.8,
  },
  cloud: {
    position: 'absolute',
    backgroundColor: '#212D38',
  },
  cloud1: {
    top: 90,
    right: 20,
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  cloud2: {
    top: 110,
    right: 80,
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  cloud3: {
    top: 140,
    right: -10,
    width: 170,
    height: 40,
    borderRadius: 20,
  },
  // Sun
  sun: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#FDB813',
    opacity: 0.3,
  },
  // Rain
  rainContainer: {
    position: 'absolute',
    top: 180,
    right: 0,
    width: 200,
    height: 150,
    flexDirection: 'row',
  },
  raindrop: {
    position: 'absolute',
    width: 2,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderRadius: 2,
    transform: [{ rotate: '15deg' }],
  },
  // Thunderstorm
  cloudDark1: {
    top: 80,
    right: 10,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#121921',
  },
  cloudDark2: {
    top: 100,
    right: 70,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#121921',
  },
  cloudDark3: {
    top: 130,
    right: -20,
    width: 180,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#121921',
  },
  lightning1: {
    position: 'absolute',
    top: 180,
    right: 100,
    width: 4,
    height: 40,
    backgroundColor: '#FDE047',
    transform: [{ skewX: '-20deg' }],
  },
  lightning2: {
    position: 'absolute',
    top: 215,
    right: 105,
    width: 4,
    height: 30,
    backgroundColor: '#FDE047',
    transform: [{ skewX: '-20deg' }],
  },
  // Dust / Haze
  dustOverlay: {
    position: 'absolute',
    top: -100,
    left: -100,
    width: width + 200,
    height: 500,
    backgroundColor: '#D97706',
    opacity: 0.15,
    borderRadius: width,
  },
  // Moonlight
  moon: {
    position: 'absolute',
    top: 60,
    right: 60,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E2E8F0',
    opacity: 0.8,
    shadowColor: '#FFF',
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  star: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
    opacity: 0.6,
  },
});

export default WeatherBackground;
