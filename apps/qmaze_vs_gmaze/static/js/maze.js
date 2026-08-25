class Maze {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.done = 0;
        this.action = 0;
        this.solved = 0;
        this.key = null;
        this.actions = Array(4).fill(0);
        this.target = [this.width - 2, this.height - 1];
        this.grid = Array(this.height).fill(null).map(_ => Array(this.width).fill(1));
        this.dist_map = Array(this.height).fill(null).map(_ => Array(this.width).fill(-2));
        this.path = [];
        this.init(1, 1);
        this.grid[0][1] = 0;
        this.grid[height - 1][width - 2] = 0;
        this.setDistanceMap();
    }
    reset() {
        this.path = [[1, 0]];
        this.done = 0;
        this.action = 0;
        this.solved = 0;
    }
    printGrid(ctx) {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        const pathSet = new Set(this.path.map(p => `${p[0]},${p[1]}`));
        const gap = 1;
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                if (this.grid[y][x] === 1) {
                    ctx.fillStyle = "black";
                } else if (pathSet.has(`${x},${y}`)) {
                    ctx.fillStyle = "green";
                } else {
                    ctx.fillStyle = "white";
                }
                ctx.fillRect(x * ctx.px, y * ctx.px, ctx.px - gap, ctx.px - gap);
            }
        }
    }
    init(x, y) {
        this.grid[y][x] = 0;
        let actions = [[0, 2], [2, 0], [0, -2], [-2, 0]];
        shuffleActions(actions);
        for (let i = 0; i < 4; i++) {
            const [dx, dy] = actions[i];
            const [nx, ny] = [x + dx, y + dy];
            if (
                0 < nx &&
                nx < this.width - 1 &&
                0 < ny &&
                ny < this.height - 1 &&
                this.grid[ny][nx]
            ) {
                this.grid[Math.floor(y + dy / 2)][Math.floor(x + dx / 2)] = 0;
                this.init(nx, ny);
            }
        }
    }
    setDistanceMap() {
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                if (this.grid[y][x]) {
                    this.dist_map[y][x] = -1;
                }
            }
        }
        this.dist_map[this.target[1]][this.target[0]] = 0;
        let step = 0;
        let updated = 1;
        while (updated) {
            updated = 0;
            for (let y = 0; y < this.height; y++) {
                for (let x = 0; x < this.width; x++) {
                    if (this.dist_map[y][x] === step) {
                        for (let i = 0; i < 4; i++) {
                            const nx = x + ACTIONS[i][0];
                            const ny = y + ACTIONS[i][1];
                            if (
                                nx >= 0 &&
                                nx < this.width &&
                                ny >= 0 &&
                                ny < this.height &&
                                this.dist_map[ny][nx] === -2
                            ) {
                                this.dist_map[ny][nx] = step + 1;
                                updated = 1;
                            }
                        }
                    }
                }
            }
            step++;
        }
    }
    isInPath(position) {
        for (const pos of this.path) {
            if (pos[0] == position[0] && pos[1] == position[1]) {
                return 1;
            }
        }
        return 0;
    }
    isWallCollision(x, y) {
        return 0 > x || x >= this.width || 0 > y || y >= this.height;
    }
    isBodyCollision(x, y) {
        return this.grid[y][x] == 1 || this.isInPath([x, y]);
    }
    isTargetCollision(x, y) {
        return x == this.target[0] && y == this.target[1];
    }
    setActionScores() {
        for (let i = 0; i < 4; i++) {
            const x = this.path[0][0] + ACTIONS[i][0];
            const y = this.path[0][1] + ACTIONS[i][1];
            if (this.isWallCollision(x, y)) {
                this.actions[i] = -2;
            } else if (this.isBodyCollision(x, y)) {
                this.actions[i] = -2;
            } else if (this.isTargetCollision(x, y)) {
                this.actions[i] = 2;
            } else { 
                this.actions[i] = 0;
            }
        }
    }
    getState() {
        this.setActionScores();
        let state = Array(5).fill(0);
        state[0] = this.dist_map[this.path[0][1]][this.path[0][0]];
        for (let i = 1; i < 5; i++) { 
            state[i] = this.actions[i - 1]; 
        }
        return state;
    }
    scoreForWallCollision() {
        if (this.actions[this.action] == -2) {
            this.done = 1;
            return -2;
        }
        return 0;
    }
    scoreForBodyCollision() {
        if (this.actions[this.action] == -2) {
            this.done = 1;
            return -2;
        }
        return 0;
    }
    scoreForTargetCollision() {
        if (this.actions[this.action] == 2) {
            this.done = 1;
            this.solved = 1;
            return 2;
        }
        return 0;
    }
    getScore() {
        let score = 0;
        score += this.scoreForWallCollision();
        score += this.scoreForBodyCollision();
        if (this.done) { 
            return score; 
        }
        score += this.scoreForTargetCollision();
        const x = this.path[0][0] + ACTIONS[this.action][0];
        const y = this.path[0][1] + ACTIONS[this.action][1];
        this.path = [[x, y], ...this.path];
        return score;
    }
    getKey() {
        return this.getState().toString();
    }
}
