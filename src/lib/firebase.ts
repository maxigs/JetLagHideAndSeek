/**
 * Firebase for game rooms. The web config comes from PUBLIC_FIREBASE_*
 * variables (a local .env file or CI variables, see README); without them
 * rooms are off and the rest of the app works as before.
 *
 * The SDK is only downloaded when rooms are used, so the solo app stays as
 * small as it was.
 */
import type { User } from "firebase/auth";
import type { Database } from "firebase/database";

const config = {
    apiKey: import.meta.env.PUBLIC_FIREBASE_API_KEY as string | undefined,
    authDomain: import.meta.env.PUBLIC_FIREBASE_AUTH_DOMAIN as
        string | undefined,
    databaseURL: import.meta.env.PUBLIC_FIREBASE_DATABASE_URL as
        string | undefined,
    projectId: import.meta.env.PUBLIC_FIREBASE_PROJECT_ID as string | undefined,
    appId: import.meta.env.PUBLIC_FIREBASE_APP_ID as string | undefined,
};

/** True when this build has a Firebase project for rooms */
export const firebaseConfigured = Boolean(
    config.apiKey && config.databaseURL && config.projectId && config.appId,
);

export type DatabaseApi = typeof import("firebase/database");

export interface FirebaseConnection {
    db: Database;
    /** The database functions (ref, set, onValue, …), loaded with the SDK */
    api: DatabaseApi;
    /** This device's anonymous player id; kept across reloads */
    uid: string;
}

let connection: Promise<FirebaseConnection> | null = null;

/**
 * Loads the SDK and signs in anonymously (once; later calls share the same
 * promise). A failed attempt is forgotten so the next call tries again.
 */
export const connectFirebase = (): Promise<FirebaseConnection> => {
    if (!firebaseConfigured) {
        return Promise.reject(new Error("Firebase is not configured"));
    }
    connection ??= (async () => {
        const [{ initializeApp }, auth, api] = await Promise.all([
            import("firebase/app"),
            import("firebase/auth"),
            import("firebase/database"),
        ]);
        const app = initializeApp(config);
        const authInstance = auth.getAuth(app);
        // Wait for a saved sign-in, so a reload keeps the same player id
        await authInstance.authStateReady();
        const user: User =
            authInstance.currentUser ??
            (await auth.signInAnonymously(authInstance)).user;
        return { db: api.getDatabase(app), api, uid: user.uid };
    })().catch((error) => {
        connection = null;
        throw error;
    });
    return connection;
};
