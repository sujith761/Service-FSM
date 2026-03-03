// ============================================================
// FSM Pro — Firebase Storage Adapter
// Implements Firestore CRUD mirroring storage.js interface
// ============================================================

import {
    collection,
    getDocs,
    getDoc,
    doc,
    setDoc,
    updateDoc,
    deleteDoc,
    query,
    where
} from "firebase/firestore";
import { db } from "./firebase";
import { KEYS } from "./storage";

/**
 * Get all documents from a collection
 * @param {string} key - Collection name (from KEYS)
 */
export async function getCollection(key) {
    try {
        const querySnapshot = await getDocs(collection(db, key));
        return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error(`Error getting collection ${key}:`, error);
        return [];
    }
}

/**
 * Get a single document by ID
 */
export async function getById(key, id) {
    try {
        const docRef = doc(db, key, id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { id: docSnap.id, ...docSnap.data() };
        }
        return null;
    } catch (error) {
        console.error(`Error getting doc ${id} from ${key}:`, error);
        return null;
    }
}

/**
 * Add or overwrite an item
 */
export async function addItem(key, item) {
    try {
        // If item has an ID, use it as doc ID; otherwise let Firestore generate
        if (item.id) {
            await setDoc(doc(db, key, item.id), item);
            return item;
        } else {
            // In this app, most items have IDs already (e.g., bk-...)
            // But if not, we can use setDoc with a generated ID if needed
            const docRef = doc(collection(db, key));
            const newItem = { ...item, id: docRef.id };
            await setDoc(docRef, newItem);
            return newItem;
        }
    } catch (error) {
        console.error(`Error adding item to ${key}:`, error);
        throw error;
    }
}

/**
 * Update a document
 */
export async function updateItem(key, id, updates) {
    try {
        const docRef = doc(db, key, id);
        await updateDoc(docRef, updates);
        // Get fresh data
        const updatedSnap = await getDoc(docRef);
        return { id: updatedSnap.id, ...updatedSnap.data() };
    } catch (error) {
        console.error(`Error updating item ${id} in ${key}:`, error);
        return null;
    }
}

/**
 * Delete a document
 */
export async function deleteItem(key, id) {
    try {
        await deleteDoc(doc(db, key, id));
        return true;
    } catch (error) {
        console.error(`Error deleting item ${id} from ${key}:`, error);
        return false;
    }
}

/**
 * Seed Firestore from local JSON data (if empty)
 */
export async function seedFirestore(seeds) {
    console.log("Checking if Firestore needs seeding...");
    for (const [key, data] of Object.entries(seeds)) {
        const existing = await getCollection(key);
        if (existing.length === 0 && data && data.length > 0) {
            console.log(`Seeding ${key} with ${data.length} items...`);
            for (const item of data) {
                await addItem(key, item);
            }
        }
    }
    console.log("Seeding process complete.");
}

export default { getCollection, getById, addItem, updateItem, deleteItem, seedFirestore };
