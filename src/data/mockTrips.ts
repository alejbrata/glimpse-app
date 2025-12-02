import { TravelCard } from '../types';

export const mockTrips: (TravelCard & { color: string })[] = [
    {
        id: '1',
        videoUrl: '',
        title: 'Santorini, Greece',
        tags: ['Island', 'Sunset', 'Romance'],
        color: '#FF6B6B',
    },
    {
        id: '2',
        videoUrl: '',
        title: 'Kyoto, Japan',
        tags: ['Culture', 'Temples', 'Food'],
        color: '#4ECDC4',
    },
    {
        id: '3',
        videoUrl: '',
        title: 'Machu Picchu, Peru',
        tags: ['Adventure', 'History', 'Hiking'],
        color: '#45B7D1',
    },
    {
        id: '4',
        videoUrl: '',
        title: 'Reykjavik, Iceland',
        tags: ['Nature', 'Aurora', 'Cold'],
        color: '#96CEB4',
    },
    {
        id: '5',
        videoUrl: '',
        title: 'Maui, Hawaii',
        tags: ['Beach', 'Surf', 'Relax'],
        color: '#FFEEAD',
    },
];
