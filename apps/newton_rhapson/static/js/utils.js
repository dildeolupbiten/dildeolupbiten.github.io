function dfBackward(f, x, dx, nth) {
    return (nth > 0) ? (dfBackward(f, x + dx, dx, nth - 1) - dfBackward(f, x, dx, nth - 1)) / dx : f(x);
}

function dfCentral(f, x, dx, nth) {
    return (nth > 0) ? (dfCentral(f, x + dx, dx, nth - 1) - dfCentral(f, x - dx, dx, nth - 1)) / (2 * dx) : f(x);
}

function dfForward(f, x, dx, nth) {
    return (nth > 0) ? (dfForward(f, x, dx, nth - 1) - dfForward(f, x - dx, dx, nth - 1)) / dx : f(x);
}

function slope(x1, y1, x2, y2) {
    if (x1 === x2) {
        return (_) => { return y1; };
    }
    const m = (y2 - y1) / (x2 - x1);
    return (x) => { return m * (x - x1) + y1; };
}

function newtonRhapson(f, x, dx, df, max_iter) {
    let values = [];
    for (let i = 0; i < max_iter; i++) {
        let x1 = x;
        let y1 = f(x);
        x = x - y1 / df(f, x, dx, 1);
        let x2 = x;
        let y2 = f(x);
        if (Math.abs(y2) < dx) {
            break;
        }
        values.push([x1, y1, x2, 0, slope(x1, y1, x2, 0)]);
    }
    return values;
}

function xyPair(start, end, num, f) {
    let pair = [];
    const step = (end - start) / (num - 1);
    for (let i = 0; i < num; i++) {
        pair.push({"x": start, "y": f(start)})
        start += step;
    }
    return pair;
}

function xyValues(values) {
    let xy_tangents = [];
    let x_axis = [];
    let y_axis = [];
    for (let [x1, y1, x2, _, func] of values) {
        xy_tangents.push(xyPair(x1, x2, 100, func));
        x_axis.push([{"x": 0, "y": y1}, {"x": x1, "y": y1}]);
        y_axis.push([{"x": x1, "y": 0}, {"x": x1, "y": y1}]);
    }
    return [xy_tangents, x_axis, y_axis];
}

function createDataset(data, color, dashed) {
    let dataset = {
        data: data,
        borderColor: color,
        borderWidth: 2,
        fill: false,
        pointRadius: 0
    };
    if (dashed) {
        dataset["borderDash"] = [5, 5];
    }
    return dataset;
}

function isSafeExpression(expr) {
    return /^[0-9+\-*/().x\s]+$/.test(expr);
}