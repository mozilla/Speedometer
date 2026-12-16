// Response actions are addressed to targets: list containers that register
// under the id the server uses (for example "comments" or
// "replies:<commentId>") and know how to append or replace their items.

const targets = new Map();

export function registerTarget(id, target) {
    if (typeof target.appendItems !== "function" || typeof target.reloadItems !== "function")
        throw new TypeError(`Target ${id} must implement appendItems() and reloadItems()`);
    targets.set(id, target);
}

export function unregisterTarget(id, target) {
    if (targets.get(id) === target)
        targets.delete(id);
}

export function getTarget(id) {
    return targets.get(id) ?? null;
}

export function applyActions(actions) {
    const applied = [];
    for (const action of actions ?? []) {
        const [kind] = Object.keys(action);
        const { target: targetId, items } = action[kind];
        const target = targets.get(targetId);
        if (!target)
            throw new Error(`No target ${targetId} for ${kind}`);
        switch (kind) {
            case "appendItems":
                target.appendItems(items);
                break;
            case "reloadItems":
                target.reloadItems(items);
                break;
            default:
                throw new Error(`Unknown action ${kind}`);
        }
        applied.push(targetId);
    }
    return applied;
}
