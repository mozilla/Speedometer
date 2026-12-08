export function formatSliderValue(value) {
    const text = Number(value.toFixed(2)).toString();
    return text === "-0" ? "0" : text;
}
