function *combinations(array, repeat) {
    if (!repeat) {
        yield [];
        return;
    }
    for (let i = 0; i < array.length; i++) {
        for (let comb of combinations(array.slice(i + 1), repeat - 1)) {
            yield [array[i], ...comb];
        }
    }
}

function *product(array, repeat) {
    if (!repeat) {
        yield [];
        return;
    }
    for (let i = 0; i < array.length; i++) {
        for (let prod of product(array, repeat - 1)) {
            yield [array[i], ...prod];
        }
    }
}

function getOptions(n) {
    const p_list = [...Array(n).keys()].map(i => `E${i + 1}`);
    let options = [];
    for (let i = 1; i < n + 1; i++) {
        const combs = combinations(p_list, i);
        while (true) {
            const comb = combs.next();
            if (!comb.value) {
                break;
            }
            options.push(comb.value.join(","));
        }
    }
    return options;
}

function changeNode(e) {
    const val = e.target.value;
    const td_input = e.target.parentElement.parentElement.children[2];
    const pw = val.split(",").length + 1;
    let power = 2;
    if (val !== "None") {
        power = Math.pow(2, pw);
    }
    const children = [...td_input.children];
    for (const child of children) {
        td_input.removeChild(child);
    }
    const conditions = [true, false];
    const cmbs = product(conditions, pw);
    const h = {true: "H", false: "¬H"};
    const s = {true: "+", false: "-"};
    const splitted = val.split(",");
    for (let i = 0; i < power; i++) {
        const value = power === 2 ? [conditions[i]] : cmbs.next().value;
        const div = document.createElement("div");
        div.className = "d-flex justify-content-center text-center";
        const label = document.createElement("label");
        label.innerHTML = value;
        label.className = "w-100";
        label.style.display = "none";
        const txt = document.createElement("label");
        let strList = [h[value[0]]];
        for (let x = 1; x < value.length; x++) {
            strList.push(`${splitted[x - 1]}${s[value[x]]}`);
        }
        txt.innerHTML = `P(E${td_input.n + 1}+|${strList.join(",")})`;
        txt.className = "w-100";
        const input = document.createElement("input");
        input.type = "number";
        input.className = "form-control";
        input.value = `${0}`;
        input.step = `${0.01}`;
        div.appendChild(label);
        div.appendChild(txt);
        div.appendChild(input);
        td_input.appendChild(div);
        label.overflow = "auto";
    }
}

function posteriorProbability(p_prior, evidence) {
    function marginalize(cpt, parents, key) {
        if (parents.length === 0) {
            return cpt[key];
        }
        const [parent, ...rest] = parents;
        if (Object.keys(evidence).includes(parent.name)) {
            return marginalize(cpt, rest, [key, evidence[parent.name]]);
        } else {
            const left = marginalize(cpt, rest, [key, true]);
            const right = marginalize(cpt, rest, [key, false]);
            return Object.fromEntries(Object.keys(left).map(i => [i, left[i] + right[i]]));

        }
    }
    function jointProbability(hypothesis) {
        let p_joint = p_prior[hypothesis];
        cptn.forEach(node => {
            const cpt_entry = marginalize(node.cpt, node.parents, hypothesis);
            if (Object.keys(evidence).includes(node.name)) {
                p_joint *= cpt_entry[evidence[node.name]];
            } else {
                p_joint *= 1;
            }
        })
        return p_joint;
    }

    let [p_true, p_false] = [true, false].map(e => jointProbability(e));
    return p_true / (p_true + p_false);
}
