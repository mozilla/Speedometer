// The benchmark steps, the journey of the reference profiles: reload a short
// conversation, type a follow-up, send it, receive the reply. Each step drives
// the page frame's real controls and resolves once the page is idle. Steps
// with ignoreResult run but are left out of the results: only sending and the
// reply are scored, so that the score follows the interaction's jank rather
// than the much longer load.
import { find, focusEditor, pressEnter, typeCharacter } from "./interact.mjs";

export function createSteps() {
    return [
        {
            name: "PrepareConversation",
            ignoreResult: true,
            async run(h) {
                await h.load();
            },
        },
        {
            name: "LoadConversation",
            ignoreResult: true,
            async run(h) {
                await h.start();
            },
        },
        {
            name: "TypeFollowUp",
            ignoreResult: true,
            async run(h) {
                const editor = find(h.document, "#prompt-textarea.ProseMirror");
                focusEditor(editor);
                await h.settle();
                for (const character of h.journey.followUp) {
                    typeCharacter(editor, character);
                    await h.settle();
                }
            },
        },
        {
            name: "SendMessage",
            async run(h) {
                h.holdStreams = true;
                const open = h.nextSignal("stream-open");
                pressEnter(find(h.document, "#prompt-textarea.ProseMirror"));
                await open;
                await h.settle({ ignorePending: true });
            },
        },
        {
            name: "StreamReply",
            async run(h) {
                const complete = h.nextSignal("reply-complete");
                h.holdStreams = false;
                h.releaseStream();
                await complete;
                await h.settle();
            },
        },
    ];
}
