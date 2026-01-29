const num = localStorage.getItem("numPlayers");
const n = Number(num);
let scores = new Array(n+1).fill(0);
let turn = new Array(n+1).fill(0);
let cur_player = 1;
let timeinterval;
let timeleft = 10;
const dice = document.getElementById("dice");

const container = document.getElementById("p-container");
create(n);
enable();
starttimer();

function create(n){
    for(let i = 1; i <= n; i++){
        const playerBox = document.createElement("div");
        playerBox.className = "p-box";
        playerBox.id = "player" + i;

        const heading = document.createElement("h2");
        heading.innerText = "Player " + i;
        
        const score =document.createElement("p");
        score.innerHTML = `Score: <span id = "score${i}">0</span>`;

        const btn = document.createElement("button");
        btn.innerText = "Roll Dice";
        btn.disabled = true;
        btn.setAttribute("onclick", `rollDice(${i})`);

        const table = document.createElement("table");
        table.innerHTML = `
        <thead>
            <tr>
                <th>S.No</th>
                <th>Dice Value</th>
                <th>Score</th>
            </tr>
        </thead>
        <tbody id = "table${i}"></tbody>
        `;

        playerBox.appendChild(heading);
        playerBox.appendChild(score);
        playerBox.appendChild(btn);
        playerBox.appendChild(table);

        container.appendChild(playerBox);
    }
}

function rollDice(player){
    if(player != cur_player){
        return;
    }

    const val = Math.floor(Math.random() * 6) + 1;
    document.getElementById("dice").src = `dice${val}.png`;
    let cur = val + scores[player];

    if(cur > 100){
        nextturn();
        return;
    }
    scores[player] = cur;
    document.getElementById(`score${player}`).innerText = cur;
    turn[player]++;
    const row = document.createElement("tr");
    row.innerHTML = `<td>${turn[player]}</td>
                     <td>${val}</td>
                     <td>${cur}</td>`;
    document.getElementById(`table${player}`).appendChild(row);

    if(cur === 100){
        clearInterval(timeinterval);
        alert(`🎉 Player ${player} Wins!`);
        localStorage.clear();
        window.location.href = "home.html";
        return;
    }
    nextturn();
}

function handletimeout(){
    const player = cur_player;
    turn[player]++;
    
    const row = document.createElement("tr");
    row.innerHTML =
    `<td>${turn[player]}</td>
     <td>-</td>
     <td>${scores[player]}</td>
    `;
    document.getElementById(`table${player}`).appendChild(row);
}

function nextturn(){
    clearInterval(timeinterval);
    cur_player++;
    if(cur_player > n){
        cur_player = 1;
    }
    enable();
    starttimer();
}

function enable(){
    const btn = document.querySelectorAll(".p-box button");
    btn.forEach(btn => btn.disabled = true);
    document.querySelector(`#player${cur_player} button`).disabled = false;
}

function starttimer(){
    timeleft = 10;
    document.getElementById("timer").innerText = `Time Left: ${timeleft}`;
    timeinterval = setInterval(()=>{
        timeleft--;
        document.getElementById("timer").innerText = `Time Left : ${timeleft}s`;
        
        if(timeleft === 0){
            clearInterval(timeinterval);
            handletimeout();
            nextturn();
        }
    }, 1000);
}