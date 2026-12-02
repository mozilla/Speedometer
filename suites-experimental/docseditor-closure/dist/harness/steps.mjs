// The user journeys. Every step is synchronous, as the reference's are: the editor handles each
// key or click in its event handler (model, layout, canvas painting, toolbar and outline updates),
// and the save serialization runs in a microtask right after. Input reaches the editor the way a
// user's does: key events on the hidden text-input element, mouse events on the menus and the
// outline, input events in the find bar and a paste event with HTML on the clipboard.

const TYPED_SENTENCE = "Quarterly planning notes for the rendering team";
const FIND_QUERY = "stor";
const FAR_HEADING_INDEX = 14;

const KEY_CODES = { Enter: 13, Backspace: 8, ArrowLeft: 37, ArrowRight: 39, ArrowUp: 38, ArrowDown: 40, Home: 36, End: 35, Escape: 27, Delete: 46 };

function inputFrame() {
    return document.querySelector(".docs-texteventtarget-iframe");
}

function inputTarget() {
    return inputFrame().contentDocument.querySelector("[contenteditable]");
}

// Shortcuts use the platform's modifier, as a user's do: Cmd on macOS, Ctrl elsewhere.
const MAC = /Mac|iPhone|iPad/.test(navigator.platform);

function key(name, { mod = false, shift = false, alt = false, keyCode } = {}) {
    const target = inputTarget();
    const view = inputFrame().contentWindow;
    const code = keyCode ?? (name.length === 1 ? name.toUpperCase().charCodeAt(0) : KEY_CODES[name]);
    const init = { key: name, keyCode: code, which: code, bubbles: true, cancelable: true, metaKey: mod && MAC, ctrlKey: mod && !MAC, shiftKey: shift, altKey: alt };
    target.dispatchEvent(new view.KeyboardEvent("keydown", init));
    const printable = name.length === 1 && !mod;
    if (printable || name === "Enter") {
        const charCode = printable ? name.charCodeAt(0) : 13;
        target.dispatchEvent(new view.KeyboardEvent("keypress", { ...init, keyCode: charCode, which: charCode, charCode }));
    }
    target.dispatchEvent(new view.KeyboardEvent("keyup", init));
}

function type(text) {
    for (const character of text) {
        key(character);
    }
}

function click(element) {
    const box = element.getBoundingClientRect();
    const init = { bubbles: true, cancelable: true, clientX: box.x + 5, clientY: box.y + 5, button: 0, view: window };
    for (const name of ["mouseover", "mousedown", "mouseup", "click"]) {
        element.dispatchEvent(new MouseEvent(name, init));
    }
}

function outlineItems() {
    return [...document.querySelectorAll("#docs-outline .navigation-item")];
}

function outlineItem(text) {
    const item = outlineItems().find((element) => element.textContent === text);
    if (!item) {
        throw new Error(`no outline entry "${text}"`);
    }
    return item;
}

function findInput() {
    const input = document.querySelector(".docs-findbar-input");
    if (!input) {
        throw new Error("the find bar didn't open");
    }
    return input;
}

function pasteHtml() {
    let html = "<meta charset=\"utf-8\"><h2>Pasted section</h2>";
    for (let i = 0; i < 6; i++) {
        html += `<p>Paragraph ${i} with <b>bold</b>, <i>italic</i> and a <a href="https://example.com/${i}">link</a>, followed by enough plain words to wrap onto a second line of the page in the editor view.</p>`;
    }
    return html + "<ul><li>first item</li><li>second item</li><li>third item</li></ul>";
}

export const steps = [
    {
        name: "OpenDocument",
        run() {
            window.docsApp.open();
        },
    },
    {
        name: "TypeSentence",
        run() {
            click(outlineItem("Next agenda"));
            key("End");
            key("Enter");
            type(TYPED_SENTENCE);
        },
    },
    {
        name: "FormatLine",
        run() {
            key("Home", { shift: true });
            key("b", { mod: true });
            key("i", { mod: true });
            key("2", { mod: true, alt: true, keyCode: 50 });
            key("0", { mod: true, alt: true, keyCode: 48 });
            key("8", { mod: true, shift: true, keyCode: 56 });
        },
    },
    {
        name: "UndoRedo",
        run() {
            key("z", { mod: true });
            key("z", { mod: true });
            key("z", { mod: true, shift: true });
        },
    },
    {
        name: "DeleteBackward",
        run() {
            key("End");
            for (let i = 0; i < 8; i++) {
                key("Backspace");
            }
        },
    },
    {
        name: "OpenFormatMenu",
        run() {
            const title = document.getElementById("docs-format-menu");
            click(title);
            click(title);
        },
    },
    {
        name: "FindInDocument",
        run() {
            key("f", { mod: true });
            const input = findInput();
            for (const character of FIND_QUERY) {
                input.value += character;
                input.dispatchEvent(new InputEvent("input", { bubbles: true, data: character, inputType: "insertText" }));
            }
            for (let i = 0; i < 3; i++) {
                input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", keyCode: 13, which: 13, bubbles: true, cancelable: true }));
            }
            input.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", keyCode: 27, which: 27, bubbles: true, cancelable: true }));
        },
    },
    {
        name: "JumpToHeading",
        run() {
            const items = outlineItems();
            click(items[Math.min(FAR_HEADING_INDEX, items.length - 1)]);
            click(outlineItem("Next agenda"));
        },
    },
    {
        name: "ReflowDocument",
        run() {
            key("a", { mod: true });
            key(".", { mod: true, shift: true, keyCode: 190 });
            key("z", { mod: true });
        },
    },
    {
        name: "PasteRichText",
        run() {
            click(outlineItem("Next agenda"));
            key("End");
            key("Enter");
            // Synthetic paste events carry no clipboard data in every browser, so the step does
            // what the browser's default action does: the HTML lands in the input element, from
            // where the editor reads it.
            const view = inputFrame().contentWindow;
            const target = inputTarget();
            if (target.dispatchEvent(new view.ClipboardEvent("paste", { bubbles: true, cancelable: true }))) {
                target.innerHTML = pasteHtml();
            }
        },
    },
];
