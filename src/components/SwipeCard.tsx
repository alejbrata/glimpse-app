import { ResizeMode, Video } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { TravelCard } from '../types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;

interface SwipeCardProps {
    item: TravelCard;
    isActive: boolean;
}

export const SwipeCard: React.FC<SwipeCardProps> = ({ item, isActive }) => {
    const video = useRef<Video>(null);

    useEffect(() => {
        if (video.current) {
            if (isActive) {
                video.current.playAsync();
            } else {
                video.current.pauseAsync();
                video.current.setPositionAsync(0); // Reset to start when not active? Or just pause? 
                // User asked to pause to save resources. Resetting might be better for "fresh" start.
                // Let's just pause for now to be snappy.
            }
        }
    }, [isActive]);

    return (
        <View style={styles.container}>
            <Video
                ref={video}
                style={StyleSheet.absoluteFill}
                source={{ uri: item.videoUrl }}
                useNativeControls={false}
                resizeMode={ResizeMode.COVER}
                isLooping
                shouldPlay={isActive}
                isMuted={false} // Or true if we want silent by default
            />

            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.gradient}
            >
                <Text style={styles.title}>{item.title}</Text>
                <View style={styles.tagsContainer}>
                    {item.tags.map(tag => (
                        <View key={tag} style={styles.tag}>
                            <Text style={styles.tagText}>{tag}</Text>
                        </View>
                    ))}
                </View>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: SCREEN_WIDTH * 0.9,
        height: SCREEN_WIDTH * 1.6, // Taller aspect ratio for video
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: 'black', // Fallback
        justifyContent: 'flex-end',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    gradient: {
        padding: 20,
        paddingBottom: 40,
        width: '100%',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 10,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 10,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    tag: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    tagText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
});
