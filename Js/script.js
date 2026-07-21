/*==========================================================
                    KNOW YOUR CYBER
                MAIN APPLICATION SCRIPT
------------------------------------------------------------
Author: Michael Smith

Description:
Controls all interactive functionality for the website.

Features
--------
• Animated cyber particle background
• Interactive mouse glow
• Dynamic JSON database
• Search & filter
• Animated counters
• Terminal typing animation
• Scroll animations
• HUD effects
==========================================================*/



/*==========================================================
                    GLOBAL VARIABLES
==========================================================*/

const canvas = document.getElementById("particleCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

const cursorGlow = document.querySelector(".cursor-glow");

let particles = [];
let breaches = [];

const PARTICLE_COUNT = 80;

const mouse = {

    x:null,
    y:null

};



/*==========================================================
                    CANVAS SETUP
==========================================================*/

function resizeCanvas(){

    if(!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener(

    "resize",

    resizeCanvas

);

resizeCanvas();



/*==========================================================
                    PARTICLE CLASS
==========================================================*/

class Particle{

    constructor(){

        this.reset();

    }



    reset(){

        this.x = Math.random()*canvas.width;

        this.y = Math.random()*canvas.height;

        this.size = Math.random()*2.5+1;

        this.speedX = (Math.random()-.5)*0.45;

        this.speedY = (Math.random()-.5)*0.45;

        const colours=[

            "#00ffff",
            "#00ff88",
            "#00bfff",
            "#7b2cff",
            "#b100ff"

        ];

        this.colour=

        colours[

            Math.floor(

                Math.random()*colours.length

            )

        ];

    }



    update(){

        this.x += this.speedX;

        this.y += this.speedY;



        if(

            this.x < -20 ||

            this.x > canvas.width+20 ||

            this.y < -20 ||

            this.y > canvas.height+20

        ){

            this.reset();

        }

    }



    draw(){

        ctx.beginPath();

        ctx.arc(

            this.x,

            this.y,

            this.size,

            0,

            Math.PI*2

        );

        ctx.fillStyle=this.colour;

        ctx.shadowColor=this.colour;

        ctx.shadowBlur=8;

        ctx.fill();

    }

}



/*==========================================================
                CREATE PARTICLE SYSTEM
==========================================================*/

if(canvas){

    for(

        let i=0;

        i<PARTICLE_COUNT;

        i++

    ){

        particles.push(

            new Particle()

        );

    }

}



/*==========================================================
            DRAW CONNECTION LINES
==========================================================*/

function connectParticles(){

    for(

        let a=0;

        a<particles.length;

        a++

    ){

        for(

            let b=a;

            b<particles.length;

            b++

        ){

            const dx=

            particles[a].x-

            particles[b].x;

            const dy=

            particles[a].y-

            particles[b].y;

            const distance=

            Math.sqrt(

                dx*dx+

                dy*dy

            );

            if(distance<90){

                ctx.beginPath();

                ctx.strokeStyle=

                `rgba(

                    0,

                    255,

                    255,

                    ${1-distance/140}

                )`;

                ctx.lineWidth=.6;

                ctx.moveTo(

                    particles[a].x,

                    particles[a].y

                );

                ctx.lineTo(

                    particles[b].x,

                    particles[b].y

                );

                ctx.stroke();

            }

        }

    }

}



/*==========================================================
                MOUSE TRACKING
==========================================================*/

document.addEventListener(

    "mousemove",

    function(event){

        mouse.x=event.clientX;

        mouse.y=event.clientY;

        if(cursorGlow){

            cursorGlow.style.left=

            mouse.x+"px";

            cursorGlow.style.top=

            mouse.y+"px";

        }

    }

);



/*==========================================================
            PARTICLE INTERACTION
==========================================================*/

function particleInteraction(){

    particles.forEach(

        particle=>{

            if(

                mouse.x===null ||

                mouse.y===null

            ) return;

            const dx=

            particle.x-

            mouse.x;

            const dy=

            particle.y-

            mouse.y;

            const distance=

            Math.sqrt(

                dx*dx+

                dy*dy

            );

            if(distance<100){

                const force=

                (100-distance)/100;

                particle.x+=

                (dx/distance)

                *force

                *2;

                particle.y+=

                (dy/distance)

                *force

                *2;

            }

        }

    );

}



/*==========================================================
                MAIN ANIMATION LOOP
==========================================================*/

function animateParticles(){

    if(

        !canvas ||

        !ctx

    ) return;

    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    particleInteraction();

    particles.forEach(

        particle=>{

            particle.update();

            particle.draw();

        }

    );

    connectParticles();

    requestAnimationFrame(

        animateParticles

    );

}

animateParticles();

/*==========================================================
                TERMINAL BOOT ANIMATION
==========================================================*/

const terminalLines =

document.querySelectorAll(

".terminal-text"

);

function startTerminalBoot(){

    if(

        terminalLines.length===0

    ) return;

    terminalLines.forEach(

        line=>{

            line.style.opacity="0";

        }

    );

    terminalLines.forEach(

        (line,index)=>{

            setTimeout(()=>{

                line.style.opacity="1";

                typeWriter(

                    line

                );

            },

            index*800

            );

        }

    );

}



/*==========================================================
                TYPEWRITER EFFECT
==========================================================*/

function typeWriter(element){

    const message=

    element.textContent;

    element.textContent="";

    let character=0;

    function type(){

        if(

            character<message.length

        ){

            element.textContent +=

            message.charAt(

                character

            );

            character++;

            setTimeout(

                type,

                35

            );

        }

    }

    type();

}

window.addEventListener(

"load",

startTerminalBoot

);



/*==========================================================
                LOAD BREACH DATABASE
==========================================================*/

fetch(

"data/breaches.json"

)

.then(

response=>response.json()

)

.then(

data=>{

    breaches=data;

    displayBreaches(

        breaches

    );

    updateCounter();

}

)

.catch(

error=>{

console.error(

"Unable to load JSON",

error

);

}

);



/*==========================================================
                DISPLAY BREACHES
==========================================================*/

function displayBreaches(data){

const container=

document.getElementById(

"breachResults"

);

if(!container) return;

container.innerHTML="";

if(data.length===0){

container.innerHTML=

`

<p class="no-results">

No breach records found.

</p>

`;

return;

}

data.forEach(

breach=>{

container.innerHTML +=

`

<article class="breach-card">

<h3>

${breach.company}

</h3>

<p>

<strong>

Year

</strong>

: ${breach.year}

</p>

<p>

<strong>

Attack Type

</strong>

: ${breach.attackType}

</p>

<p>

<strong>

Records Exposed

</strong>

: ${breach.recordsExposed}

</p>

<p>

${breach.description}

</p>

<span class="severity ${breach.severity}">

${breach.severity}

</span>

</article>

`;

}

);

/*==========================================================
        REVEAL DYNAMIC BREACH CARDS
==========================================================*/

const newBreachCards = document.querySelectorAll(".breach-card");

newBreachCards.forEach(

card=>{

card.classList.add(

"show"

);

}

);

}



/*==========================================================
                SEARCH & FILTER
==========================================================*/

const searchInput=

document.getElementById(

"searchInput"

);

const severityFilter=

document.getElementById(

"severityFilter"

);

function filterBreaches(){

if(

!searchInput||

!severityFilter

) return;

const search=

searchInput.value

.toLowerCase();

const severity=

severityFilter.value;

const filtered=

breaches.filter(

breach=>{

const matchesSearch=

breach.company

.toLowerCase()

.includes(search)

||

breach.attackType

.toLowerCase()

.includes(search)

||

breach.year

.toString()

.includes(search);

const matchesSeverity=

severity==="all"

||

breach.severity===severity;

return matchesSearch && matchesSeverity;

}

);

displayBreaches(

filtered

);

}

if(searchInput){

searchInput.addEventListener(

"input",

filterBreaches

);

}

if(severityFilter){

severityFilter.addEventListener(

"change",

filterBreaches

);

}

/*==========================================================
                BREACH COUNTER
==========================================================*/

function updateCounter(){

    const counter=

    document.getElementById(

    "breachCounter"

    );

    if(!counter) return;

    let current=0;

    const target=

    breaches.length;

    const timer=

    setInterval(()=>{

        current++;

        counter.textContent=

        current;

        if(

            current>=target

        ){

            clearInterval(

                timer

            );

        }

    },120);

}



/*==========================================================
                SCROLL REVEAL ANIMATION
==========================================================*/

const revealElements=

document.querySelectorAll(

".glass-card,.feature-card,.breach-card,.advice-card"

);

function revealOnScroll(){

    const trigger=

    window.innerHeight*0.85;

    revealElements.forEach(

        element=>{

            const top=

            element

            .getBoundingClientRect()

            .top;

            if(

                top<trigger

            ){

                element.classList.add(

                    "show"

                );

            }

        }

    );

}

window.addEventListener(

"scroll",

revealOnScroll

);

revealOnScroll();



/*==========================================================
                CARD TILT EFFECT
==========================================================*/

const cards=

document.querySelectorAll(

".glass-card,.feature-card,.breach-card,.advice-card"

);

cards.forEach(

card=>{

card.addEventListener(

"mousemove",

function(event){

const rect=

card.getBoundingClientRect();

const x=

event.clientX-

rect.left;

const y=

event.clientY-

rect.top;

const rotateY=

((x/rect.width)-0.5)

*18;

const rotateX=

((y/rect.height)-0.5)

*-18;

card.style.transform=

`

perspective(900px)

rotateX(${rotateX}deg)

rotateY(${rotateY}deg)

translateY(-10px)

`;

}

);

card.addEventListener(

"mouseleave",

function(){

card.style.transform=

`

perspective(900px)

rotateX(0deg)

rotateY(0deg)

translateY(0px)

`;

}

);

}

);



/*==========================================================
                LIVE THREAT STATUS
==========================================================*/

const threatLevels=[

"LOW",

"MEDIUM",

"HIGH",

"CRITICAL"

];

const threatColours=[

"#00ff88",

"#ffd500",

"#ff8800",

"#ff0044"

];

function animateThreatLevel(){

const threat=

document.getElementById(

"threatLevel"

);

if(!threat) return;

let index=2;

setInterval(()=>{

index++;

if(

index>=threatLevels.length

){

index=0;

}

threat.textContent=

threatLevels[index];

threat.style.color=

threatColours[index];

threat.style.textShadow=

`

0 0 12px ${threatColours[index]},

0 0 30px ${threatColours[index]}

`;

},4500);

}

animateThreatLevel();



/*==========================================================
                FLOATING GLOW ORBS
==========================================================*/

const glowOrbs=

document.querySelectorAll(

".glow-orb"

);

glowOrbs.forEach(

(orb,index)=>{

let angle=

Math.random()*360;

setInterval(()=>{

angle+=0.5+(index*0.2);

orb.style.transform=

`

translate(

${Math.sin(angle/20)*18}px,

${Math.cos(angle/25)*18}px

)

`;

},20);

}

);