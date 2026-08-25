class Snake {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.action = 0;
        this.done = 0;
        this.key = null;
        this.actions = Array(4).fill(0);
        this.target = Array(2).fill(0);
        this.distance = Array(2).fill(0);
        this.body = [];
        this.grid = Array(this.height).fill(null).map(_ => Array(this.width).fill(0));
    }
    reset() {
        this.grid = Array(this.height).fill(null).map(_ => Array(this.width).fill(0));
        this.done = 0;
        this.action = 0;
        const x = Math.floor(Math.random() * this.width);
        const y = Math.floor(Math.random() * this.height);
        this.body = [[x, y]];
        this.grid[y][x] = 1;
        this.setTarget();
    }
    printGrid(ctx) {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        const gap = 1;
        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                if (this.grid[y][x]) {
                    ctx.fillStyle = "red";
                } else if (x === this.target[0] && y === this.target[1]) {
                    ctx.fillStyle = "blue";
                } else {
                    ctx.fillStyle = "white";
                }
                ctx.fillRect(x * ctx.px, y * ctx.px, ctx.px - gap, ctx.px - gap);
            }
        }
    }
    increaseBody() {
        const size = this.body.length;
        if (size >= this.width * this.height) {
            this.done = 1;
            return;
        }
        const x = this.body[0][0] + ACTIONS[this.action][0];
        const y = this.body[0][1] + ACTIONS[this.action][1];
        this.body = [[x, y], ...this.body];
        this.grid[y][x] = 1;
    }
    decreaseBody() {
        const tail = this.body.pop();
        this.grid[tail[1]][tail[0]] = 0;
    }
    setTarget() {
        let x = Math.floor(Math.random() * this.width);
        let y = Math.floor(Math.random() * this.height);
        while (this.grid[y][x]) {
            x = Math.floor(Math.random() * this.width);
            y = Math.floor(Math.random() * this.height);
        }
        this.target = [x, y];
    }
    setDistance() {
        const x = (this.body[0][0] > this.target[0]) - (this.body[0][0] < this.target[0]);
        const y = (this.body[0][1] > this.target[1]) - (this.body[0][1] < this.target[1]);
        this.distance = [x, y];
    }
    setActionScores() {
        for (let i = 0; i < 4; i++) {
            const x = this.body[0][0] + ACTIONS[i][0];
            const y = this.body[0][1] + ACTIONS[i][1];
            if (this.isWallCollision(x, y)) {
                this.actions[i] = -2;
            } else if (this.isBodyCollision(x, y)) {
                this.actions[i] = -2;
            } else if (this.isDangerousAction(x, y)) {
                this.actions[i] = -1;
            } else if (this.isTargetCollision(x, y)) {
                this.actions[i] = 2;
            } else {
                this.actions[i] = 0;
            }
        }
    }
    isWallCollision(x, y) {
        return 0 > x || x >= this.height || 0 > y || y >= this.width;
    }
    isBodyCollision(x, y) {
        return this.grid[y][x];
    }
    isDangerousAction(x, y) {
        let visited = Array(this.height).fill(0).map(_ => Array(this.width).fill(0));
        const size = this.body.length;
        return this.floodFill(x, y, size - 1, visited) < size;
    }
    isTargetCollision(x, y) {
        return x === this.target[0] && y === this.target[1];
    }    
    floodFill(x, y, size, visited) {
        if (this.isWallCollision(x, y) || this.isBodyCollision(x, y) || visited[y][x]) {
            return 0;
        }
        visited[y][x] = 1;
        let count_size = 1;
        let has_tail = false;
        let tail;
        if (size > 1) {
            has_tail = true;
            tail = this.body[size];
            this.grid[tail[1]][tail[0]] = 0;
        }
        for (const action of ACTIONS) {
            count_size += this.floodFill(x + action[0], y + action[1], size - 1, visited);
        }
        if (has_tail) {
            this.grid[tail[1]][tail[0]] = 1;
        }
        return count_size;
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
    scoreForDangerousAction() {
        if (this.actions[this.action] == -1) {
            return -1;
        }
        return 0; 
    }
    scoreForTargetCollision() {
        this.increaseBody();
        if (this.actions[this.action] == 2) {
            this.setTarget();
            return 2;
        }
        this.decreaseBody();
        return 0; 
    }
    getScore() {
        let score = 0;
        score += this.scoreForWallCollision();
        score += this.scoreForBodyCollision();
        if (this.done) { 
            return score; 
        }
        score += this.scoreForDangerousAction();
        score += this.scoreForTargetCollision();
        return score;
    }
    getState() {
        this.setDistance();
        this.setActionScores();
        let state = Array(6).fill(0);
        state[0] = this.distance[0];
        state[1] = this.distance[1];
        for (let i = 2; i < 6; i++) {
            state[i] = this.actions[i - 2];
        }
        return state;
    }
    getKey() {
        return this.getState().toString();
    }
}
