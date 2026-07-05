import { create } from "zustand";

import {
    getStorage,
    removeStorage,
    setStorage,
} from "../lib/storage";
import type { User } from "../types/user";

type authStore = {
    user: User | null;

    login: (user: User) => void;
    logout: () => void;
}

const STORAGE_KEY = "btw-user";

export const useAuthStore = create<authStore>((set) => ({
    user: getStorage<User>(STORAGE_KEY),
    login: (user) => {
        setStorage(STORAGE_KEY, user);
        set({ user });
    },
    logout: () => {
        removeStorage(STORAGE_KEY);
        set({ user: null });
    },

}));