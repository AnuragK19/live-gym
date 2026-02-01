import type { GymFloorData } from '@/types';

/**
 * Demo Gym Floor Data
 * A pre-configured gym floor with 35 equipment pieces across cardio and strength zones
 */
export const DEMO_GYM_DATA: GymFloorData = {
    gymId: 'demo_gym_001',
    name: 'FitLife Gym - Main Floor',
    floorPlan: {
        url: '/floor-plan.svg',
        width: 1200,
        height: 800,
    },
    assets: [
        // =====================================
        // CARDIO ZONE (Top-Left Area)
        // =====================================

        // Row 1: Treadmills
        {
            id: 'tm-001',
            type: 'treadmill',
            coords: { x: 0.08, y: 0.12, rotation: 0 },
            meta: {
                name: 'Treadmill #1',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-05',
                nextService: '2026-02-05',
            },
        },
        {
            id: 'tm-002',
            type: 'treadmill',
            coords: { x: 0.14, y: 0.12, rotation: 0 },
            meta: {
                name: 'Treadmill #2',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-03',
                nextService: '2026-02-03',
            },
        },
        {
            id: 'tm-003',
            type: 'treadmill',
            coords: { x: 0.20, y: 0.12, rotation: 0 },
            meta: {
                name: 'Treadmill #3',
                zone: 'Cardio Zone',
                status: 'issue',
                lastService: '2025-12-20',
                nextService: '2026-01-20',
            },
        },
        {
            id: 'tm-004',
            type: 'treadmill',
            coords: { x: 0.26, y: 0.12, rotation: 0 },
            meta: {
                name: 'Treadmill #4',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-08',
                nextService: '2026-02-08',
            },
        },
        {
            id: 'tm-005',
            type: 'treadmill',
            coords: { x: 0.32, y: 0.12, rotation: 0 },
            meta: {
                name: 'Treadmill #5',
                zone: 'Cardio Zone',
                status: 'maintenance',
                lastService: '2026-01-10',
                nextService: '2026-01-15',
            },
        },

        // Row 2: Ellipticals
        {
            id: 'el-001',
            type: 'elliptical',
            coords: { x: 0.08, y: 0.27, rotation: 0 },
            meta: {
                name: 'Elliptical #1',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-02',
                nextService: '2026-02-02',
            },
        },
        {
            id: 'el-002',
            type: 'elliptical',
            coords: { x: 0.14, y: 0.27, rotation: 0 },
            meta: {
                name: 'Elliptical #2',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2025-12-28',
                nextService: '2026-01-28',
            },
        },
        {
            id: 'el-003',
            type: 'elliptical',
            coords: { x: 0.20, y: 0.27, rotation: 0 },
            meta: {
                name: 'Elliptical #3',
                zone: 'Cardio Zone',
                status: 'offline',
                lastService: '2025-11-15',
                nextService: '2025-12-15',
            },
        },
        {
            id: 'el-004',
            type: 'elliptical',
            coords: { x: 0.26, y: 0.27, rotation: 0 },
            meta: {
                name: 'Elliptical #4',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-07',
                nextService: '2026-02-07',
            },
        },

        // Row 3: Stationary Bikes
        {
            id: 'bk-001',
            type: 'bike',
            coords: { x: 0.08, y: 0.42, rotation: 0 },
            meta: {
                name: 'Bike #1',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-09',
                nextService: '2026-02-09',
            },
        },
        {
            id: 'bk-002',
            type: 'bike',
            coords: { x: 0.13, y: 0.42, rotation: 0 },
            meta: {
                name: 'Bike #2',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-04',
                nextService: '2026-02-04',
            },
        },
        {
            id: 'bk-003',
            type: 'bike',
            coords: { x: 0.18, y: 0.42, rotation: 0 },
            meta: {
                name: 'Bike #3',
                zone: 'Cardio Zone',
                status: 'issue',
                lastService: '2025-12-22',
                nextService: '2026-01-22',
            },
        },
        {
            id: 'bk-004',
            type: 'bike',
            coords: { x: 0.23, y: 0.42, rotation: 0 },
            meta: {
                name: 'Bike #4',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-06',
                nextService: '2026-02-06',
            },
        },
        {
            id: 'bk-005',
            type: 'bike',
            coords: { x: 0.28, y: 0.42, rotation: 0 },
            meta: {
                name: 'Bike #5',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-01',
                nextService: '2026-02-01',
            },
        },

        // Rowing Machines
        {
            id: 'rw-001',
            type: 'rowing',
            coords: { x: 0.08, y: 0.57, rotation: 0 },
            meta: {
                name: 'Rower #1',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-08',
                nextService: '2026-02-08',
            },
        },
        {
            id: 'rw-002',
            type: 'rowing',
            coords: { x: 0.12, y: 0.57, rotation: 0 },
            meta: {
                name: 'Rower #2',
                zone: 'Cardio Zone',
                status: 'maintenance',
                lastService: '2026-01-10',
                nextService: '2026-01-12',
            },
        },
        {
            id: 'rw-003',
            type: 'rowing',
            coords: { x: 0.16, y: 0.57, rotation: 0 },
            meta: {
                name: 'Rower #3',
                zone: 'Cardio Zone',
                status: 'active',
                lastService: '2026-01-05',
                nextService: '2026-02-05',
            },
        },

        // =====================================
        // FREE WEIGHTS ZONE (Top-Right Area)
        // =====================================

        // Dumbbell Racks
        {
            id: 'dr-001',
            type: 'dumbbellRack',
            coords: { x: 0.55, y: 0.10, rotation: 0 },
            meta: {
                name: 'Dumbbell Rack A',
                zone: 'Free Weights',
                status: 'active',
                lastService: '2025-12-30',
                nextService: '2026-03-30',
            },
        },
        {
            id: 'dr-002',
            type: 'dumbbellRack',
            coords: { x: 0.55, y: 0.18, rotation: 0 },
            meta: {
                name: 'Dumbbell Rack B',
                zone: 'Free Weights',
                status: 'active',
                lastService: '2025-12-30',
                nextService: '2026-03-30',
            },
        },

        // Bench Press Area
        {
            id: 'bp-001',
            type: 'benchPress',
            coords: { x: 0.72, y: 0.12, rotation: 0 },
            meta: {
                name: 'Bench Press #1',
                zone: 'Free Weights',
                status: 'active',
                lastService: '2026-01-07',
                nextService: '2026-02-07',
            },
        },
        {
            id: 'bp-002',
            type: 'benchPress',
            coords: { x: 0.72, y: 0.22, rotation: 0 },
            meta: {
                name: 'Bench Press #2',
                zone: 'Free Weights',
                status: 'issue',
                lastService: '2025-12-15',
                nextService: '2026-01-15',
            },
        },
        {
            id: 'bp-003',
            type: 'benchPress',
            coords: { x: 0.72, y: 0.32, rotation: 0 },
            meta: {
                name: 'Bench Press #3',
                zone: 'Free Weights',
                status: 'active',
                lastService: '2026-01-09',
                nextService: '2026-02-09',
            },
        },

        // =====================================
        // STRENGTH MACHINES ZONE (Bottom Area)
        // =====================================

        // Squat Racks
        {
            id: 'sr-001',
            type: 'squatRack',
            coords: { x: 0.45, y: 0.50, rotation: 0 },
            meta: {
                name: 'Squat Rack #1',
                zone: 'Strength Zone',
                status: 'active',
                lastService: '2026-01-06',
                nextService: '2026-02-06',
            },
        },
        {
            id: 'sr-002',
            type: 'squatRack',
            coords: { x: 0.55, y: 0.50, rotation: 0 },
            meta: {
                name: 'Squat Rack #2',
                zone: 'Strength Zone',
                status: 'active',
                lastService: '2026-01-08',
                nextService: '2026-02-08',
            },
        },
        {
            id: 'sr-003',
            type: 'squatRack',
            coords: { x: 0.65, y: 0.50, rotation: 0 },
            meta: {
                name: 'Squat Rack #3',
                zone: 'Strength Zone',
                status: 'maintenance',
                lastService: '2026-01-10',
                nextService: '2026-01-17',
            },
        },

        // Smith Machines
        {
            id: 'sm-001',
            type: 'smithMachine',
            coords: { x: 0.45, y: 0.68, rotation: 0 },
            meta: {
                name: 'Smith Machine #1',
                zone: 'Strength Zone',
                status: 'active',
                lastService: '2026-01-04',
                nextService: '2026-02-04',
            },
        },
        {
            id: 'sm-002',
            type: 'smithMachine',
            coords: { x: 0.56, y: 0.68, rotation: 0 },
            meta: {
                name: 'Smith Machine #2',
                zone: 'Strength Zone',
                status: 'active',
                lastService: '2026-01-02',
                nextService: '2026-02-02',
            },
        },

        // Cable Machines (along right wall)
        {
            id: 'cm-001',
            type: 'cableMachine',
            coords: { x: 0.78, y: 0.50, rotation: 90 },
            meta: {
                name: 'Cable Station #1',
                zone: 'Strength Zone',
                status: 'active',
                lastService: '2026-01-07',
                nextService: '2026-02-07',
            },
        },
        {
            id: 'cm-002',
            type: 'cableMachine',
            coords: { x: 0.78, y: 0.64, rotation: 90 },
            meta: {
                name: 'Cable Station #2',
                zone: 'Strength Zone',
                status: 'offline',
                lastService: '2025-10-20',
                nextService: '2025-11-20',
            },
        },
        {
            id: 'cm-003',
            type: 'cableMachine',
            coords: { x: 0.78, y: 0.78, rotation: 90 },
            meta: {
                name: 'Cable Station #3',
                zone: 'Strength Zone',
                status: 'active',
                lastService: '2026-01-09',
                nextService: '2026-02-09',
            },
        },

        // Leg Press Machines
        {
            id: 'lp-001',
            type: 'legPress',
            coords: { x: 0.20, y: 0.75, rotation: 0 },
            meta: {
                name: 'Leg Press #1',
                zone: 'Strength Zone',
                status: 'active',
                lastService: '2026-01-05',
                nextService: '2026-02-05',
            },
        },
        {
            id: 'lp-002',
            type: 'legPress',
            coords: { x: 0.28, y: 0.75, rotation: 0 },
            meta: {
                name: 'Leg Press #2',
                zone: 'Strength Zone',
                status: 'issue',
                lastService: '2025-12-18',
                nextService: '2026-01-18',
            },
        },
    ],
};

/**
 * Get status summary for the gym
 */
export function getGymStatusSummary() {
    const counts = {
        total: DEMO_GYM_DATA.assets.length,
        active: 0,
        issue: 0,
        maintenance: 0,
        offline: 0,
    };

    DEMO_GYM_DATA.assets.forEach((asset) => {
        counts[asset.meta.status]++;
    });

    return counts;
}
