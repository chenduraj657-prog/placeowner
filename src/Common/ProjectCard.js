// src/components/ProjectCard.js
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ProjectCard = ({
  title,
  priceLabel,
  priceSuffix = 'onwards',
  propertyType,
  location,
  imageUrl,
  States,
}) => {
  return (
    <View style={styles.card}>
      {/* IMAGE AREA */}
      <View style={styles.imageArea}>
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.noImageInner}>
            <Ionicons name="home-outline" size={40} color="#B0B0B0" />
            <Text style={styles.noImageText}>No Image Available</Text>
          </View>
        )}
      </View>

      {/* TEXT AREA */}
      <View style={styles.infoArea}>
        <View style={styles.titleRow}>
          <Text numberOfLines={1} style={styles.title}>
            {title}
          </Text>
          <View style={styles.priceCol}>
            <Text style={styles.price}>{priceLabel}</Text>
            <Text style={styles.priceSuffix}>{priceSuffix}</Text>
          </View>
        </View>

        <Text style={styles.subText}>{propertyType}</Text>
        <Text style={styles.locationText}>City: {location}</Text>
        <Text style={styles.locationText}>State: {States}</Text>
      </View>
    </View>
  );
};

export default ProjectCard;

const styles = StyleSheet.create({
  card: {
    width: 260,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginRight: 16,
  },
  imageArea: {
    height: 140,
    backgroundColor: '#FFF4F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    height: '100%',
    width: '100%',
  },
  noImageInner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  noImageText: {
    marginTop: 6,
    fontSize: 12,
    color: '#B0B0B0',
  },
  infoArea: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  title: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#333333',
    marginRight: 6,
  },
  priceCol: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000000',
  },
  priceSuffix: {
    fontSize: 11,
    color: '#777777',
  },
  subText: {
    marginTop: 6,
    fontSize: 13,
    color: '#777777',
  },
  locationText: {
    marginTop: 2,
    fontSize: 13,
    color: '#777777',
  },
});
