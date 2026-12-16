// Seeded generators so that every iteration renders the same content. The app
// must never use Math.random() or Date.now().

export function createRandom(seed) {
    let state = seed >>> 0;
    const next = () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return {
        next,
        int(min, max) {
            return min + Math.floor(next() * (max - min + 1));
        },
        pick(list) {
            return list[Math.floor(next() * list.length)];
        },
        chance(probability) {
            return next() < probability;
        },
        // Skewed towards small values, like view and like counts are.
        skewed(min, max, power = 3) {
            return Math.round(min + Math.pow(next(), power) * (max - min));
        },
        shuffle(list) {
            const copy = list.slice();
            for (let i = copy.length - 1; i > 0; i--) {
                const j = Math.floor(next() * (i + 1));
                const tmp = copy[i];
                copy[i] = copy[j];
                copy[j] = tmp;
            }
            return copy;
        },
    };
}

export function hashString(text, seed = 0x811c9dc5) {
    let hash = seed >>> 0;
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return hash;
}

const ID_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

export function makeId(seed, length = 11) {
    const random = createRandom(seed);
    let id = "";
    for (let i = 0; i < length; i++)
        id += ID_ALPHABET[random.int(0, 63)];
    return id;
}
