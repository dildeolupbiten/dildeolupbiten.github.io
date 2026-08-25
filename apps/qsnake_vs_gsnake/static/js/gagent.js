class GAgent {
    constructor(snake, mutation_rate, population_size, n_generations) {
        this.snake = snake;
        this.mutation_rate = mutation_rate;
        this.population_size = population_size;
        this.n_generations = n_generations;
        this.fitness = 0;
        this.genes = Array(24).fill(0).map(i => uniform(-1, 1));
        this.population = [];
    }
    chooseAction() {
        const state = this.snake.getState();
        let scores = Array(4).fill(0);
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 6; j++) {
                scores[i] += state[j] * this.genes[j * 4 + i]; 
            }
        }
        this.snake.action = indexOfMax(scores);
    }
    evaluate() {
        this.snake.reset();
        let steps = 0;
        let max_steps = this.snake.width * this.snake.height;
        while (!this.snake.done && steps < max_steps) {
            this.chooseAction();
            const score = this.snake.getScore();
            steps++;
            if (score > 0) {
                max_steps += 100;
            }
        }
        this.fitness = this.snake.body.length * 100 + steps;
    }
    crossover(other) {
        let child = new GAgent(this.snake, this.mutation_rate, this.population_size, this.n_generations);
        for (let i = 0; i < 24; i++) {
            child.genes[i] = Math.random() < .5 ? this.genes[i] : other.genes[i];
        }
        return child;
    }
    mutate() {
        for (let i = 0; i < 24; i++) {
            if (Math.random() < this.mutation_rate) {
                this.genes[i] += uniform(-.5, .5);
            }
        }
    }
    trainSnake(pbar, ctx, play) {
        let avg_size = 0;
        let generation = 0;
        this.data = [];
        const pool_size = Math.max(2, Math.floor(this.population_size * 0.1));
        for (let i = 0; i < this.population_size; i++) {
            let agent = new GAgent(this.snake, this.mutation_rate, this.population_size, this.n_generations);
            agent.genes = Array(24).fill(0).map(j => uniform(-1, 1));
            this.population.push(agent);
        }
        if (play) {
            pbar.setAttribute("aria-valuenow", 0);
            pbar.style.width = "0%";
            pbar.innerHTML = "";
            for (const agent of this.population) {
                agent.evaluate();
            }
            this.population.sort((a, b) => b.fitness - a.fitness);
            const best = this.population[0];
            best.snake.reset();
            const run = () => {
                if (!pbar.loop || best.snake.done) {
                    pbar.loop = false;
                    return;
                }
                best.chooseAction();
                best.snake.getScore();
                best.snake.printGrid(ctx);
                ctx.averageSize.innerHTML = `${best.snake.body.length}`;
                setTimeout(run, 100);
            };
            run();
            return;
        }
        const nextGeneration = () => {
            if (!pbar.loop) return;
            if (generation >= this.n_generations) {
                pbar.loop = false;
                alert("Training completed. You can play the game now or you can continue training the agent!");
                return;
            }
            for (const agent of this.population) {
                agent.evaluate();
            }
            this.population.sort((a, b) => b.fitness - a.fitness);
            const best = this.population[0];
            let next_generation = [best];
            while (next_generation.length < this.population_size) {
                const parent1 = this.population[Math.floor(Math.random() * pool_size)];
                const parent2 = this.population[Math.floor(Math.random() * pool_size)];
                const child = parent1.crossover(parent2);
                child.mutate();
                next_generation.push(child);
            }
            this.population = next_generation;
            if (!pbar.loop) return;
            pbar.setAttribute("aria-valuenow", generation + 1);
            pbar.style.width = `${(generation + 1) / this.n_generations * 100}%`;
            pbar.innerHTML = `${Math.round((generation + 1) / this.n_generations * 100)}%`;
            avg_size += (best.snake.body.length - avg_size) / (generation + 1);
            pbar.averageSize.innerHTML = `${Math.round(avg_size * 1000000) / 1000000}`;
            generation++;
            setTimeout(nextGeneration, 0);
        };
        nextGeneration();
    }
}
