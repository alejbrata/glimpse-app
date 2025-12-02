import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    Extrapolation,
    interpolate,
    runOnJS,
    SharedValue,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from 'react-native-reanimated';
import { TravelCard } from '../types';
import { SwipeCard } from './SwipeCard';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;

interface SwipeDeckProps {
    data: TravelCard[];
    currentIndex: number;
    onSwipeRight?: (item: TravelCard) => void;
    onSwipeLeft?: (item: TravelCard) => void;
}

const CardContainer = ({ item, index, translationX, isActive }: { item: TravelCard, index: number, translationX: SharedValue<number>, isActive: boolean }) => {
    const animatedStyle = useAnimatedStyle(() => {
        // Only animate the top card (index 0 relative to current view)
        if (index !== 0) return {};

        const rotate = withSpring(translationX.value / SCREEN_WIDTH * 20 + 'deg');

        return {
            transform: [
                { translateX: translationX.value },
                { rotate: rotate },
            ],
        };
    });

    const likeOpacity = useAnimatedStyle(() => {
        if (index !== 0) return { opacity: 0 };
        return {
            opacity: interpolate(
                translationX.value,
                [0, SCREEN_WIDTH / 4],
                [0, 1],
                Extrapolation.CLAMP
            ),
        };
    });

    const nopeOpacity = useAnimatedStyle(() => {
        if (index !== 0) return { opacity: 0 };
        return {
            opacity: interpolate(
                translationX.value,
                [0, -SCREEN_WIDTH / 4],
                [0, 1],
                Extrapolation.CLAMP
            ),
        };
    });

    return (
        <Animated.View style={[styles.cardWrapper, { zIndex: -index }, animatedStyle]}>
            {index === 0 && (
                <>
                    <Animated.View style={[styles.likeLabel, likeOpacity, { zIndex: 10 }]}>
                        <Text style={styles.likeText}>LIKE</Text>
                    </Animated.View>
                    <Animated.View style={[styles.nopeLabel, nopeOpacity, { zIndex: 10 }]}>
                        <Text style={styles.nopeText}>NOPE</Text>
                    </Animated.View>
                </>
            )}
            <SwipeCard item={item} isActive={isActive} />
        </Animated.View>
    );
};

export const SwipeDeck: React.FC<SwipeDeckProps> = ({ data, currentIndex, onSwipeRight, onSwipeLeft }) => {
    const translationX = useSharedValue(0);

    const onSwipeComplete = (direction: 'left' | 'right') => {
        const item = data[currentIndex];
        if (direction === 'right' && onSwipeRight) {
            onSwipeRight(item);
        } else if (direction === 'left' && onSwipeLeft) {
            onSwipeLeft(item);
        }
        // Reset position immediately for the next card (which will become index 0)
        translationX.value = 0;
    };

    const pan = Gesture.Pan()
        .onUpdate((event) => {
            translationX.value = event.translationX;
        })
        .onEnd((event) => {
            if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
                const direction = event.translationX > 0 ? 'right' : 'left';
                translationX.value = withSpring(Math.sign(event.translationX) * SCREEN_WIDTH * 1.5, {}, () => {
                    runOnJS(onSwipeComplete)(direction);
                });
            } else {
                translationX.value = withSpring(0);
            }
        });

    // Render current card and next 2 cards
    // We slice from currentIndex
    const visibleCards = data.slice(currentIndex, currentIndex + 3).map((item, index) => {
        // index here is 0, 1, 2 relative to the slice
        const isTopCard = index === 0;
        return (
            <View key={item.id} style={[StyleSheet.absoluteFillObject, styles.cardContainer]} pointerEvents={isTopCard ? 'auto' : 'none'}>
                {isTopCard ? (
                    <GestureDetector gesture={pan}>
                        <Animated.View style={StyleSheet.absoluteFill}>
                            <CardContainer item={item} index={index} translationX={translationX} isActive={true} />
                        </Animated.View>
                    </GestureDetector>
                ) : (
                    <CardContainer item={item} index={index} translationX={translationX} isActive={false} />
                )}
            </View>
        );
    }).reverse();

    if (currentIndex >= data.length) {
        return (
            <View style={styles.container}>
                <Text style={styles.noMoreCards}>No more destinations!</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {visibleCards}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardWrapper: {
        // Wrapper for animation
    },
    noMoreCards: {
        fontSize: 20,
        color: '#666',
    },
    likeLabel: {
        position: 'absolute',
        top: 40,
        left: 40,
        borderWidth: 4,
        borderColor: '#4ECDC4',
        padding: 10,
        borderRadius: 10,
        transform: [{ rotate: '-30deg' }],
    },
    likeText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#4ECDC4',
    },
    nopeLabel: {
        position: 'absolute',
        top: 40,
        right: 40,
        borderWidth: 4,
        borderColor: '#FF6B6B',
        padding: 10,
        borderRadius: 10,
        transform: [{ rotate: '30deg' }],
    },
    nopeText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FF6B6B',
    },
});
