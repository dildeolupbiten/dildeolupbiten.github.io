const xCase = document.getElementById("X_Case Group");
const nCase = document.getElementById("N_Case Group");
const xControl = document.getElementById("X_Control Group");
const nControl = document.getElementById("N_Control Group");

const xExpected = document.getElementById("X_Expected Group");
const nExpected = document.getElementById("N_Expected Group");
const pExpected = document.getElementById("P_Expected Group");
const varExpected = document.getElementById("Var_Expected Group");
const sdExpected = document.getElementById("SD_Expected Group");

const zScore = document.getElementById("Z-Score");
const cumulativeRisk = document.getElementById("Cumulative Risk");
const xEqualKOrLowerK = document.getElementById("P(X <= K)");
const xEqualK = document.getElementById("P(X = K)");
const xEqualKOrGreater = document.getElementById("P(X >= K)");
const cohensDEffect = document.getElementById("Cohen's D Effect");
const returnPeriod = document.getElementById("Return Period");
const significanceLevel = document.getElementById("Significance Level");
const status = document.getElementById("Status");

xCase.value = 50;
nCase.value = 100;
xControl.value = 500;
nControl.value = 1000;

significanceLevel.value = 0.05;
significanceLevel.step = 0.001;

function update() {
    const x_case = parseInt(xCase.value);
    const n_case = parseInt(nCase.value);
    const x_control = parseInt(xControl.value);
    const n_control = parseInt(nControl.value);
    const sdc = [-2.58, -1.96, -0.98, 1, 0.98, 1.96, 2.58];
    if (isNaN(x_case) || isNaN(n_case) || isNaN(x_control) || isNaN(n_control)) return;
    let map = {};
    for (const [x, n, id, index] of [[x_case, n_case, "Case", 0], [x_control, n_control, "Control", 1]]) {
        const p = x / n;
        const v = variance(n, p);
        const sd = stdev(n, p);
        map[id] = {"p": p, "v": v, "sd": sd};
        document.getElementById(`P_${id} Group`).innerHTML = `${Math.round(p * 100) / 100}`;
        document.getElementById(`Var_${id} Group`).innerHTML = `${Math.round(v * 100) / 100}`;
        document.getElementById(`SD_${id} Group`).innerHTML = `${Math.round(sd * 100) / 100}`;
        let count = 0;
        for (let key of Object.keys(confidence_intervals)) {
            document.getElementById(`${key}_${id} Group`).innerHTML = `${Math.round((x + sdc[count] * sd) * 100) / 100}`;
            count++;
        }
        const values = getValues(n, x, id === "Control" ? n_case : 0);
        chart.data.labels = values.map((_, index) => index);
        chart.data.datasets[index].data = values;
        chart.update();
    }
    const x_expected = Math.round(x_control * n_case / n_control * 100) / 100;
    const n_expected = n_case;
    xExpected.innerHTML = `${x_expected}`;
    nExpected.innerHTML = `${n_expected}`;
    pExpected.innerHTML = `${Math.round(x_expected / n_expected * 100) / 100}`;
    const sd_expected = map["Control"]["sd"] * n_case / n_control;
    sdExpected.innerHTML = `${Math.round(sd_expected * 100) / 100}`;
    varExpected.innerHTML = `${Math.round(Math.pow(sd_expected, 2) * 100) / 100}`;
    const p_control = x_control / n_control;
    zScore.innerHTML = `${Math.round(zscore(n_case, x_case, p_control, 0) * 100) / 100}`;
    cumulativeRisk.innerHTML = `${Math.round(100 * cdf(x_case, n_case * p_control, sd_expected) * 10000) / 10000} %`;
    xEqualKOrLowerK.innerHTML = `${Math.round(100 * pmf(n_case, x_case, p_control) * 10000) / 10000} %`;
    xEqualK.innerHTML = `${Math.round(100 * binom(n_case, x_case, p_control) * 10000) / 10000} %`;
    xEqualKOrGreater.innerHTML = `${Math.round(100 * (1 - pmf(n_case, x_case - 1, p_control)) * 10000) / 10000} %`;
    cohensDEffect.innerHTML = `${Math.round(cohensD(x_case, x_control, n_case, n_control) * 100) / 100}`;
    returnPeriod.innerHTML = `${Math.round(approxExpFreq(n_case, x_case, p_control) * 10000) / 10000} (Years)`;
    status.innerHTML = `${hasSignificance(n_case, x_case, p_control, parseFloat(significanceLevel.value))}`;
    let count = 0;
    for (const key of Object.keys(confidence_intervals)) {
        document.getElementById(`${key}_Expected Group`).innerHTML = `${Math.round((x_expected + sdc[count] * sd_expected) * 100) / 100}`;
        count++;
    }
}

[xCase, nCase, xControl, nControl, significanceLevel].forEach(input => input.addEventListener("input", update));

update();
