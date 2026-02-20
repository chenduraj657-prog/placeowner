import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const SkeletonItem = ({ style }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();

    return () => animation.stop();
  }, []);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <Animated.View style={[style, { opacity, backgroundColor: '#E1E9EE' }]} />
  );
};

export const HomeSkeleton = () => {
  return (
    <View style={styles.container}>
      {/* Header Skeleton */}
      <View style={styles.headerContainer}>
        <SkeletonItem style={styles.greetingSkeleton} />
        <SkeletonItem style={styles.titleSkeleton} />
      </View>

      {/* Search Bar Skeleton */}
      <SkeletonItem style={styles.searchSkeleton} />

      {/* Stats Skeleton */}
      <View style={styles.statsContainer}>
        {[1, 2, 3].map(item => (
          <View key={item} style={styles.statBox}>
            <SkeletonItem style={styles.statIconSkeleton} />
            <SkeletonItem style={styles.statNumberSkeleton} />
            <SkeletonItem style={styles.statLabelSkeleton} />
          </View>
        ))}
      </View>

      {/* Categories Skeleton */}
      <View style={styles.categoriesHeader}>
        <SkeletonItem style={styles.sectionTitleSkeleton} />
        <SkeletonItem style={styles.seeAllSkeleton} />
      </View>

      <View style={styles.flatsHeader}>
        <SkeletonItem style={styles.sectionTitleSkeleton} />
        <SkeletonItem style={styles.seeAllSkeleton} />
      </View>

      <View style={styles.categoriesContainer}>
        {[1, 2, 3, 4].map(item => (
          <View key={item} style={styles.categoryItem}>
            <SkeletonItem style={styles.categoryIconSkeleton} />
            <SkeletonItem style={styles.categoryLabelSkeleton} />
          </View>
        ))}
      </View>

      {/* Featured Properties Header */}
      <View style={styles.featuredHeader}>
        <SkeletonItem style={styles.sectionTitleSkeleton} />
        <SkeletonItem style={styles.seeAllSkeleton} />
      </View>

      {/* Property Cards Skeleton */}
      {[1, 2, 3].map(item => (
        <View key={item} style={styles.propertyCard}>
          <SkeletonItem style={styles.propertyImageSkeleton} />
          <View style={styles.propertyContent}>
            <SkeletonItem style={styles.propertyTitleSkeleton} />
            <SkeletonItem style={styles.propertyPriceSkeleton} />
            <SkeletonItem style={styles.propertyLocationSkeleton} />
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  headerContainer: {
    marginBottom: 20,
  },
  greetingSkeleton: {
    width: 120,
    height: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  titleSkeleton: {
    width: 200,
    height: 28,
    borderRadius: 8,
  },
  searchSkeleton: {
    width: '100%',
    height: 48,
    borderRadius: 12,
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statIconSkeleton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginBottom: 8,
  },
  statNumberSkeleton: {
    width: 60,
    height: 20,
    borderRadius: 6,
    marginBottom: 4,
  },
  statLabelSkeleton: {
    width: 80,
    height: 14,
    borderRadius: 4,
  },
  categoriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitleSkeleton: {
    width: 150,
    height: 20,
    borderRadius: 6,
  },
  seeAllSkeleton: {
    width: 60,
    height: 16,
    borderRadius: 4,
  },
  categoriesContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  categoryItem: {
    alignItems: 'center',
    marginRight: 20,
  },
  categoryIconSkeleton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginBottom: 8,
  },
  categoryLabelSkeleton: {
    width: 70,
    height: 14,
    borderRadius: 4,
  },
  featuredHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  propertyCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  propertyImageSkeleton: {
    width: '100%',
    height: 180,
  },
  propertyContent: {
    padding: 16,
  },
  propertyTitleSkeleton: {
    width: '80%',
    height: 20,
    borderRadius: 6,
    marginBottom: 8,
  },
  propertyPriceSkeleton: {
    width: '40%',
    height: 24,
    borderRadius: 6,
    marginBottom: 4,
  },
  propertyLocationSkeleton: {
    width: '60%',
    height: 16,
    borderRadius: 4,
  },
  flatCard: {
    width: 280,
    marginRight: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  flatImageSkeleton: {
    width: '100%',
    height: 160,
  },
  flatContent: {
    padding: 12,
  },
  flatTitleSkeleton: {
    width: '80%',
    height: 18,
    borderRadius: 6,
    marginBottom: 8,
  },
  flatPriceSkeleton: {
    width: '60%',
    height: 20,
    borderRadius: 6,
    marginBottom: 4,
  },
  flatLocationSkeleton: {
    width: '70%',
    height: 14,
    borderRadius: 4,
  },
  flatsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  flatsList: {
    paddingLeft: 20,
    paddingRight: 4,
  },
});
