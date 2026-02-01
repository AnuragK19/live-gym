import { Image } from 'react-konva';
import useImage from 'use-image';
import { getSpriteCoords, SPRITE_SHEET_PATH } from '@/config/spriteConfig';

interface GymIconProps {
    type: string;
    width?: number;
    height?: number;
    x?: number;
    y?: number;
}

/**
 * GymIcon Component
 * Renders a cropped icon from the fitness sprite sheet
 * 
 * Uses the sprite configuration to determine crop coordinates
 * and renders the appropriate equipment icon.
 */
export function GymIcon({
    type,
    width = 40,
    height = 40,
    x = 0,
    y = 0,
}: GymIconProps) {
    // Load sprite sheet once (cached by use-image)
    const [image, status] = useImage(SPRITE_SHEET_PATH);

    // Get crop coordinates for this equipment type
    const spriteCoords = getSpriteCoords(type);

    // Don't render until image is loaded
    if (status !== 'loaded' || !image) {
        return null;
    }

    return (
        <Image
            x={x}
            y={y}
            width={width}
            height={height}
            image={image}
            crop={{
                x: spriteCoords.x,
                y: spriteCoords.y,
                width: spriteCoords.width,
                height: spriteCoords.height,
            }}
        />
    );
}
