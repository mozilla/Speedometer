// A small protocol-buffers style encoder. Large sites send their client logs
// as binary messages built in JavaScript; the log batches here are encoded the
// same way: varints, zigzag integers, length-delimited strings and nested
// messages, described by field schemas.

const WIRE_VARINT = 0;
const WIRE_FIXED64 = 1;
const WIRE_LENGTH_DELIMITED = 2;
const WIRE_FIXED32 = 5;

export class ProtoWriter {
    #buffer = new Uint8Array(256);
    #length = 0;

    get length() {
        return this.#length;
    }

    #ensure(extra) {
        if (this.#length + extra <= this.#buffer.length)
            return;
        let capacity = this.#buffer.length * 2;
        while (capacity < this.#length + extra)
            capacity *= 2;
        const next = new Uint8Array(capacity);
        next.set(this.#buffer.subarray(0, this.#length));
        this.#buffer = next;
    }

    byte(value) {
        this.#ensure(1);
        this.#buffer[this.#length++] = value;
    }

    varint(value) {
        let remaining = value >>> 0;
        let high = Math.floor(value / 4294967296);
        this.#ensure(10);
        while (high > 0 || remaining > 0x7f) {
            this.#buffer[this.#length++] = (remaining & 0x7f) | 0x80;
            remaining = (remaining >>> 7) | ((high & 0x7f) << 25);
            high >>>= 7;
        }
        this.#buffer[this.#length++] = remaining;
    }

    zigzag(value) {
        this.varint(value >= 0 ? value * 2 : -value * 2 - 1);
    }

    fixed32(value) {
        this.#ensure(4);
        const buffer = this.#buffer;
        buffer[this.#length++] = value & 0xff;
        buffer[this.#length++] = (value >>> 8) & 0xff;
        buffer[this.#length++] = (value >>> 16) & 0xff;
        buffer[this.#length++] = (value >>> 24) & 0xff;
    }

    double(value) {
        this.#ensure(8);
        new DataView(this.#buffer.buffer).setFloat64(this.#length, value, true);
        this.#length += 8;
    }

    tag(field, wireType) {
        this.varint((field << 3) | wireType);
    }

    // UTF-8 encodes in place, which avoids a temporary array per string.
    string(text) {
        const start = this.#length;
        this.#ensure(text.length * 3 + 5);
        let byteLength = 0;
        for (let i = 0; i < text.length; i++) {
            const code = text.charCodeAt(i);
            if (code < 0x80) {
                byteLength += 1;
            } else if (code < 0x800) {
                byteLength += 2;
            } else if (code >= 0xd800 && code <= 0xdbff) {
                byteLength += 4;
                i++;
            } else {
                byteLength += 3;
            }
        }
        this.varint(byteLength);
        const buffer = this.#buffer;
        for (let i = 0; i < text.length; i++) {
            let code = text.charCodeAt(i);
            if (code < 0x80) {
                buffer[this.#length++] = code;
            } else if (code < 0x800) {
                buffer[this.#length++] = 0xc0 | (code >> 6);
                buffer[this.#length++] = 0x80 | (code & 0x3f);
            } else if (code >= 0xd800 && code <= 0xdbff) {
                code = 0x10000 + ((code - 0xd800) << 10) + (text.charCodeAt(++i) - 0xdc00);
                buffer[this.#length++] = 0xf0 | (code >> 18);
                buffer[this.#length++] = 0x80 | ((code >> 12) & 0x3f);
                buffer[this.#length++] = 0x80 | ((code >> 6) & 0x3f);
                buffer[this.#length++] = 0x80 | (code & 0x3f);
            } else {
                buffer[this.#length++] = 0xe0 | (code >> 12);
                buffer[this.#length++] = 0x80 | ((code >> 6) & 0x3f);
                buffer[this.#length++] = 0x80 | (code & 0x3f);
            }
        }
        return this.#length - start;
    }

    bytes(data) {
        this.varint(data.length);
        this.#ensure(data.length);
        this.#buffer.set(data, this.#length);
        this.#length += data.length;
    }

    finish() {
        return this.#buffer.slice(0, this.#length);
    }
}

// A schema maps field names to [number, type], where type is "uint",
// "sint", "bool", "string", "double", "fixed32", a nested schema, or an
// array of one of those for repeated fields.
export function encodeMessage(schema, message, writer = new ProtoWriter()) {
    for (const name in schema) {
        const value = message[name];
        if (value === undefined || value === null)
            continue;
        const [field, type] = schema[name];
        if (Array.isArray(type)) {
            for (const entry of value)
                encodeField(writer, field, type[0], entry);
        } else {
            encodeField(writer, field, type, value);
        }

    }
    return writer;
}

function encodeField(writer, field, type, value) {
    switch (type) {
        case "uint":
            writer.tag(field, WIRE_VARINT);
            writer.varint(value);
            break;
        case "sint":
            writer.tag(field, WIRE_VARINT);
            writer.zigzag(value);
            break;
        case "bool":
            writer.tag(field, WIRE_VARINT);
            writer.byte(value ? 1 : 0);
            break;
        case "string":
            writer.tag(field, WIRE_LENGTH_DELIMITED);
            writer.string(String(value));
            break;
        case "double":
            writer.tag(field, WIRE_FIXED64);
            writer.double(value);
            break;
        case "fixed32":
            writer.tag(field, WIRE_FIXED32);
            writer.fixed32(value);
            break;
        default: {
            if (typeof type !== "object")
                throw new Error(`Unknown field type ${type}`);
            writer.tag(field, WIRE_LENGTH_DELIMITED);
            writer.bytes(encodeMessage(type, value).finish());
        }
    }
}

const BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

// URL-safe base64 without padding, as used for binary payloads in URLs and
// form bodies.
export function toBase64Url(bytes) {
    let output = "";
    let i = 0;
    for (; i + 2 < bytes.length; i += 3) {
        const chunk = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
        output += BASE64_ALPHABET[chunk >> 18] + BASE64_ALPHABET[(chunk >> 12) & 63] + BASE64_ALPHABET[(chunk >> 6) & 63] + BASE64_ALPHABET[chunk & 63];
    }
    const rest = bytes.length - i;
    if (rest === 1) {
        const chunk = bytes[i] << 16;
        output += BASE64_ALPHABET[chunk >> 18] + BASE64_ALPHABET[(chunk >> 12) & 63];
    } else if (rest === 2) {
        const chunk = (bytes[i] << 16) | (bytes[i + 1] << 8);
        output += BASE64_ALPHABET[chunk >> 18] + BASE64_ALPHABET[(chunk >> 12) & 63] + BASE64_ALPHABET[(chunk >> 6) & 63];
    }
    return output;
}
