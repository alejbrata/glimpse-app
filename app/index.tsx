import { useState } from 'react';
import { SafeAreaView, StyleSheet } from 'react-native';
import { SwipeDeck } from '../src/components/SwipeDeck';
import { mockGlimpses } from '../src/data/mockGlimpses';
import { TravelCard } from '../src/types';

export default function HomeScreen() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const onSwipeRight = (item: TravelCard) => {
        console.log('Liked:', item.title);
        setCurrentIndex(prev => prev + 1);
    };

    const onSwipeLeft = (item: TravelCard) => {
        console.log('Disliked:', item.title);
        setCurrentIndex(prev => prev + 1);
    };

    return (
        <SafeAreaView style={styles.container}>
            <SwipeDeck
                data={mockGlimpses}
                currentIndex={currentIndex}
                onSwipeRight={onSwipeRight}
                onSwipeLeft={onSwipeLeft}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
});
