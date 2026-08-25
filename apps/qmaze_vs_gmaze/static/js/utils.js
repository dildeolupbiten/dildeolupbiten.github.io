function shuffleActions(actions) {
    for (let i = actions.length - 1; i > 0; i--) {
        const index = Math.floor(Math.random() * (i + 1));
        [actions[i], actions[index]] = [actions[index], actions[i]];
    }
}
