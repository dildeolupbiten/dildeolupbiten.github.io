const confidence_intervals = {
    "mean - 3SD": "#FF6666",
    "mean - 2SD": "#FFB266",
    "mean - 1SD": "#FFFF66",
    "mean": "#B2FF66",
    "mean + 1SD": "#FFFF66",
    "mean + 2SD": "#FFB266",
    "mean + 3SD": "#FF6666"
};
const rows = ["X", "N", "P", "Var", "SD", ...Object.keys(confidence_intervals)];
const cols = ["Case Group", "Expected Group", "Control Group"];
const ignore = [
    ...rows.map(row => `${row}_Expected Group`),
    ...rows.slice(2).map(row => `${row}_Case Group`),
    ...rows.slice(2).map(row => `${row}_Control Group`)
];
const others = ["Z-Score", "Cohen's D Effect", "Cumulative Risk", "P(X <= K)", "P(X = K)", "P(X >= K)", "Return Period"];

new Table(document.body, rows, cols, ignore, true);

for (let [key, value] of Object.entries(confidence_intervals)) {
    const header = document.getElementById(`header_${key}`);
    header.className = "text-center";
    header.style.background = value;
}

new Table(document.body, others, [], others, false);
new Table(document.body, [], ["Significance Level", "Status"], ["Status"], false);

const canvas = new Canvas(document.body).element;
canvas.className = "container";
const chart = createChart();