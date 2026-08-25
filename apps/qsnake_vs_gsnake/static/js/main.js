const learningRate = document.getElementById("Learning Rate");
const discountFactor = document.getElementById("Discount Factor");
const epsilon = document.getElementById("Epsilon");

const mutationRate = document.getElementById("Mutation Rate");
const populationSize = document.getElementById("Population Size");
const nGenerations = document.getElementById("N Generations");

const episodes = document.getElementById("Episodes");
const width = document.getElementById("Width");
const height = document.getElementById("Height");
const pixel = document.getElementById("Pixel");

const qlearningAlgorithm = document.getElementById("Q-Learning Algorithm");
const geneticAlgorithm = document.getElementById("Genetic Algorithm");

const train = document.getElementById("Train");
const play = document.getElementById("Play");
const reset = document.getElementById("Reset");

const pbar = document.getElementById("pbar");
const avgerageSize = document.getElementById("Average Size");

ctx.px = 32;
ctx.averageSize = avgerageSize;
pbar.averageSize = avgerageSize;
pbar.loop = false;

learningRate.value = .1;
discountFactor.value = .9;
epsilon.value = .01;
episodes.value = 1000;

mutationRate.value = .1;
populationSize.value = 100;
nGenerations.value = 50;

width.value = 10;
height.value = 10;
pixel.value = 32;

learningRate.step = .01;
discountFactor.step = .01;
epsilon.step = .01;
mutationRate.step = .01;

qlearningAlgorithm.checked = true;

canvas.width = width.value * ctx.px;
canvas.height = height.value * ctx.px;

let snake = new Snake(parseFloat(width.value), parseFloat(height.value));
let qagent = new QAgent(snake);
let gagent = new GAgent(snake);

function updateQAgentArguments() {
    qagent.learning_rate = parseFloat(learningRate.value);
    qagent.discount_factor = parseFloat(discountFactor.value);
    qagent.epsilon = parseFloat(epsilon.value);
    qagent.episodes = parseFloat(episodes.value);
}

function updateGAgentArguments() {
    gagent.mutation_rate = parseFloat(mutationRate.value);
    gagent.population_size = parseFloat(populationSize.value);
    gagent.n_generations = parseFloat(nGenerations.value);
}

function resetSnake(agent) {
    const w = parseInt(width.value);
    const h = parseInt(height.value);
    agent.snake.width = w;
    agent.snake.height = h;
    agent.snake.reset();
}

qlearningAlgorithm.addEventListener("change", (e) => {
    if (e.target.checked) {
        geneticAlgorithm.checked = false;
        gInputs.table.hidden = true;
        qInputs.table.hidden = false;
    }
});

geneticAlgorithm.addEventListener("change", (e) => {
    if (e.target.checked) {
        qlearningAlgorithm.checked = false;
        gInputs.table.hidden = false;
        qInputs.table.hidden = true;
    }
});

pixel.addEventListener("input", () => {
    if (pbar.loop) {
        return;
    }
    ctx.px = parseInt(pixel.value);
    canvas.height = parseInt(height.value) * ctx.px;
    canvas.width = parseInt(width.value) * ctx.px;
});

width.addEventListener("input", () => {
    if (pbar.loop) {
        return;
    }
    ctx.px = parseInt(pixel.value);
    canvas.width = parseInt(width.value) * ctx.px;
});

height.addEventListener("input", () => {
    if (pbar.loop) {
        return;
    }
    ctx.px = parseInt(pixel.value);
    canvas.height = parseInt(height.value) * ctx.px;
});

train.addEventListener("click", () => {
    if (pbar.loop) {
        return;
    }
    const headerAvgSize = document.getElementById("header_Average Size");
    const hidden = canvas.hidden;
    const innerHTML = headerAvgSize.innerHTML;
    headerAvgSize.innerHTML = "Average Size";
    pbar.loop = true;
    canvas.hidden = true;
    if (qlearningAlgorithm.checked) {
        resetSnake(qagent);
        updateQAgentArguments();
        qagent.trainSnake(pbar, ctx, 0);
    } else if (geneticAlgorithm.checked) {
        resetSnake(gagent);
        updateGAgentArguments();
        gagent.trainSnake(pbar, ctx, 0);
    } else {
        headerAvgSize.innerHTML = innerHTML;
        pbar.loop = false;
        canvas.hidden = hidden;
        alert("Check an algorithm.");
    }
});

play.addEventListener("click", () => {
    if (pbar.loop) {
        return;
    }
    const headerAvgSize = document.getElementById("header_Average Size");
    const hidden = canvas.hidden;
    const innerHTML = headerAvgSize.innerHTML;
    headerAvgSize.innerHTML = "Size";
    pbar.loop = true;
    canvas.hidden = false;
    if (qlearningAlgorithm.checked) {
        updateQAgentArguments();
        qagent.trainSnake(pbar, ctx, 1);
    } else if (geneticAlgorithm.checked) {
        updateGAgentArguments();
        gagent.trainSnake(pbar, ctx, 1);
    } else {
        headerAvgSize.innerHTML = innerHTML;
        pbar.loop = false;
        canvas.hidden = hidden;
        alert("Check an algorithm.");
    }
});

reset.addEventListener("click", () => {
    pbar.loop = false;
    qagent.snake.done = true;
    gagent.snake.done = true;
});
