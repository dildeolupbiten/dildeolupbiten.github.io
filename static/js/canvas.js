class Canvas {
    constructor(parent) {
        this.element = this.init(parent);
    }
    init(parent) {
        const div = document.createElement("div");
        div.className = "d-flex justify-content-center";
        const canvas = document.createElement("canvas");
        canvas.id = "canvas";
        div.append(canvas);
        parent.append(div);
        return div;
    }
}