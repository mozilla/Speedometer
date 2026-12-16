import { createRandom } from "../core/prng.js";

// Generated SVG pictures for thumbnails, avatars and banners. The site has no
// image assets of its own; each picture is an abstract composition derived
// from a seed, served from a blob: URL so that responses carry short URLs, as
// they would with a CDN.

const PALETTES = [
    ["#1b2a49", "#465881", "#c9d1d3", "#f7a072", "#eddea4"],
    ["#2d3047", "#93b7be", "#e0ca3c", "#a799b7", "#048a81"],
    ["#0b3954", "#087e8b", "#bfd7ea", "#ff5a5f", "#c81d25"],
    ["#3d315b", "#444b6e", "#708b75", "#9ab87a", "#f8f991"],
    ["#22223b", "#4a4e69", "#9a8c98", "#c9ada7", "#f2e9e4"],
    ["#264653", "#2a9d8f", "#e9c46a", "#f4a261", "#e76f51"],
    ["#003049", "#d62828", "#f77f00", "#fcbf49", "#eae2b7"],
    ["#5f0f40", "#9a031e", "#fb8b24", "#e36414", "#0f4c5c"],
    ["#1a535c", "#4ecdc4", "#f7fff7", "#ff6b6b", "#ffe66d"],
    ["#2b2d42", "#8d99ae", "#edf2f4", "#ef233c", "#d90429"],
    ["#283618", "#606c38", "#fefae0", "#dda15e", "#bc6c25"],
    ["#10002b", "#3c096c", "#7b2cbf", "#c77dff", "#e0aaff"],
];

function toObjectUrl(svg) {
    return URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
}

function shape(random, palette, width, height) {
    const color = random.pick(palette);
    const opacity = (0.35 + random.next() * 0.6).toFixed(2);
    const x = Math.round(random.next() * width);
    const y = Math.round(random.next() * height);
    switch (random.int(0, 3)) {
        case 0:
            return `<circle cx="${x}" cy="${y}" r="${random.int(12, height / 2)}" fill="${color}" fill-opacity="${opacity}"/>`;
        case 1:
            return `<rect x="${x - 40}" y="${y - 30}" width="${random.int(30, 140)}" height="${random.int(20, 90)}" rx="${random.int(0, 16)}" fill="${color}" fill-opacity="${opacity}" transform="rotate(${random.int(-35, 35)} ${x} ${y})"/>`;
        case 2: {
            const points = [];
            for (let i = 0; i < 3; i++)
                points.push(`${Math.round(x + (random.next() - 0.5) * 160)},${Math.round(y + (random.next() - 0.5) * 120)}`);
            return `<polygon points="${points.join(" ")}" fill="${color}" fill-opacity="${opacity}"/>`;
        }
        default:
            return `<path d="M0 ${y} Q ${width / 2} ${y - random.int(-60, 60)} ${width} ${y + random.int(-30, 30)} L ${width} ${height} L 0 ${height} Z" fill="${color}" fill-opacity="${opacity}"/>`;
    }
}

export function thumbnailArt(seed) {
    const random = createRandom(seed);
    const palette = random.pick(PALETTES);
    const width = 320;
    const height = 180;
    const shapes = [];
    const count = random.int(4, 8);
    for (let i = 0; i < count; i++)
        shapes.push(shape(random, palette, width, height));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${
        palette[0]
    }"/><stop offset="1" stop-color="${palette[1]}"/></linearGradient></defs><rect width="${width}" height="${height}" fill="url(#g)"/>${shapes.join("")}</svg>`;
    return toObjectUrl(svg);
}

export function avatarArt(seed, initials) {
    const random = createRandom(seed);
    const palette = random.pick(PALETTES);
    const background = palette[random.int(0, 2)];
    const foreground = palette[4];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 88" width="88" height="88"><rect width="88" height="88" fill="${background}"/><circle cx="${random.int(10, 78)}" cy="${random.int(10, 78)}" r="${random.int(18, 40)}" fill="${
        palette[3]
    }" fill-opacity="0.45"/><text x="44" y="56" font-family="sans-serif" font-size="34" font-weight="600" text-anchor="middle" fill="${foreground}">${initials}</text></svg>`;
    return toObjectUrl(svg);
}

export function bannerArt(seed) {
    const random = createRandom(seed);
    const palette = random.pick(PALETTES);
    const width = 1060;
    const height = 175;
    const waves = [];
    for (let i = 0; i < 4; i++) {
        const base = 40 + i * 35;
        waves.push(
            `<path d="M0 ${base} C ${width * 0.25} ${base - random.int(20, 60)}, ${width * 0.5} ${base + random.int(20, 60)}, ${width} ${base - random.int(0, 30)} L ${width} ${height} L 0 ${height} Z" fill="${palette[i + 1]}" fill-opacity="${(
                0.5
                + i * 0.1
            ).toFixed(1)}"/>`
        );
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><rect width="${width}" height="${height}" fill="${palette[0]}"/>${waves.join("")}</svg>`;
    return toObjectUrl(svg);
}
