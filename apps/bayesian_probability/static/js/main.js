const addButton = document.getElementById("Add");
const removeButton = document.getElementById("Remove");
const calculateButton = document.getElementById("Calculate");

const postProbalityDiv = document.getElementById("Posterior Probability");
const pValueDiv = document.getElementById("Value (%)");

addButton.addEventListener("click", () => {
    const n = xyTable.table.children.length - 1;
    const tr = document.createElement("tr");
    tr.className = "border";
    const td_name = document.createElement("td");
    td_name.className = "col p-2";
    const name = document.createElement("label");
    name.className = "form-control";
    name.innerHTML = `E${n + 1}`;
    td_name.appendChild(name);
    const td_select = document.createElement("td");
    td_select.className = "col p-2 w-25";
    const select = document.createElement("select");
    select.className = "form-select";
    td_select.appendChild(select);
    const option_none = document.createElement("option");
    option_none.value = "None";
    option_none.innerHTML = "None";
    select.appendChild(option_none);
    const options = getOptions(n);
    for (const opt of options) {
        const option = document.createElement("option");
        option.value = opt;
        option.innerHTML = opt;
        select.appendChild(option);
    }
    const td_input = document.createElement("td");
    td_input.className = "col p-2";
    td_input.n = n;
    const h = {true: "H", false: "¬H"};
    for (const i of [true, false]) {
        const div = document.createElement("div");
        div.className = "d-flex justify-content-center text-center";
        const label = document.createElement("label");
        label.innerHTML = `${i}`;
        label.className = "w-100";
        label.style.display = "None";
        const txt = document.createElement("label");
        txt.innerHTML = `P(E${n + 1}+|${h[i]})`;
        txt.className = "w-100";
        const input = document.createElement("input");
        input.type = "number";
        input.className = "form-control";
        input.step = `${0.01}`;
        input.value = `${0}`;
        div.appendChild(label);
        div.appendChild(txt);
        div.appendChild(input);
        td_input.appendChild(div);
    }
    select.addEventListener("change", changeNode);
    tr.appendChild(td_name);
    tr.appendChild(td_select);
    tr.appendChild(td_input);
    xyTable.table.appendChild(tr);
});

removeButton.addEventListener("click", () => {
    const last_index = [...xyTable.table.children].length - 1;
    if (last_index) {
        xyTable.table.removeChild(xyTable.table.children[last_index]);
    }
});

calculateButton.addEventListener("click", () => {
    const val_p_prior = parseFloat(document.getElementById("Prior Probability P(H)").value);
    const p_prior = {true: val_p_prior, false: 1 - val_p_prior};
    let children = [...xyTable.table.children].slice(1);
    let cpt_dict = {};
    for (const child of children) {
        const name = child.children[0].children[0].innerHTML;
        let values = {};
        for (const div of child.children[2].children) {
            const key = div.children[0].innerHTML;
            const value = div.children[2].value;
            values[key] = {true: value, false: 1 - value};
        }
        let dependency = child.children[1].children[0].value;
        dependency = dependency === "None" ? [] : dependency.split(",");
        let dependency_list = [];
        if (dependency) {
            for (const key of dependency) {
                dependency_list.push(cpt_dict[key]);
            }
        }
        cpt_dict[name] = new CPTN(values, dependency_list, name);
    }
    removeChild(postProbalityDiv);
    removeChild(pValueDiv);
    for (const prod of product([true, false], cptn.length)) {
        const x_div = document.createElement("div");
        const y_div = document.createElement("div");
        const dict = Object.fromEntries([...Array(cptn.length).keys()].map(i => [cptn[i].name, prod[i]]));
        const prob = posteriorProbability(p_prior, dict) * 100;
        const label = [...Array(prod.length).keys()].map(i => `${cptn[i].name}${prod[i] ? '+' : '-'}`).join(",");
        x_div.innerHTML = `P(H${label ? '|' : ''}${label})`;
        y_div.innerHTML = `${Math.round(prob * 100) / 100}`;
        postProbalityDiv.append(x_div);
        pValueDiv.append(y_div);
    }
    cptn = [];
});
