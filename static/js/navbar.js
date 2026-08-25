class Navbar {
    constructor(href) {
        this.init(href);
    }
    init(href) {
        const div = document.createElement("div");
        div.id = "navbar";
        div.className = "navbar fixed-top navbar-light bg-white justify-content-start p-2";
        const button = document.createElement("button");
        button.className = "navbar-toggler";
        button.type = "button";
        button.setAttribute("data-bs-toggle", "offcanvas");
        button.setAttribute("data-bs-target", "#offcanvasExample");
        button.setAttribute("aria-controls", "offcanvasExample");
        const span = document.createElement("span");
        span.className = "navbar-toggler-icon";
        const a = document.createElement("a");
        a.className = "navbar-toggler";
        a.href = href;
        a.innerHTML = "dildeolupbiten";
        button.append(span);
        div.append(button, a);
        document.body.append(div);
    }
}

class OffCanvas {
    constructor(href) {
        this.init(href);
    }
    init(href) {
        const div = document.createElement("div");
        div.id = "offcanvasExample";
        div.className = "offcanvas offcanvas-start";
        div.tabIndex = -2;
        div.setAttribute("aria-labelledby", "offcanvasExampleLabel");
        const header = document.createElement("div");
        header.className = "offcanvas-header navbar navbar-light bg-white justify-content-start p-2";
        const button = document.createElement("button");
        button.type = "button";
        button.className = "navbar-toggler";
        button.setAttribute("data-bs-dismiss", "offcanvas");
        button.setAttribute("aria-label", "Close");
        const span = document.createElement("span");
        span.className = "navbar-toggler-icon";
        const a = document.createElement("a");
        a.className = "navbar-toggler";
        a.href = href;
        a.innerHTML = "dildeolupbiten";
        const body = document.createElement("div");
        body.id = "offcanvas-body";
        body.className = "offcanvas-body navbar-light bg-white";
        button.append(span);
        header.append(button, a);
        div.append(header, body);
        document.body.append(div);
    }
}

class Dropdown {
    constructor(entries) {
        this.dropdown = this.init();
        this.addEntries(entries, this.dropdown);
    }
    init() {
        const dropdown = document.createElement("div");
        dropdown.style.display = "flex";
        dropdown.style.flexDirection = "column";
        document.getElementById("offcanvas-body").appendChild(dropdown);
        return dropdown;
    }
    addEntries(entries, parent) {
        let target = null;
        entries.forEach((entry) => {
            const div = document.createElement("div");
            div.className = "div";
            div.style.height = "50px";
            const left = document.createElement("div");
            left.className = "left";
            const right = document.createElement("div");
            right.className = "right";
            let btn = null;
            if (!entry.children) {
                btn = document.createElement("a");
                btn.href = entry.href;
            } else {
                btn = document.createElement("btn");
            }
            if (parent === this.dropdown) {
                left.className = "w-25";
                right.className = "w-75";
            } else {
                left.className = "w-75";
            }
            left.style.display = "inline-block";
            btn.innerHTML = entry.innerHTML;
            btn.className = "menu-link navbar-toggler nav-link nav-item";
            left.appendChild(btn);
            div.appendChild(left);
            if (entry.children) {
                btn.right = right;
                div.style.position = "relative";
                right.style.position = "absolute";
                right.style.display = "none";
                right.style.zIndex = "2";
                btn.onclick = function(e) {
                    if (!target) {
                        target = e.target;
                    }
                    if (target !== e.target) {
                        target.right.style.display = "none";
                        target = e.target;
                    }
                    if (target.right.style.display === "inline-block") {
                        target.right.style.display = "none";
                    } else {
                        target.right.style.display = "inline-block";
                    }
                };
                this.addEntries(entry.children, right);
                div.appendChild(right);
            }
            parent.appendChild(div);
            return div;
        });
    }
}

function initNavbar(href, entries) {
    new Navbar(href);
    new OffCanvas(href);
    new Dropdown(entries);
}