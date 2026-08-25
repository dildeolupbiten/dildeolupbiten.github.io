const uploadCSVFile = document.getElementById("Upload CSV File");
const encodeButton = document.getElementById("Encode");
const trainButton = document.getElementById("Train");
const exportButton = document.getElementById("Export");
const success = document.getElementById("Success");
const testSizeInput = document.getElementById("Test Size");

encodeButton.hidden = true;
trainButton.hidden = true;
exportButton.hidden = true;

trainButton.className += " mx-2";
exportButton.className += " mx-2";

function getColValues(data, col) {
    let result = [];
    for (let i = 0; i < data.length; i++) {
        result.push({
            x: i + 1,
            y: parseFloat(data[i][col])
        });
    }
    return result;
}

function newDatasets(y_pred, y_test, cols, columns) {
    let datasets = [];
    const prompts = ["Pred: ", "Test: "];
    const data = [y_pred, y_test];
    const colors = ["red", "green", "blue", "yellow", "magenta", "orange", "cyan", "grey"];
    let c = 0;
    for (let col = 0; col < cols.length; col++) {
        for (let i = 0; i < 2; i++) {
            datasets.push({
                label: prompts[i] + columns[cols[col]],
                data: getColValues(data[i], col),
                fill: false,
                borderColor: colors[c]
            });
            c++;
            c %= colors.length;
        }
    }
    return datasets;
}

function editData(y_pred, y_test, columns, cols) {
    let data = [];
    let sub = [];
    for (const col of cols) {
        sub.push(columns[col] + "_Pred");
        sub.push(columns[col] + "_Test");
    }
    data.push(sub);
    for (let i = 0; i < y_pred.length; i++) {
        sub = [];
        for (let j = 0; j < y_pred[0].length; j++) {
            sub.push(y_pred[i][j]);
            sub.push(y_test[i][j]);
        }
        data.push(sub);
    }
    return data;
}

function sum(y_pred, y_test) {
    let total = 0;
    for (let j = 0; j < y_pred[0].length; j++) {
        let s = 0;
        for (let i = 0; i < y_pred.length; i++) {
            if (y_pred[i][j] < y_test[i][j]) {
                s += y_pred[i][j] / y_test[i][j];
            } else {
                s += 1 - (y_pred[i][j] / y_test[i][j] - 1);
            }
        }
        total += s / y_pred.length;
    }
    return `${Math.round(total / y_pred[0].length * 100 * 100) / 100} %`;
}

function resetTable(table, cols) {
    removeChild(table.table);
    table.initCells([], cols, cols);
    table.table.removeChild(table.table.children[1]);
}

function addXYTable(columns) {
    resetTable(xyTable, xy_cols);
    columns.forEach(col => {
        xyTable.initCells([], [col, `check_${col}`], [col], true);
        const element = document.getElementById(`check_${col}`);
        element.className = "form-check-input border";
        element.type = "checkbox";
        element.innerHTML = "";
    });
}

function trainTestTable(data, columns) {
    addXYTable(columns);
    trainButton.addEventListener("click", () => {
        let cols = []
        columns.forEach((col) => {
            if (document.getElementById("check_" + col).checked) {
                cols.push(columns.indexOf(col));
            }
        });
        const test_size = document.getElementById("Test Size").value;
        if (cols.length > 0 && test_size > 0) {
            const splitted = testTrainSplit(data, cols, test_size/data.length);
            const [x_train, x_test, y_train, y_test] = splitted;
            const beta = linearRegression(x_train, y_train, 1);
            let y_pred = predict(x_test, beta, 1);
            success.innerHTML = `${sum(y_pred, y_test)}`;
            chart.data.labels = [...Array(y_pred.length).keys()];
            chart.data.datasets = newDatasets(y_pred, y_test, cols, columns);
            chart.update();
            exportButton.hidden = false;
            exportButton.addEventListener("click", () => {
                downloadCSV(editData(y_pred, y_test, columns, cols));
                const modified_beta = [["Beta"], ...beta];
                downloadCSV(modified_beta, "beta.csv");
            });
        } else {
            if (!cols.length) {
                alert("Select at least one column to be predicted!");
                return;
            }
            if (!test_size) {
                alert("Define the test size!");
            }
        }
    });
}

function addDataTable(data, columns) {
    removeChild(dataTable.table);
    dataTable.initCells([], columns, columns);
    dataTable.table.removeChild(dataTable.table.children[1]);
    data.forEach(row => {
        dataTable.initCells([], row, row, true);
    });
}

function addEncodeTable(toBeEncoded) {
    removeChild(encodeTable.table);
    encodeTable.initCells([], encode_cols, encode_cols);
    encodeTable.table.removeChild(encodeTable.table.children[1]);
    toBeEncoded.forEach(i => {
        const values = [i, "le_" + i, "ohe_" + i];
        encodeTable.initCells([], values, [i], true);
        const le = document.getElementById("le_" + i);
        const ohe = document.getElementById("ohe_" + i);
        [le, ohe].forEach(j => {
            j.innerHTML = "";
            j.className = "form-check-input border";
            j.type = "checkbox";
        });
        le.onclick = () => {
            if (ohe.checked) {
                ohe.checked = false;
            }
        };
        ohe.onclick = () => {
            if (le.checked) {
                le.checked = false;
            }
        };
    });
}

function updateValues(text) {
    let [columns, data, toBeEncoded] = parseCSV(text);
    dataTableDiv.hidden = false;
    xyTableDiv.hidden = true;
    ttTable.table.hidden = true;
    trainButton.hidden = true;
    exportButton.hidden = true;
    canvas.hidden = true;
    success.innerHTML = "";
    testSizeInput.value = "";
    resetTable(xyTable, xy_cols);
    addDataTable(data, columns);
    if (toBeEncoded.length) {
        addEncodeTable(toBeEncoded);
        encodeTableDiv.hidden = false;
        encodeButton.hidden = false;
        encodeButton.addEventListener("click", () => {
            let total = 0;
            const save = data.map(i => (i));
            toBeEncoded.forEach((i) => {
                const le = document.getElementById("le_" + i);
                const ohe = document.getElementById("ohe_" + i);
                if (le.checked) {
                    labelEncoder(data, columns.indexOf(i));
                    total++;
                }
                if (ohe.checked) {
                    columns = oneHotEncoder(data, columns.indexOf(i), columns);
                    total++;
                }
            });
            if (total !== toBeEncoded.length) {
                data = save.map(i => (i));
                alert("Check the columns that need to be encoded!");
                return;
            }
            addDataTable(data, columns);
            encodeTableDiv.hidden = true;
            encodeButton.hidden = true;
            xyTableDiv.hidden = false;
            ttTable.table.hidden = false;
            trainButton.hidden = false;
            canvas.hidden = false;
            trainTestTable(data, columns);
        });
    } else {
        xyTableDiv.hidden = false;
        ttTable.table.hidden = false;
        trainButton.hidden = false;
        canvas.hidden = false;
        trainTestTable(data, columns);
    }
}

uploadCSVFile.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            chart.data.labels = [];
            chart.data.datasets = [];
            chart.update();
            updateValues(e.target.result);
        };
        reader.readAsText(file);
    }
});

async function upLoadSampleData() {
    const url = "https://raw.githubusercontent.com/dildeolupbiten/dildeolupbiten.github.io/refs/heads/main/apps/linear_regression/static/csv/sample.csv"
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const text = await response.text();
        updateValues(text);
        document.getElementById("le_Date").checked = true;
        document.getElementById("le_Time").checked = true;
        encodeButton.click();
        document.getElementById("check_Number of Total Input").checked = true;
        testSizeInput.value = 24;
        trainButton.click();
    } catch (error) {
        console.error("Error!", error);
    }
}

upLoadSampleData();
