function combination(n, k) {
    return k ? n / k * combination(n - 1, k - 1) : 1;
}

function binom(n, k, p) {
    return combination(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
}

function binomValues(n, k) {
    const p = k / n;
    return [...Array(n + 1).keys()].map(i => binom(n, i, p));
}

function pmf(n, k, p) {
    return [...Array(k + 1).keys()].map(i => binom(n, i, p)).reduce((i, j) => (i + j))
}

function pdf(k, mu, sd) {
    const a = Math.exp(-.5 * Math.pow((k - mu) / sd, 2));
    const b = (sd * Math.sqrt(2 * Math.PI));
    return a / b;
}

function integral(f, a, b, n) {
    if (n % 2 === 1) {
        n += 1;
    }
    const h = (b - a) / n;
    let s = f(a) + f(b);
    for (let i = 1; i < n; i += 2) {
        s += 4 * f(a + i * h);
    }
    for (let i = 2; i < n - 1; i += 2) {
        s += 2 * f(a + i * h);
    }
    return (h / 3) * s;
}

function erf(x) {
    return (2 / Math.sqrt(Math.PI)) * integral((t) => Math.exp(-t * t), 0, x, 10000);
}

function cdf(k, mu, sd) {
    return .5 * (1 + erf((k - mu) / (sd * Math.sqrt(2))));
}

function linspace(start, stop, num) {
    const step = (stop - start) / (num - 1);
    let values = [...Array(num)]
    for (let i = 0; i < num; i++) {
        values[i] = start;
        start += step;
    }
    return values;
}

function pdfValues(x, mu, sd) {
    return x.map(val => pdf(val, mu, sd));
}

function variance(n, p) {
    return n * p * (1 - p);
}

function stdev(n, p) {
    return Math.sqrt(variance(n, p));
}

function zscore(n, k, p, use_p) {
    const sd = stdev(n, use_p ? p : k / n);
    return sd ? ((k - n * p) / sd) : 0;
}

function approxExpFreq(n, k, p) {
    if (k < 50) {
        k = n - k;
    }
    return 1 / (1 - erf(zscore(n, k, p, 1) / (Math.sqrt(2)))) / 365.2524;
}

function twoTailedPValue(n, k, p) {
    const mean = n * p;
    const diff = Math.abs(k - mean);
    const lower_bound = mean - diff;
    const upper_bound = mean + diff;
    let total = 0;
    for (let i = 0; i < n + 1; i++) {
        if (i <= lower_bound || i >= upper_bound) {
            total += binom(n, i, p);
        }
    }
    return total;
}

function hasSignificance(n, k, p, alpha) {
    // return Math.abs(erf(zscore(n, k, p) / Math.sqrt(2))) > (1 - alpha);
    return twoTailedPValue(n, k, p) < alpha;
}

function cohensD(x1, x2, n1, n2) {
    const v1 = variance(n1, x1 / n1);
    const x = x2 * n1 / n2;
    const v2 = Math.pow(n1 / n2 * Math.sqrt(variance(n2, x2 / n2)), 2)
    const div = Math.sqrt((v1 + v2) / 2);
    return isNaN(div) ? 0 : (x1 - x) / div;
}

function getValues(n, x, n_case) {
    let x_values;
    let y_values;
    const p = x / n;
    if (n_case && x >= 20) {
        const new_x = x * n_case / n;
        const sd = stdev(n, p) * n_case / n;
        x_values = linspace(new_x - 3 * sd, new_x + 3 * sd, 100);
        y_values = pdfValues(x_values, new_x, sd);
    } else {
        x_values = [...Array(n).keys()];
        y_values = binomValues(n, x, p);
    }
    return x_values.map((item, index) => ({ x: item, y: y_values[index] }));
}