const table = new Table(document.body, [], ["Prior Probability P(H)"], [], true);
table.table.className = "container w-25";

new Button(document.body, ["Add", "Remove"]);
document.getElementById("Add").parentElement.style.marginTop = "50px";

const xyTableDiv = document.createElement("div");
modifyTableDiv(xyTableDiv, false, 400);

const xyTable = new Table(xyTableDiv, [], ["Evidence", "Dependency", "Probability"], [], true);
xyTable.table.removeChild(xyTable.table.children[1]);

new Button(document.body, ["Calculate"]);
document.getElementById("Calculate").parentElement.className += " mt-4";

const resultTableDiv = document.createElement("div");
modifyTableDiv(resultTableDiv, false, 400);

new Table(resultTableDiv, [], ["Posterior Probability", "Value (%)"], ["Posterior Probability", "Value (%)"], true);