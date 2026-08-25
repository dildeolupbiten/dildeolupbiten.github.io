class Progress {
    constructor(parent) {
        this.init(parent);
    }
    init(parent) {
        const div = document.createElement("div");
        div.className = "d-flex justify-content-center mt-4";
        const inner_div = document.createElement("div");
        inner_div.className = "progress w-25 text-center text-dark";
        const progress_div = document.createElement("div");
        progress_div.id = "pbar";
        progress_div.className = "progress-bar bg-success";
        progress_div.role = "progressbar";
        progress_div.style.width = "0%";
        progress_div.setAttribute("aria-valuenow", "0");
        progress_div.setAttribute("aria-valuemin", "0");
        progress_div.setAttribute("aria-valuemax", "100");
        inner_div.append(progress_div);
        div.append(inner_div);
        parent.append(div);
    }
}
