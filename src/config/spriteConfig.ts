/**
 * Sprite Configuration
 * Maps equipment types to their crop coordinates in the fitness.png sprite sheet.
 * * Note: The grid isn't perfectly uniform, so manual tuning (tweaking x/y/width) 
 * is used here to center the icons better.
 */

export interface SpriteCoords {
    x: number;
    y: number;
    width: number;
    height: number;
}

export const SPRITE_CONFIG: Record<string, SpriteCoords> = {
    // --- ROW 0: Cardio ---
    treadmill: { x: 10, y: 10, width: 110, height: 90 },
    bike: { x: 160, y: 10, width: 90, height: 90 },
    elliptical: { x: 300, y: 10, width: 100, height: 90 },
    rowing: { x: 440, y: 30, width: 120, height: 60 }, // Shorter height, wider

    // --- ROW 1: Strength Machines ---
    // The "Chest Fly/Pec Deck" machine
    cableMachine: { x: 580, y: 10, width: 100, height: 100 },
    // Leg Press (diagonal machine)
    legPress: { x: 730, y: 10, width: 110, height: 90 },
    // Lat Pulldown (seat with bar above)
    latPulldown: { x: 880, y: 10, width: 80, height: 100 },

    // --- ROW 2: Heavy Lifting ---
    // The big cable crossover station (wide)
    cableCrossover: { x: 20, y: 130, width: 120, height: 100 },
    // The cage / Power Rack
    squatRack: { x: 300, y: 130, width: 100, height: 110 },
    // Dumbbells (pair)
    dumbbellRack: { x: 720, y: 150, width: 100, height: 80 },
    // Barbell
    barbell: { x: 860, y: 160, width: 110, height: 50 },

    // --- ROW 3: Benches & Free Weights ---
    // Crossed Dumbbells
    dumbbells: { x: 20, y: 270, width: 100, height: 90 },
    // Weight Plates
    plates: { x: 160, y: 270, width: 100, height: 90 },
    // Adjustable Bench (incline)
    benchAdjustable: { x: 300, y: 280, width: 110, height: 70 },
    // Flat Bench Press (with bar)
    benchPress: { x: 450, y: 270, width: 110, height: 90 },
    // Kettlebell
    kettlebell: { x: 740, y: 270, width: 80, height: 90 },

    // --- ROW 4: Accessories ---
    // Punching Bag
    punchingBag: { x: 160, y: 400, width: 60, height: 110 },
    // Yoga Mat
    yogaMat: { x: 590, y: 410, width: 110, height: 60 },

    // --- Misc ---
    locker: { x: 880, y: 400, width: 90, height: 100 },
};

/**
 * Get sprite coordinates for an equipment type
 * Falls back to treadmill if type not found
 */
export function getSpriteCoords(type: string): SpriteCoords {
    return SPRITE_CONFIG[type] ?? SPRITE_CONFIG.treadmill;
}

export const SPRITE_SHEET_PATH = '/fitness.png';