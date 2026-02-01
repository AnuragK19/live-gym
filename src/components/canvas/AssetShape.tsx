import { useCallback, useRef, useEffect, useState } from 'react';
import { Group, Rect, Image } from 'react-konva';
import Konva from 'konva';
import useImage from 'use-image';
import type { Asset } from '@/types';
import { STATUS_COLORS } from '@/types';
import { useCanvasStore } from '@/stores/canvasStore';
import { useUIStore } from '@/stores/uiStore';
import { getSpriteCoords, SPRITE_SHEET_PATH } from '@/config/spriteConfig';

interface AssetShapeProps {
    asset: Asset;
    floorPlanWidth: number;
    floorPlanHeight: number;
}

// Container size for equipment nodes - now square
const CONTAINER_SIZE = 48;
const ICON_SIZE = 28;
const CORNER_RADIUS = 10;
const INNER_PADDING = 6;
const INNER_SIZE = CONTAINER_SIZE - INNER_PADDING * 2;
const INNER_CORNER_RADIUS = 6;

export function AssetShape({ asset, floorPlanWidth, floorPlanHeight }: AssetShapeProps) {
    const groupRef = useRef<Konva.Group>(null);
    const iconGroupRef = useRef<Konva.Group>(null);
    const [isHovered, setIsHovered] = useState(false);

    // Load sprite sheet
    const [spriteImage, spriteStatus] = useImage(SPRITE_SHEET_PATH);
    const spriteCoords = getSpriteCoords(asset.type);

    // Canvas store
    const { selectedAssetId, setSelectedAssetId, scale } = useCanvasStore();
    const isSelected = selectedAssetId === asset.id;

    // UI store
    const { showTooltip, hideTooltip, showContextMenu } = useUIStore();

    // Calculate position from normalized coordinates
    const x = asset.coords.x * floorPlanWidth;
    const y = asset.coords.y * floorPlanHeight;

    // Get status color
    const statusColor = STATUS_COLORS[asset.meta.status];
    const isIssue = asset.meta.status === 'issue';

    // Apply rounded rect clip to icon group
    useEffect(() => {
        if (iconGroupRef.current) {
            iconGroupRef.current.clipFunc((ctx) => {
                const clipPadding = 8;
                const clipSize = CONTAINER_SIZE - clipPadding * 2;
                const clipRadius = 4;
                ctx.beginPath();
                ctx.moveTo(clipPadding + clipRadius, clipPadding);
                ctx.lineTo(clipPadding + clipSize - clipRadius, clipPadding);
                ctx.quadraticCurveTo(clipPadding + clipSize, clipPadding, clipPadding + clipSize, clipPadding + clipRadius);
                ctx.lineTo(clipPadding + clipSize, clipPadding + clipSize - clipRadius);
                ctx.quadraticCurveTo(clipPadding + clipSize, clipPadding + clipSize, clipPadding + clipSize - clipRadius, clipPadding + clipSize);
                ctx.lineTo(clipPadding + clipRadius, clipPadding + clipSize);
                ctx.quadraticCurveTo(clipPadding, clipPadding + clipSize, clipPadding, clipPadding + clipSize - clipRadius);
                ctx.lineTo(clipPadding, clipPadding + clipRadius);
                ctx.quadraticCurveTo(clipPadding, clipPadding, clipPadding + clipRadius, clipPadding);
                ctx.closePath();
            });
        }
    }, []);

    // Pulse animation for issue status
    useEffect(() => {
        if (!isIssue || !groupRef.current) return;

        const group = groupRef.current;
        const anim = new Konva.Animation((frame) => {
            if (!frame) return;
            const period = 1500;
            const animScale = 1 + 0.05 * Math.sin((frame.time * 2 * Math.PI) / period);
            const opacity = 0.8 + 0.2 * Math.sin((frame.time * 2 * Math.PI) / period);
            group.scaleX(animScale);
            group.scaleY(animScale);
            group.opacity(opacity);
        }, group.getLayer());

        anim.start();
        return () => {
            anim.stop();
        };
    }, [isIssue]);

    // Handle mouse enter
    const handleMouseEnter = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
        setIsHovered(true);
        const stage = e.target.getStage();
        if (!stage) return;

        const pointer = stage.getPointerPosition();
        if (pointer) {
            showTooltip(asset, pointer.x + 20, pointer.y - 10);
        }

        stage.container().style.cursor = 'pointer';
    }, [asset, showTooltip]);

    // Handle mouse leave
    const handleMouseLeave = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
        setIsHovered(false);
        hideTooltip();

        const stage = e.target.getStage();
        if (stage) {
            stage.container().style.cursor = 'grab';
        }
    }, [hideTooltip]);

    // Handle click
    const handleClick = useCallback((e: Konva.KonvaEventObject<MouseEvent | TouchEvent>) => {
        e.cancelBubble = true;
        setSelectedAssetId(asset.id);

        const stage = e.target.getStage();
        if (!stage) return;

        const pointer = stage.getPointerPosition();
        if (pointer) {
            showContextMenu(asset, pointer.x, pointer.y);
        }
    }, [asset, setSelectedAssetId, showContextMenu]);

    // Center offset
    const offsetX = CONTAINER_SIZE / 2;
    const offsetY = CONTAINER_SIZE / 2;

    // Calculate icon position to center it
    const iconX = (CONTAINER_SIZE - ICON_SIZE) / 2;
    const iconY = (CONTAINER_SIZE - ICON_SIZE) / 2;

    return (
        <Group
            ref={groupRef}
            x={x}
            y={y}
            rotation={asset.coords.rotation}
            offsetX={offsetX}
            offsetY={offsetY}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            onTap={handleClick}
        >
            {/* Selection Ring - Cyan glow when selected */}
            {isSelected && (
                <Rect
                    x={-4}
                    y={-4}
                    width={CONTAINER_SIZE + 8}
                    height={CONTAINER_SIZE + 8}
                    fill="transparent"
                    stroke="#06B6D4"
                    strokeWidth={3 / scale}
                    cornerRadius={CORNER_RADIUS + 4}
                    shadowColor="#06B6D4"
                    shadowBlur={16}
                    shadowOpacity={0.8}
                />
            )}

            {/* Base Layer - Translucent rounded rect with status color */}
            <Rect
                x={0}
                y={0}
                width={CONTAINER_SIZE}
                height={CONTAINER_SIZE}
                fill={statusColor}
                opacity={0.2}
                cornerRadius={CORNER_RADIUS}
            />

            {/* Border - Status color stroke */}
            <Rect
                x={1}
                y={1}
                width={CONTAINER_SIZE - 2}
                height={CONTAINER_SIZE - 2}
                fill="transparent"
                stroke={statusColor}
                strokeWidth={2}
                cornerRadius={CORNER_RADIUS - 1}
                opacity={isHovered ? 1 : 0.8}
            />

            {/* Hover highlight */}
            {isHovered && (
                <Rect
                    x={0}
                    y={0}
                    width={CONTAINER_SIZE}
                    height={CONTAINER_SIZE}
                    fill="white"
                    opacity={0.1}
                    cornerRadius={CORNER_RADIUS}
                />
            )}

            {/* Icon background - White rounded rect for icon visibility */}
            <Rect
                x={INNER_PADDING}
                y={INNER_PADDING}
                width={INNER_SIZE}
                height={INNER_SIZE}
                fill="rgba(255, 255, 255, 0.95)"
                cornerRadius={INNER_CORNER_RADIUS}
            />

            {/* Sprite Icon with clip */}
            <Group ref={iconGroupRef}>
                {spriteStatus === 'loaded' && spriteImage && (
                    <Image
                        x={iconX}
                        y={iconY}
                        width={ICON_SIZE}
                        height={ICON_SIZE}
                        image={spriteImage}
                        crop={{
                            x: spriteCoords.x,
                            y: spriteCoords.y,
                            width: spriteCoords.width,
                            height: spriteCoords.height,
                        }}
                    />
                )}
            </Group>

            {/* Hit area (invisible, larger for easier clicking) */}
            <Rect
                x={-8}
                y={-8}
                width={CONTAINER_SIZE + 16}
                height={CONTAINER_SIZE + 16}
                fill="transparent"
            />
        </Group>
    );
}
