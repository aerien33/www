function draft(p) {
    let container;
    let light_purple = "#DBC9ED";
    let mid_purple = "#AD85D6";
    let dark_purple = "#52297A";
    let white = "#ffffff";
    let black = "#000000";

    let bg_color = white;
    let color = black;
    let border_color = light_purple;
    let border_size = 4;
    let circle_size = 12;

    const darkModeMql = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    if (darkModeMql && darkModeMql.matches) {
        bg_color = mid_purple;
        border_color = dark_purple;
    } else {
        bg_color = white;
        border_color = light_purple;
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
        const newColorScheme = event.matches ? "dark" : "light";
        if (newColorScheme === "dark") {
            bg_color = mid_purple;
            border_color = dark_purple;
        } else {
            bg_color = white;
            border_color = light_purple;
        }
    });

    p.setup = async function () {
        container = document.getElementById('canvas');
        p.createCanvas(p.constrain((container.clientWidth - 25) * 0.5, 150, 450), p.constrain((container.clientWidth - 25) * 0.45, 200, 600));
        p.textFont("Trebuchet MS");

        data = await p.loadJSON('js/data.json');
    }

    p.windowResized = function () {
        p.createCanvas(p.constrain((container.clientWidth - 25) * 0.5, 150, 450), p.constrain((container.clientWidth - 25) * 0.5, 200, 600));
        p.background(bg_color);
    };

    p.draw = function () {
        p.background(bg_color);

        p.stroke(border_color);
        p.strokeWeight(border_size);
        p.line(0, 0, 0, p.height);
        p.line(0, 0, p.width, 0);
        p.line(p.width, 0, p.width, p.height);
        p.line(0, p.height, p.width, p.height);

        p.fill(color);
        p.strokeWeight(0);
        for (let i = 0; i < data.length; i++) {
            let pos_y = p.map(i + 1, 0, data.length + 1, 0, p.height);
            let pos_x_title = (p.width - data[i].habit.length * 5) / 2;
            let pos_y_title = pos_y - 10;
            p.text(data[i].habit, pos_x_title, pos_y_title);

            for (let j = 0; j < data[i].done; j++) {
                let pos_x_box = p.map(j + 1, 0, data[i].times + 1, 0, p.width);
                let pos_y_box = pos_y_title + 20;
                p.circle(pos_x_box, pos_y_box, circle_size)
            }
        }
    }

    p.mousePressed = function () {
        if (p.mouseX > 0 && p.mouseX < p.width && p.mouseY > 0 && p.mouseY < p.height) {
            let i = p.floor(p.map(p.mouseY, 0, p.height, 0, data.length));
            countDone(i);
        }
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