class QAgent {
    constructor(maze, learning_rate, discount_factor, epsilon, episodes) {
        this.maze = maze;
        this.learning_rate = learning_rate;
        this.discount_factor = discount_factor;
        this.epsilon = epsilon;
        this.episodes = episodes;
        this.table = {};
    }
    initKey(key) {
        if (!(key in this.table)) {
            this.table[key] = Array(4).fill(0);
        }
    }
    chooseAction() {
        if (Math.random() < this.epsilon) {
            this.maze.action = Math.floor(4 * Math.random());
            this.maze.key = this.maze.getKey();
            this.initKey(this.maze.key);
        } else {
            this.maze.key = this.maze.getKey();
            this.initKey(this.maze.key);
            this.maze.action = indexOfMax(this.table[maze.key]);
        }
    }
    qAlgorithm(current_q, max_next_q, score) {
        const next_q = score + this.discount_factor * max_next_q;
        return (1 - this.learning_rate) * current_q + this.learning_rate * next_q;
    }
    updateQValue(next_key, score) {
        const current_q = this.table[this.maze.key][this.maze.action];
        const max_next_q_index = indexOfMax(this.table[next_key]);
        const max_next_q = this.table[next_key][max_next_q_index];
        this.table[this.maze.key][this.maze.action] = this.qAlgorithm(current_q, max_next_q, score);
    }
    trainMaze(pbar, ctx, play) {
        let avg_solved = 0;
        let episode = 0;
        if (play) {
            this.maze.reset();
            pbar.setAttribute("aria-valuenow", 0);
            pbar.style.width = "0%";
            pbar.innerHTML = "";
            const run = () => {
                if (this.maze.done) {
                    pbar.loop = false;
                    return;
                }
                this.chooseAction();
                const score = this.maze.getScore();
                const next_key = this.maze.getKey();
                this.initKey(next_key);
                this.updateQValue(next_key, score);
                this.maze.printGrid(ctx);
                ctx.averageSolved.innerHTML = `${this.maze.solved}`;
                setTimeout(run, 100);
            };
            run();
            return;
        }
        const nextEpisode = () => {
            if (!pbar.loop) return;
            if (episode >= this.episodes) {
                pbar.loop = false;
                alert("Training completed. You can play the game now or you can continue training the agent!");
                return;
            }
            this.maze.reset();
            while (!this.maze.done && pbar.loop) {
                this.chooseAction();
                const score = this.maze.getScore();
                const next_key = this.maze.getKey();
                this.initKey(next_key);
                this.updateQValue(next_key, score);
            }
            if (!pbar.loop) return;
            pbar.setAttribute("aria-valuenow", episode + 1);
            pbar.style.width = `${(episode + 1) / this.episodes * 100}%`;
            pbar.innerHTML = `${(episode + 1) / this.episodes * 100}%`;
            avg_solved += (this.maze.solved - avg_solved) / (episode + 1);
            pbar.averageSolved.innerHTML = `${Math.round(avg_solved * 1000000) / 1000000}`;
            episode++;
            setTimeout(nextEpisode, 0);
        };
        nextEpisode();
    }
}
