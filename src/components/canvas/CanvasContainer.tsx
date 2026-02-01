import { useRef, useEffect, useCallback } from 'react';
import { Stage, Layer } from 'react-konva';
import type Konva from 'konva';
import { useCanvasStore } from '@/stores/canvasStore';
import { useAssetsStore } from '@/stores/assetsStore';
import { useUIStore } from '@/stores/uiStore';
import { BackgroundLayer } from './BackgroundLayer';
import { AssetsLayer } from './AssetsLayer';

interface CanvasContainerProps {
    width: number;
    height: number;
}

export function CanvasContainer({ width, height }: CanvasContainerProps) {
    const stageRef = useRef<Konva.Stage>(null);
    const hasInitialized = useRef(false);

    // Canvas store
    const {
        scale,
        position,
        setScale,
        pan,
        setIsDragging,
        setSelectedAssetId,
        centerMap,
    } = useCanvasStore();

    // Assets store
    const gymData = useAssetsStore((state) => state.gymData);

    // UI store
    const { hideContextMenu, hideTooltip } = useUIStore();

    // Floor plan dimensions
    const { floorPlan } = gymData;

    // Center map on initial mount
    useEffect(() => {
        if (!hasInitialized.current && width > 0 && height > 0) {
            centerMap(width, height, floorPlan.width, floorPlan.height);
            hasInitialized.current = true;
        }
    }, [width, height, floorPlan.width, floorPlan.height, centerMap]);

    // Handle mouse wheel for zoom
    const handleWheel = useCallback((e: Konva.KonvaEventObject<WheelEvent>) => {
        e.evt.preventDefault();

        const stage = stageRef.current;
        if (!stage) return;

        const oldScale = scale;
        const pointer = stage.getPointerPosition();
        if (!pointer) return;

        // Calculate new scale
        const scaleBy = 1.1;
        const direction = e.evt.deltaY > 0 ? -1 : 1;
        const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;

        // Clamp scale
        const clampedScale = Math.min(3, Math.max(0.2, newScale));

        // Calculate new position to zoom towards pointer
        const mousePointTo = {
            x: (pointer.x - position.x) / oldScale,
            y: (pointer.y - position.y) / oldScale,
        };

        const newPos = {
            x: pointer.x - mousePointTo.x * clampedScale,
            y: pointer.y - mousePointTo.y * clampedScale,
        };

        setScale(clampedScale);
        pan({ x: newPos.x - position.x, y: newPos.y - position.y });
    }, [scale, position, setScale, pan]);

    // Handle drag start
    const handleDragStart = useCallback(() => {
        setIsDragging(true);
        hideContextMenu();
        hideTooltip();
    }, [setIsDragging, hideContextMenu, hideTooltip]);

    // Handle drag end
    const handleDragEnd = useCallback((e: Konva.KonvaEventObject<DragEvent>) => {
        setIsDragging(false);
        const stage = e.target;
        if (stage === stageRef.current) {
            pan({
                x: stage.x() - position.x,
                y: stage.y() - position.y,
            });
        }
    }, [pan, position]);

    // Handle click on empty area to deselect
    const handleStageClick = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
        // Only deselect if clicking on the stage itself (not on shapes)
        if (e.target === stageRef.current) {
            setSelectedAssetId(null);
            hideContextMenu();
        }
    }, [setSelectedAssetId, hideContextMenu]);

    // Listen for clicks outside to close context menu
    useEffect(() => {
        const handleClickOutside = () => {
            hideContextMenu();
        };

        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, [hideContextMenu]);

    return (
        <Stage
            ref={stageRef}
            width={width}
            height={height}
            draggable
            x={position.x}
            y={position.y}
            scaleX={scale}
            scaleY={scale}
            onWheel={handleWheel}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onClick={handleStageClick}
            onContextMenu={(e) => e.evt.preventDefault()}
            style={{ cursor: 'grab' }}
        >
            {/* Background Layer - Static floor plan */}
            <Layer>
                <BackgroundLayer
                    width={floorPlan.width}
                    height={floorPlan.height}
                />
            </Layer>

            {/* Assets Layer - Interactive equipment */}
            <Layer>
                <AssetsLayer
                    assets={gymData.assets}
                    floorPlanWidth={floorPlan.width}
                    floorPlanHeight={floorPlan.height}
                />
            </Layer>
        </Stage>
    );
}
