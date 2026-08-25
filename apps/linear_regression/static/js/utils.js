function transpose(mat) {
    let transposed = [...Array(mat[0].length).keys()].map(_ => ([...Array(mat.length).keys()].fill(0)));
    for (let i = 0; i < mat.length; i++) {
        for (let j = 0; j < mat[0].length; j++) {
            transposed[j][i] = mat[i][j];
        }
    }
    return transposed;
}

function matmul(mat1, mat2) {
    let result = [];
    for (let i = 0; i < mat1.length; i++) {
        result.push(new Array(mat2[0].length).fill(0));
        for (let j = 0; j < mat2[0].length; j++) {
            for (let k = 0; k < mat2.length; k++) {
                result[i][j] += mat1[i][k] * mat2[k][j];
            }
        }
    }
    return result;
}

function gaussJordanElimination(mat) {
    for (let i = 0; i < mat.length; i++) {
        let pivot = -1;
        for (let j = i; j < mat.length; j++) {
            if (mat[j][i]) {
                pivot = j;
                break;
            }
        }
        if (pivot === -1) {
            return 0;
        }
        if (pivot !== i) {
            [mat[i], mat[pivot]] = [mat[pivot], mat[i]];
        }
        let temp = mat[i][i];
        for (let j = 0; j < 2 * mat.length; j++) {
            mat[i][j] /= temp;
        }
        for (let j = 0; j < mat.length; j++) {
            temp = mat[j][i];
            if (i !== j) {
                for (let k = 0; k < 2 * mat.length; k++) {
                    mat[j][k] -= temp * mat[i][k];
                }
            }
        }
    }
    return 1;
}

function augment(mat) {
    let augmented = [];
    for (let i = 0; i < mat.length; i++) {
        augmented.push(new Array(2 * mat[0].length).fill(0));
        for (let j = 0; j < 2 * mat[0].length; j++) {
            if (j < mat[0].length) {
                augmented[i][j] = mat[i][j];
            } else {
                augmented[i][j] = i === (j - mat[0].length) ? 1 : 0
            }
        }
    }
    return augmented;
}

function inverse(mat) {
    const augmented = augment(mat);
    if (!gaussJordanElimination(augmented)) {
        return [];
    }
    let inversed = [];
    for (let i = 0; i < mat.length; i++) {
        inversed.push(new Array(mat[0].length).fill(0));
        for (let j = 0; j < mat[0].length; j++) {
            inversed[i][j] = augmented[i][mat[0].length + j];
        }
    }
    return inversed;
}

function addBiasTerm(mat) {
    let added = [];
    for (let i = 0; i < mat.length; i++) {
        added.push(new Array(mat[0].length + 1).fill(0));
        added[i][0] = 1;
        for (let j = 0; j < mat[0].length; j++) {
            added[i][j + 1] = mat[i][j];
        }
    }
    return added;
}

function linearRegression(x, y, bias_term) {
    let xt;
    let xtx;
    if (bias_term) {
        const xbt = addBiasTerm(x);
        xt = transpose(xbt);
        xtx = matmul(xt, xbt);
    } else {
        xt = transpose(x);
        xtx = matmul(xt, x);
    }
    const xty = matmul(xt, y);
    const xtx_inv = inverse(xtx);
    if (!xtx_inv) { return []; }
    return matmul(xtx_inv, xty)
}

function predict(x, beta, bias_term) {
    if (bias_term) {
        return matmul(addBiasTerm(x), beta);
    } else {
        return matmul(x, beta);
    }
}

function testTrainSplit(data, y_cols, ratio) {
    const testSize = data.length * ratio;
    const trainSize = data.length - testSize - 1;
    let x_train = [];
    let x_test = [];
    let y_train = [];
    let y_test = [];
    for (let i = 0; i < data.length; i++) {
        let sub_x_train = [];
        let sub_y_train = [];
        let sub_x_test = [];
        let sub_y_test = [];
        for (let j = 0; j < data[0].length; j++) {
            if (i < trainSize) {
                if (!y_cols.includes(j)) {
                    sub_x_train.push(data[i][j]);
                } else {
                    sub_y_train.push(data[i][j]);
                }
            } else {
               if (!y_cols.includes(j)) {
                    sub_x_test.push(data[i][j]);
                } else {
                    sub_y_test.push(data[i][j]);
                }
            }
        }
        if (sub_x_train.length) {
            x_train.push(sub_x_train);
        }
        if (sub_y_train.length) {
            y_train.push(sub_y_train);
        }
        if (sub_x_test.length) {
            x_test.push(sub_x_test);
        }
        if (sub_y_test.length) {
            y_test.push(sub_y_test);
        }
    }
    return [x_train, x_test, y_train, y_test];
}

function analyzeData(data, columns) {
    let to_be_encoded = [];
    for (let i = 0; i < data[0].length; i++) {
        for (let j = 0; j < data.length; j++) {
            if (isNaN(data[j][i] * 2)) {
                to_be_encoded.push(columns[i]);
                break;
            }
        }
    }
    return to_be_encoded;
}

function parseCSV(csv) {
    const rows = csv.split("\n");
    const columns = rows.shift().split(",");
    rows.pop();
    const data = rows.map(row => row.split(","));
    const to_be_encoded = analyzeData(data, columns);
    return [
        columns,
        data,
        to_be_encoded
    ];
}

function labelEncoder(data, col) {
    let unique = [];
    for (let i = 0; i < data.length; i++) {
        if (unique.includes(data[i][col])) {
            data[i][col] = `${unique.indexOf(data[i][col])}`;
        } else {
            unique.push(data[i][col]);
            data[i][col] = `${unique.length - 1}`;
        }
    }
}

function oneHotEncoder(data, col, columns) {
    let unique = [];
    for (let i = 0; i < data.length; i++) {
        if (!unique.includes(data[i][col])) {
            unique.push(data[i][col]);
        }
    }
    for (let i = 0; i < data.length; i++) {
        const new_value = unique.map(e => (e === data[i][col] ? "1" : "0"));
        data[i] = [
            ...data[i].slice(0, col),
            ...new_value,
            ...data[i].slice(col + 1)
        ];
    }
    return [...columns.slice(0, col), ...unique, ...columns.slice(col + 1)];
}

function downloadCSV(data, filename = "data.csv") {
    const csv_content = data.map(row => row.map(cell => `"${cell}"`).join(",")).join("\n");
    const blob = new Blob([csv_content], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
