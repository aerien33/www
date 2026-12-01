function draft(p) {
    let container;
    let white = 270;
    let font_size = 25;
    let color = 20;
    let size = 10;

    p.setup = async function () {
        container = document.getElementById('canvas');
        p.createCanvas(p.constrain((container.clientWidth - 25) * 0.5, 150, 450), p.constrain((container.clientWidth - 25) * 0.45, 200, 600));
        p.textFont("Trebuchet MS");
        p.textStyle(p.BOLD);

        data = await p.loadJSON('js/data.json');
    }

    p.windowResized = function () {
        p.createCanvas(p.constrain((container.clientWidth - 25) * 0.5, 150, 450), p.constrain((container.clientWidth - 25) * 0.5, 200, 600));
        p.background(white);
    };

    p.draw = function () {
        p.background(white);
        p.fill(color);

        p.line(0, 0, 0, p.height);
        p.line(0, 0, p.width, 0);
        p.line(p.width, 0, p.width, p.height);
        p.line(0, p.height, p.width, p.height);

        for (let i = 0; i < data.length; i++) {
            let pos_y = p.map(i + 1, 0, data.length + 1, 0, p.height);
            let pos_x_title = (p.width - data[i].habit.length * 5) / 2;
            let pos_y_title = pos_y - 10;
            p.text(data[i].habit, pos_x_title, pos_y_title);

            for (let j = 0; j < data[i].done; j++) {
                let pos_x_box = p.map(j + 1, 0, data[i].times + 1, 0, p.width);
                let pos_y_box = pos_y_title + 20;
                p.circle(pos_x_box, pos_y_box, size)
            }
        }
    }

    p.mousePressed = function () {
        let i = p.floor(p.map(p.mouseY, 0, p.height, 0, data.length));
        countDone(i);
    }

    p.keyPressed = function () {
        if (p.key === 'r') {
            for (let i = 0; i < data.length; i++) {
                data[i].done = 0;
            }
        }
    }

    function countDone(i) {
        if (i < data.length) {
            if (data[i].done < data[i].times) {
                data[i].done = data[i].done + 1;
            }
        }
    }
}

new p5(draft, 'canvas');