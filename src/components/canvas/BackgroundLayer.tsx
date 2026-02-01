import { useEffect, useState } from 'react';
import { Rect, Group, Line, Text } from 'react-konva';
import { useUIStore } from '@/stores/uiStore';

interface BackgroundLayerProps {
    width: number;
    height: number;
}

// Facility marker definitions
const FACILITY_MARKERS = [
    { id: 'entry-main', type: 'entry', x: 550, y: 760, label: 'Main Entry', icon: '🚪' },
    { id: 'exit-emergency', type: 'exit', x: 1080, y: 20, label: 'Exit', icon: '🚨' },
    { id: 'ac-1', type: 'ac', x: 20, y: 20, label: 'AC', icon: '❄️' },
    { id: 'ac-2', type: 'ac', x: 1140, y: 450, label: 'AC', icon: '❄️' },
    { id: 'ac-3', type: 'ac', x: 470, y: 20, label: 'AC', icon: '❄️' },
];

// Box dimensions for markers
const MARKER_BOX = {
    width: 100,
    height: 32,
    cornerRadius: 6,
};

// Gap between zones
const ZONE_GAP = 20;

export function BackgroundLayer({ width, height }: BackgroundLayerProps) {
    const [, setLoaded] = useState(false);
    const theme = useUIStore((state) => state.theme);

    useEffect(() => {
        setLoaded(true);
    }, []);

    // Theme-aware colors
    const floorColor = theme === 'dark' ? '#15151e' : '#f0f4f8';
    const gridColor = theme === 'dark' ? '#1a1a24' : '#cbd5e1';
    const gridOpacity = theme === 'dark' ? 0.5 : 0.4;
    const zoneOpacity = theme === 'dark' ? 0.4 : 0.6;

    // Marker colors
    const markerBg = theme === 'dark' ? '#1e293b' : '#ffffff';
    const markerBorder = theme === 'dark' ? '#475569' : '#cbd5e1';
    const markerText = theme === 'dark' ? '#e2e8f0' : '#334155';

    // Grid settings
    const gridSize = 50;
    const gridLines: { points: number[]; key: string }[] = [];

    for (let x = 0; x <= width; x += gridSize) {
        gridLines.push({ key: `v-${x}`, points: [x, 0, x, height] });
    }
    for (let y = 0; y <= height; y += gridSize) {
        gridLines.push({ key: `h-${y}`, points: [0, y, width, y] });
    }

    // Zone definitions with proper gaps between them
    const zones = [
        {
            // Cardio Zone: Top-left
            name: 'Cardio',
            x: 60,
            y: 60,
            width: 340,
            height: 430,
            color: '#3b82f6',
        },
        {
            // Free Weights Zone: Top-right (with gap from Cardio)
            name: 'Free Weights',
            x: 60 + 340 + ZONE_GAP, // 420
            y: 60,
            width: 460,
            height: 250,
            color: '#a855f7',
        },
        {
            // Strength Zone: Bottom-right (with gap from Free Weights)
            name: 'Strength',
            x: 60 + 340 + ZONE_GAP, // 420
            y: 60 + 250 + ZONE_GAP, // 330
            width: 540,
            height: 420,
            color: '#f59e0b',
        },
        {
            // Leg Machines Zone: Bottom-left (with gap from Cardio)
            name: 'Legs',
            x: 60,
            y: 60 + 430 + ZONE_GAP, // 510
            width: 240,
            height: 240,
            color: '#22c55e',
        },
    ];

    return (
        <Group>
            {/* Floor background */}
            <Rect
                x={0}
                y={0}
                width={width}
                height={height}
                fill={floorColor}
                cornerRadius={8}
            />

            {/* Grid overlay */}
            {gridLines.map((line) => (
                <Line
                    key={line.key}
                    points={line.points}
                    stroke={gridColor}
                    strokeWidth={1}
                    opacity={gridOpacity}
                />
            ))}

            {/* Zone outlines */}
            {zones.map((zone) => (
                <Rect
                    key={zone.name}
                    x={zone.x}
                    y={zone.y}
                    width={zone.width}
                    height={zone.height}
                    fill="transparent"
                    stroke={zone.color}
                    strokeWidth={2}
                    cornerRadius={12}
                    opacity={zoneOpacity}
                    dash={[10, 5]}
                />
            ))}

            {/* Facility Markers - Rectangular boxes with icon + text */}
            {FACILITY_MARKERS.map((marker) => (
                <Group key={marker.id} x={marker.x} y={marker.y}>
                    {/* Background Box */}
                    <Rect
                        x={0}
                        y={0}
                        width={MARKER_BOX.width}
                        height={MARKER_BOX.height}
                        fill={markerBg}
                        stroke={markerBorder}
                        strokeWidth={1}
                        cornerRadius={MARKER_BOX.cornerRadius}
                        shadowColor="rgba(0,0,0,0.15)"
                        shadowBlur={4}
                        shadowOffsetY={1}
                    />
                    {/* Icon */}
                    <Text
                        x={8}
                        y={7}
                        text={marker.icon}
                        fontSize={16}
                    />
                    {/* Label */}
                    <Text
                        x={28}
                        y={10}
                        text={marker.label}
                        fontSize={11}
                        fontStyle="bold"
                        fill={markerText}
                    />
                </Group>
            ))}
        </Group>
    );
}
