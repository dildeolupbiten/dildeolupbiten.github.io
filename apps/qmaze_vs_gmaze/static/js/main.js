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
const averageSolved = document.getElementById("Average Solved");

ctx.px = 16;
ctx.averageSolved = averageSolved;
pbar.averageSolved = averageSolved;

learningRate.value = .1;
discountFactor.value = .9;
epsilon.value = .0001;
episodes.value = 1000;

mutationRate.value = .1;
populationSize.value = 1000;
nGenerations.value = 100;

width.value = 21;
height.value = 21;
pixel.value = 16;

learningRate.step = .01;
discountFactor.step = .01;
epsilon.step = .01;
mutationRate.step = .01;

qlearningAlgorithm.checked = true;

canvas.width = width.value * ctx.px;
canvas.height = height.value * ctx.px;

let maze = new Maze(parseFloat(width.value), parseFloat(height.value));
let qagent = new QAgent(maze);
let gagent = new GAgent(maze);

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

function resetMaze(agent) {
    const w = parseInt(width.value);
    const h = parseInt(height.value);  
    agent.maze.width = w;
    agent.maze.height = h;
    agent.maze.grid = Array(agent.maze.height).fill(null).map(_ => Array(agent.maze.width).fill(1));
    agent.maze.dist_map = Array(agent.maze.height).fill(null).map(_ => Array(agent.maze.width).fill(-2));
    agent.maze.init(1, 1);
    agent.maze.grid[0][1] = 0;
    agent.maze.grid[agent.maze.height - 1][agent.maze.width - 2] = 0;
    agent.maze.target = [agent.maze.width - 2, agent.maze.height - 1];
    agent.maze.setDistanceMap();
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
    const headerAvgSolved = document.getElementById("header_Average Solved");
    const hidden = canvas.hidden;
    const innerHTML = headerAvgSolved.innerHTML;
    headerAvgSolved.innerHTML = "Average Solved";
    pbar.loop = true;
    canvas.hidden = true;
    
    if (qlearningAlgorithm.checked) {
        resetMaze(qagent);
        updateQAgentArguments();
        qagent.trainMaze(pbar, ctx, 0);
    } else if (geneticAlgorithm.checked) {
        resetMaze(gagent);
        updateGAgentArguments();
        gagent.trainMaze(pbar, ctx, 0);
    } else {
        headerAvgSolved.innerHTML = innerHTML;
        pbar.loop = false;
        canvas.hidden = hidden;
        alert("Check an algorithm.");
    }
});

play.addEventListener("click", () => {
    if (pbar.loop) {
        return;
    }
    const headerAvgSolved = document.getElementById("header_Average Solved");
    const hidden = canvas.hidden;
    const innerHTML = headerAvgSolved.innerHTML;
    headerAvgSolved.innerHTML = "Solved";
    pbar.loop = true;
    canvas.hidden = false;
    if (qlearningAlgorithm.checked) {
        updateQAgentArguments();
        qagent.trainMaze(pbar, ctx, 1);
    } else if (geneticAlgorithm.checked) {
        updateGAgentArguments();
        gagent.trainMaze(pbar, ctx, 1);
    } else {
        headerAvgSolved.innerHTML = innerHTML;
        pbar.loop = false;
        canvas.hidden = hidden;
        alert("Check an algorithm.");
    }
});

reset.addEventListener("click", () => {
    pbar.loop = false;
    qagent.maze.done = true;
    gagent.maze.done = true;
});
