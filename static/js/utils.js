function removeChild(element) {
    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
}

function configCanvas() {
    const canvas = document.getElementById("canvas");
    canvas.parentElement.className += " my-4";
    canvas.style.backgroundColor = "white";
    canvas.className = "border border-dark;"
    canvas.hidden = true;
    return canvas;
}

function modifyTableDiv(table_div, hidden, height) {
    table_div.className = "container";
    table_div.style.height = `${height}px`;
    table_div.style.overflowY = "auto";
    table_div.hidden = hidden;
    document.body.append(table_div);
}

function indexOfMax(array) {
    return array.indexOf([...array].sort((a, b) => b - a)[0]);
}

function uniform(a, b) {
    return Math.random() * (Math.floor(2 * Math.random()) ? a : b)
}
