const algorithms = ["Q-Learning Algorithm", "Genetic Algorithm"];

const qInputs = new Table(document.body, [], ["Learning Rate", "Discount Factor", "Epsilon", "Episodes"], [], true);
const gInputs = new Table(document.body, [], ["Mutation Rate", "Population Size", "N Generations"], [], true);
gInputs.table.hidden = true;

new Table(document.body, [], ["Width", "Height", "Pixel"], [], false);

const algorithmTable = new Table(document.body, [], algorithms, [], false);
algorithms.forEach(algorithm => {
    document.getElementById(algorithm).className = "form-check-input";
    document.getElementById(algorithm).type = "checkbox";
});
algorithmTable.table.className += " w-25";

new Button(document.body, ["Train", "Play", "Reset"]);

new Progress(document.body);

const avg = new Table(document.body, [], ["Average Solved"], ["Average Solved"], true);
avg.table.className += " w-25";

new Canvas(document.body);
configCanvas();

const ctx = canvas.getContext("2d");
