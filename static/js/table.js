class Table {
    constructor(parent, rows, cols, ignore, margin) {
        this.table = this.init(parent, margin);
        this.initCells(rows, cols, ignore);
    }
    init(parent, margin) {
        const table = document.createElement("table");
        table.className = "table table-sm container";
        if (margin) {
            table.style.marginTop = "50px";
        }
        table.style.borderCollapse = "separate";
        table.style.borderSpacing = "1px 1px";
        parent.append(table);
        return table;
    }
    initHeader(cell, length) {
        const th = document.createElement("th");
        th.innerHTML = cell;
        th.id = `header_${cell}`;
        th.className = "bg-dark text-light text-center";
        th.style.width = `${100 / length}%`;
        return th;
    }
    initCell(cell, ignore, length) {
        const td = document.createElement("td");
        td.className = "text-center";
        td.style.width = `${100 / length}%`;
        if (!ignore.includes(cell)) {
            const input = document.createElement("input");
            input.id = cell;
            input.type = "number";
            input.className = "form-control border";
            td.append(input);
        } else {
            const div = document.createElement("div");
            div.id = cell;
            td.append(div);
        }
        return td;
    }
    initCells(rows, cols, ignore, skip) {
        if (rows.length === 0 && cols.length > 0) {
            if (!skip) {
                const tr_header = document.createElement("tr");
                const tr_body = document.createElement("tr");
                cols.forEach(col => {
                    tr_header.append(this.initHeader(col, cols.length));
                    tr_body.append(this.initCell(col, ignore, cols.length));
                });
                this.table.append(tr_header, tr_body);
            } else {
                const tr_body = document.createElement("tr");
                cols.forEach(col => {
                    const cell = this.initCell(col, ignore, cols.length);
                    cell.children[0].innerHTML = col;
                    tr_body.append(cell);
                });
                this.table.append(tr_body);
            }
        } else if (rows.length > 0 && cols.length === 0) {
            rows.forEach(row => {
                const tr = document.createElement("tr");
                tr.append(this.initHeader(row, 2), this.initCell(row, ignore, 2));
                this.table.append(tr);
            });
        } else if (rows.length > 0 && cols.length > 0) {
            const tr_header = document.createElement("tr");
            tr_header.append(document.createElement("th"));
            cols.forEach(col => {
                tr_header.append(this.initHeader(col, cols.length + 1));
            });
            this.table.append(tr_header);
            rows.forEach(row => {
                const tr_body = document.createElement("tr");
                const th_row = document.createElement("th");
                th_row.id = `header_${row}`;
                th_row.innerHTML = row;
                th_row.className = "bg-dark text-light text-center";
                tr_body.append(th_row);
                cols.forEach(col => {
                    tr_body.append(this.initCell(`${row}_${col}`, ignore, cols.length + 1));
                });
                this.table.append(tr_body);
            });
        }
    }
}
