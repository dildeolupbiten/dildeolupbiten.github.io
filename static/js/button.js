class Button {
    constructor(parent, texts) {
        this.init(parent, texts);
    }
    init(parent, texts) {
        const div = document.createElement("div");
        div.className = "container text-center";
        texts.forEach(text => {
            const btn = document.createElement("button");
            btn.id = text;
            btn.innerHTML = text;
            btn.className = "btn btn-dark mx-2";
            btn.style.width = "100px";
            div.append(btn);
        });
        parent.append(div);
    }
}