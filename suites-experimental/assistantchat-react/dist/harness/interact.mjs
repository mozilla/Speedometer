// Input helpers that act on the page frame's real controls with events from
// the frame's own realm.
export function find(root, selector) {
    const element = root.querySelector(selector);
    if (!element)
        throw new Error(`Missing element: ${selector}`);
    return element;
}

export function focusEditor(editor) {
    const doc = editor.ownerDocument;
    const win = doc.defaultView;
    editor.focus();
    const selection = win.getSelection();
    const range = doc.createRange();
    range.selectNodeContents(editor);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
    // An unfocused frame doesn't fire focus events.
    if (doc.activeElement !== editor || !doc.hasFocus())
        editor.dispatchEvent(new win.FocusEvent("focus"));
}

// One keystroke: keydown, the editing command that inserts the character
// (beforeinput, the DOM change, input), keyup.
export function typeCharacter(editor, character) {
    const doc = editor.ownerDocument;
    const win = doc.defaultView;
    const init = { key: character, code: `Key${character.toUpperCase()}`, bubbles: true, cancelable: true };
    editor.dispatchEvent(new win.KeyboardEvent("keydown", init));
    doc.execCommand("insertText", false, character);
    editor.dispatchEvent(new win.KeyboardEvent("keyup", init));
}

export function pressEnter(editor) {
    const win = editor.ownerDocument.defaultView;
    const init = { key: "Enter", code: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true };
    editor.dispatchEvent(new win.KeyboardEvent("keydown", init));
    editor.dispatchEvent(new win.KeyboardEvent("keyup", init));
}
