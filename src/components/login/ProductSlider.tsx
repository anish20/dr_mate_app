import { Image, StyleSheet, View } from 'react-native';
import React, { FC, memo, useMemo } from 'react';
import { imageData } from '@utils/dummyData';
import AutoScroll from '@homielab/react-native-auto-scroll';
import { screenHeight, screenWidth } from '@utils/Scaling';

const ProductSlider: FC = () => {
  const rows = useMemo(() => {
    let result = [];
    for (let i = 0; i < imageData.length; i += 4) {
      result.push(imageData.slice(i, i + 4));
    }
    return result;
  }, []);

  return (
    <View pointerEvents="none">
      <AutoScroll duration={10000} endPaddingWidth={0} style={styles.autoScroll}>
        <View style={styles.gridContainer}>
         {rows?.map((row: any, rowIndex: number) => (
            <MemoizedRow key={rowIndex} row={row} rowIndex={rowIndex} />
            ))}
        </View>
      </AutoScroll>
    </View>
  );
};

const Row: FC<{ row: typeof imageData; rowIndex: number }> = ({ row, rowIndex }) => {
  return (
    <View style={styles.row}>
      {row?.map((image, imageIndex) => {
        const horizontalShift = rowIndex % 2 === 0 ? -18 : 18;
        return (
          <View
            key={`${rowIndex}-${imageIndex}`}
            style={[
              styles.itemContainer,
              { transform: [{ translateX: horizontalShift }] },
            ]}
          >
            <Image source={image} style={styles.image} />
          </View>
        );
      })}
    </View>
  );
};

// Memoize to avoid re-rendering unless props change
const MemoizedRow = memo(Row);

const styles = StyleSheet.create({
  autoScroll: {
    position: 'absolute',
    zIndex: -2,
  },
  gridContainer: {
    justifyContent: 'center',
    overflow: 'visible',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  itemContainer: {
    marginBottom: 12,
    marginHorizontal: 10,
    width: screenWidth * 0.25,
    height: screenHeight * 0.1,
    backgroundColor: '#f4f4f4',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  image: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
});

export default ProductSlider;
