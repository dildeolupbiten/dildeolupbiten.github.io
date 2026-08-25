const fx = document.getElementById("f(x)");
const x = document.getElementById("x");
const dx = document.getElementById("dx");
const df = document.getElementById("df");
const start = document.getElementById("Start");
const end = document.getElementById("End");
const X = document.getElementById("X");
const Y = document.getElementById("Y");

fx.value = "x**2-x-1";
x.value = 1;
dx.value = 1e-15;
dx.step = 1e-15;
start.value = -1;
end.value = 2;

const diff = {
    "Backward": dfBackward,
    "Central": dfCentral,
    "Forward": dfForward
};

function update() {
    let error = false;
    for (const input of [fx, x, dx, start, end]) {
        if (!input.value) {
            error = true;
        }
    }
    if (error) {
        return;
    }
    let f;
    try {
        if (!isSafeExpression(fx.value)) {
            console.error("Error: Syntax Error!");
        } else {
            f = new Function("x", `return ${fx.value};`);
        }
    } catch (error) {
        return;
    }
    const x_value = parseFloat(x.value);
    const dx_value = parseFloat(dx.value);
    const start_value = parseFloat(start.value);
    const end_value = parseFloat(end.value);
    const df_value = diff[df.value];
    const xy = xyPair(start_value, end_value, 100, f);
    const x_values = xy.map(i => (i.x));
    const y_values = xy.map(i => (i.y));
    const datasets = [createDataset(xy, "blue", false)];
    const [xy_tangents, x_axis, y_axis] = xyValues(newtonRhapson(f, x_value, dx_value, df_value, 100));
    removeChild(X);
    removeChild(Y);
    for (let i = 0; i < xy_tangents.length; i++) {
        const xDiv = document.createElement("div");
        const yDiv = document.createElement("div");
        xDiv.innerHTML = x_axis[i][1].x;
        yDiv.innerHTML = y_axis[i][1].y;
        datasets.push(createDataset(xy_tangents[i], "red", false));
        datasets.push(createDataset(x_axis[i], "grey", true));
        datasets.push(createDataset(y_axis[i], "grey", true));
        X.append(xDiv);
        Y.append(yDiv);
    }
    chart.options.scales.xAxes[0].ticks.min = Math.min(...x_values);
    chart.options.scales.xAxes[0].ticks.max = Math.max(...x_values);
    chart.options.scales.yAxes[0].ticks.min = Math.min(...y_values);
    chart.options.scales.yAxes[0].ticks.max = Math.max(...y_values);
    chart.options.legend.display = false
    chart.data.datasets = datasets;
    chart.update();
}

[fx, x, dx, df, start, end].forEach(input => input.addEventListener("input", update));

update();
