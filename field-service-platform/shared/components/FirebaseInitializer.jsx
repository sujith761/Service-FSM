// ============================================================
// FSM Pro — Firebase Initializer Component
// Seeds Firestore with legacy JSON data on first run
// ============================================================

import React, { useEffect, useState } from 'react';
import { seedFirestore } from '../api/firebaseService';
import { KEYS } from '../api/storage';

// Import raw data for seeding
import categoriesData from '../data/categories.json';
import subcategoriesData from '../data/subcategories.json';
import servicesData from '../data/services.json';
import usersData from '../data/users.json';
import techniciansData from '../data/technicians.json';
import bookingsData from '../data/bookings.json';
import paymentsData from '../data/payments.json';

const SEEDS = {
    [KEYS.categories]: categoriesData,
    [KEYS.subcategories]: subcategoriesData,
    [KEYS.services]: servicesData,
    [KEYS.users]: usersData,
    [KEYS.technicians]: techniciansData,
    [KEYS.bookings]: bookingsData,
    [KEYS.payments]: paymentsData,
};

export default function FirebaseInitializer({ children }) {
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        const init = async () => {
            try {
                // Check if we already seeded in this session to avoid redundant calls
                if (!sessionStorage.getItem('fsm_firebase_seeded')) {
                    await seedFirestore(SEEDS);
                    sessionStorage.setItem('fsm_firebase_seeded', 'true');
                }
                setInitialized(true);
            } catch (error) {
                console.error("Firebase Initialization Failed:", error);
                // Even if seeding fails (e.g., offline), we still want to show the app
                setInitialized(true);
            }
        };
        init();
    }, []);

    if (!initialized) {
        return (
            <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50">
                <div className="w-16 h-16 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-4" />
                <p className="text-indigo-400 font-medium animate-pulse">Initializing Firebase Mission Control...</p>
            </div>
        );
    }

    return children;
}
