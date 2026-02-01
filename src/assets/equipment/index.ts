import type { EquipmentType } from '@/types';

/**
 * Equipment Type Registry
 * Contains optimized SVG path data for top-down views of gym equipment
 */
export const EQUIPMENT_TYPES: Record<string, EquipmentType> = {
    treadmill: {
        id: 'treadmill',
        name: 'Treadmill',
        category: 'cardio',
        icon: '🏃',
        width: 50,
        height: 100,
        viewBox: '0 0 50 100',
        path: `
      M 5 5 
      L 45 5 
      Q 48 5 48 8 
      L 48 92 
      Q 48 95 45 95 
      L 5 95 
      Q 2 95 2 92 
      L 2 8 
      Q 2 5 5 5 Z
      M 8 15 
      L 42 15 
      L 42 85 
      L 8 85 Z
      M 15 8 L 35 8 L 35 12 L 15 12 Z
    `,
    },

    elliptical: {
        id: 'elliptical',
        name: 'Elliptical',
        category: 'cardio',
        icon: '🚴',
        width: 45,
        height: 90,
        viewBox: '0 0 45 90',
        path: `
      M 22.5 5 
      Q 40 5 40 25 
      L 40 65 
      Q 40 85 22.5 85 
      Q 5 85 5 65 
      L 5 25 
      Q 5 5 22.5 5 Z
      M 22.5 15 
      Q 32 15 32 28 
      L 32 62 
      Q 32 75 22.5 75 
      Q 13 75 13 62 
      L 13 28 
      Q 13 15 22.5 15 Z
      M 10 40 L 10 50 L 6 50 L 6 40 Z
      M 35 40 L 35 50 L 39 50 L 39 40 Z
    `,
    },

    bike: {
        id: 'bike',
        name: 'Stationary Bike',
        category: 'cardio',
        icon: '🚲',
        width: 40,
        height: 70,
        viewBox: '0 0 40 70',
        path: `
      M 20 10 
      Q 35 10 35 25 
      L 35 55 
      Q 35 65 20 65 
      Q 5 65 5 55 
      L 5 25 
      Q 5 10 20 10 Z
      M 20 20 
      Q 28 20 28 30 
      L 28 50 
      Q 28 58 20 58 
      Q 12 58 12 50 
      L 12 30 
      Q 12 20 20 20 Z
      M 16 35 L 24 35 L 24 45 L 16 45 Z
      M 8 12 L 12 12 L 12 18 L 8 18 Z
      M 28 12 L 32 12 L 32 18 L 28 18 Z
    `,
    },

    rowing: {
        id: 'rowing',
        name: 'Rowing Machine',
        category: 'cardio',
        icon: '🚣',
        width: 30,
        height: 120,
        viewBox: '0 0 30 120',
        path: `
      M 5 10 
      L 25 10 
      Q 28 10 28 13 
      L 28 107 
      Q 28 110 25 110 
      L 5 110 
      Q 2 110 2 107 
      L 2 13 
      Q 2 10 5 10 Z
      M 7 15 L 23 15 L 23 105 L 7 105 Z
      M 10 40 L 20 40 L 20 55 L 10 55 Z
      M 12 18 L 18 18 L 18 25 L 12 25 Z
    `,
    },

    benchPress: {
        id: 'benchPress',
        name: 'Bench Press',
        category: 'strength',
        icon: '🏋️',
        width: 80,
        height: 50,
        viewBox: '0 0 80 50',
        path: `
      M 10 15 
      L 70 15 
      Q 73 15 73 18 
      L 73 32 
      Q 73 35 70 35 
      L 10 35 
      Q 7 35 7 32 
      L 7 18 
      Q 7 15 10 15 Z
      M 3 20 L 7 20 L 7 30 L 3 30 Z
      M 73 20 L 77 20 L 77 30 L 73 30 Z
      M 0 10 L 6 10 L 6 40 L 0 40 Z
      M 74 10 L 80 10 L 80 40 L 74 40 Z
      M 15 22 L 65 22 L 65 28 L 15 28 Z
    `,
    },

    squatRack: {
        id: 'squatRack',
        name: 'Squat Rack',
        category: 'strength',
        icon: '💪',
        width: 70,
        height: 70,
        viewBox: '0 0 70 70',
        path: `
      M 5 5 L 15 5 L 15 65 L 5 65 Z
      M 55 5 L 65 5 L 65 65 L 55 65 Z
      M 15 10 L 55 10 L 55 15 L 15 15 Z
      M 15 55 L 55 55 L 55 60 L 15 60 Z
      M 20 25 L 50 25 L 50 30 L 20 30 Z
      M 20 40 L 50 40 L 50 45 L 20 45 Z
      M 0 0 L 10 0 L 10 5 L 0 5 Z
      M 60 0 L 70 0 L 70 5 L 60 5 Z
      M 0 65 L 10 65 L 10 70 L 0 70 Z
      M 60 65 L 70 65 L 70 70 L 60 70 Z
    `,
    },

    cableMachine: {
        id: 'cableMachine',
        name: 'Cable Machine',
        category: 'strength',
        icon: '🔗',
        width: 90,
        height: 60,
        viewBox: '0 0 90 60',
        path: `
      M 5 5 L 85 5 Q 88 5 88 8 L 88 52 Q 88 55 85 55 L 5 55 Q 2 55 2 52 L 2 8 Q 2 5 5 5 Z
      M 10 10 L 80 10 L 80 50 L 10 50 Z
      M 5 15 L 10 15 L 10 25 L 5 25 Z
      M 5 35 L 10 35 L 10 45 L 5 45 Z
      M 80 15 L 85 15 L 85 25 L 80 25 Z
      M 80 35 L 85 35 L 85 45 L 80 45 Z
      M 35 25 L 55 25 L 55 35 L 35 35 Z
    `,
    },

    dumbbellRack: {
        id: 'dumbbellRack',
        name: 'Dumbbell Rack',
        category: 'strength',
        icon: '🏅',
        width: 100,
        height: 35,
        viewBox: '0 0 100 35',
        path: `
      M 5 5 L 95 5 Q 98 5 98 8 L 98 27 Q 98 30 95 30 L 5 30 Q 2 30 2 27 L 2 8 Q 2 5 5 5 Z
      M 8 10 L 20 10 L 20 25 L 8 25 Z
      M 25 10 L 37 10 L 37 25 L 25 25 Z
      M 42 10 L 54 10 L 54 25 L 42 25 Z
      M 59 10 L 71 10 L 71 25 L 59 25 Z
      M 76 10 L 88 10 L 88 25 L 76 25 Z
    `,
    },

    legPress: {
        id: 'legPress',
        name: 'Leg Press',
        category: 'strength',
        icon: '🦵',
        width: 70,
        height: 100,
        viewBox: '0 0 70 100',
        path: `
      M 10 5 L 60 5 Q 65 5 65 10 L 65 90 Q 65 95 60 95 L 10 95 Q 5 95 5 90 L 5 10 Q 5 5 10 5 Z
      M 15 15 L 55 15 L 55 45 L 15 45 Z
      M 20 50 L 50 50 L 50 60 L 20 60 Z
      M 25 65 L 45 65 L 55 85 L 15 85 Z
      M 10 8 L 15 8 L 15 12 L 10 12 Z
      M 55 8 L 60 8 L 60 12 L 55 12 Z
    `,
    },

    smithMachine: {
        id: 'smithMachine',
        name: 'Smith Machine',
        category: 'strength',
        icon: '⚙️',
        width: 80,
        height: 80,
        viewBox: '0 0 80 80',
        path: `
      M 5 5 L 15 5 L 15 75 L 5 75 Z
      M 65 5 L 75 5 L 75 75 L 65 75 Z
      M 15 8 L 65 8 L 65 12 L 15 12 Z
      M 15 68 L 65 68 L 65 72 L 15 72 Z
      M 18 30 L 62 30 L 62 35 L 18 35 Z
      M 18 45 L 62 45 L 62 50 L 18 50 Z
      M 0 0 L 8 0 L 8 8 L 0 8 Z
      M 72 0 L 80 0 L 80 8 L 72 8 Z
      M 0 72 L 8 72 L 8 80 L 0 80 Z
      M 72 72 L 80 72 L 80 80 L 72 80 Z
      M 30 55 L 50 55 L 50 65 L 30 65 Z
    `,
    },
};

/**
 * Get equipment by ID
 */
export function getEquipmentType(id: string): EquipmentType | undefined {
    return EQUIPMENT_TYPES[id];
}

/**
 * Get all equipment types as array
 */
export function getAllEquipmentTypes(): EquipmentType[] {
    return Object.values(EQUIPMENT_TYPES);
}

/**
 * Get equipment by category
 */
export function getEquipmentByCategory(category: EquipmentType['category']): EquipmentType[] {
    return Object.values(EQUIPMENT_TYPES).filter((eq) => eq.category === category);
}
