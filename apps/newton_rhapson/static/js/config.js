new Table(document.body, [], ["f(x)", "x", "dx"], [], true);
new Table(document.body, [], ["df", "Start", "End"], [], false);
new Table(document.body, [], ["X", "Y"], ["X", "Y"], false);

document.getElementById("f(x)").type = "text";

const select = document.createElement("select");
select.id = "df";
select.className = "form-control";
["Backward", "Central", "Forward"].forEach(i => {
    const option = document.createElement("option");
    option.innerHTML = i;
    select.append(option);
});
document.getElementById("df").replaceWith(select);

X.style.overflow = "auto";
X.style.height = "300px";
Y.style.overflow = "auto";
Y.style.height = "300px";

let is_syncing = false;

X.addEventListener("scroll", () => {
    if (!is_syncing) {
        is_syncing = true;
        Y.scrollTop = X.scrollTop;
    }
    is_syncing = false;
});

Y.addEventListener("scroll", () => {
    if (!is_syncing) {
        is_syncing = true;
        X.scrollTop = Y.scrollTop;
    }
    is_syncing = false;
});

const canvas = new Canvas(document.body).element;
canvas.className = "container";
const chart = createChart();
