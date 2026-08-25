const xy_cols = ["Columns To Be Predicted", "Check"];
const tt_cols = ["Test Size", "Success"];
const button_cols = ["Train", "Export"];
const encode_cols = ["Columns To Be Encoded", "Label Encoder", "One Hot Encoder"];

const uploadTable = new Table(document.body, [], ["Upload CSV File"], [], true);

uploadTable.table.className = "container w-25";
document.getElementById("Upload CSV File").type = "file";

const dataTableDiv = document.createElement("div");
modifyTableDiv(dataTableDiv, true, 200);

const dataTable = new Table(dataTableDiv, [], [], [], true);

const encodeTableDiv = document.createElement("div");
modifyTableDiv(encodeTableDiv, true, 200);

const encodeTable = new Table(encodeTableDiv, [], encode_cols, encode_cols, true);
encodeTable.table.removeChild(encodeTable.table.children[1]);

new Button(document.body, ["Encode"]);
document.getElementById("Encode").style.marginTop = "50px";
document.getElementById("Encode").className = "container btn btn-dark";

const xyTableDiv = document.createElement("div");
modifyTableDiv(xyTableDiv, true, 200);

const xyTable = new Table(xyTableDiv, [], xy_cols, xy_cols, true);
xyTable.table.className = "container w-50";

const ttTable = new Table(document.body, [], tt_cols, ["Success"], true);
ttTable.table.className = "container w-25";
ttTable.table.hidden = true;

new Button(document.body, button_cols);
button_cols.forEach(btn => {
    document.getElementById(btn).style.marginTop = "50px";
    document.getElementById(btn).className = "container btn btn-dark";
});

const canvas = new Canvas(document.body).element;
canvas.className = "container mt-4";
canvas.hidden = true;
const chart = createChart();
