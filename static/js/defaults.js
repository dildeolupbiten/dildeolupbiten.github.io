class Img {
    constructor() {
        this.init();
    }
    init() {
        const div = document.createElement("div");
        div.className = "text-center";
        const img = document.createElement("img");
        img.src = "static/img/cover.png";
        img.alt = "cover.png";
        img.id = "img";
        img.className = "rounded";
        img.style.margin = "50px auto 0 auto";
        img.style.border = "5px solid #000";
        div.append(img);
        document.body.append(div);
    }
}

new Img();