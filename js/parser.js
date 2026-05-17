const fileInput = document.getElementById("file");
const salidaBloques = document.getElementById("salidaBloques");
const salidaVar = document.getElementById("salidaVariables");
const salidaGen = document.getElementById("salidaGeneral");
const botonCopy = document.getElementById("botonCopiar");


const OPCODES = { // Perdon, esta lista la hizo la IA, son 160 lineas y me tardaria varios meses si no...
    // 🟡 Eventos
    event_whenflagclicked: "when green flag clicked",
    event_whenkeypressed: "when key pressed",
    event_whenthisspriteclicked: "when this sprite clicked",
    event_whenstageclicked: "when stage clicked",
    event_whenbackdropswitchesto: "when backdrop switches to",
    event_whengreaterthan: "when greater than",
    event_whenbroadcastreceived: "when I receive",
    event_broadcast: "broadcast",
    event_broadcastandwait: "broadcast and wait",

    // 🔵 Movimiento
    motion_movesteps: "move steps",
    motion_turnright: "turn right",
    motion_turnleft: "turn left",
    motion_goto_menu: "go to menu",
    motion_gotoxy: "go to x y",
    motion_glideto_menu: "glide to menu",
    motion_glideto: "glide to",
    motion_glidesecstoxy: "glide secs to x y",
    motion_pointindirection: "point in direction",
    motion_pointtowards_menu: "point towards menu",
    motion_pointtowards: "point towards",
    motion_changexby: "change x by",
    motion_setx: "set x to",
    motion_changeyby: "change y by",
    motion_sety: "set y to",
    motion_ifonedgebounce: "if on edge, bounce",
    motion_setrotationstyle: "set rotation style",
    motion_xposition: "x position",
    motion_yposition: "y position",
    motion_direction: "direction",

    // 🟣 Apariencia
    looks_sayforsecs: "say for secs",
    looks_say: "say",
    looks_thinkforsecs: "think for secs",
    looks_think: "think",
    looks_switchcostumeto: "switch costume to",
    looks_costume: "costume menu",
    looks_nextcostume: "next costume",
    looks_switchbackdropto: "switch backdrop to",
    looks_backdrops: "backdrop menu",
    looks_nextbackdrop: "next backdrop",
    looks_changesizeby: "change size by",
    looks_setsizeto: "set size to",
    looks_changeeffectby: "change effect by",
    looks_seteffectto: "set effect to",
    looks_cleargraphiceffects: "clear graphic effects",
    looks_show: "show",
    looks_hide: "hide",
    looks_gotofrontback: "go to front back",
    looks_goforwardbackwardlayers: "go forward backward layers",
    looks_costumenumbername: "costume number name",
    looks_backdropnumbername: "backdrop number name",
    looks_size: "size",

    // 💗 Sonido
    sound_playuntildone: "play sound until done",
    sound_play: "start sound",
    sound_sounds_menu: "sounds menu",
    sound_stopallsounds: "stop all sounds",
    sound_changeeffectby: "change sound effect by",
    sound_seteffectto: "set sound effect to",
    sound_cleareffects: "clear sound effects",
    sound_changevolumeby: "change volume by",
    sound_setvolumeto: "set volume to",
    sound_volume: "volume",

    // 🟠 Control
    control_wait: "wait secs",
    control_repeat: "repeat times",
    control_forever: "forever",
    control_if: "if then",
    control_if_else: "if then",
    control_wait_until: "wait until",
    control_repeat_until: "repeat until",
    control_stop: "stop",
    control_start_as_clone: "when I start as a clone",
    control_create_clone_of: "create clone of",
    control_create_clone_of_menu: "create clone of menu",
    control_delete_this_clone: "delete this clone",

    // 🩵 Sensores
    sensing_touchingobject: "touching object",
    sensing_touchingobjectmenu: "touching object menu",
    sensing_touchingcolor: "touching color",
    sensing_coloristouchingcolor: "color is touching color",
    sensing_distanceto: "distance to",
    sensing_distancetomenu: "distance to menu",
    sensing_askandwait: "ask and wait",
    sensing_answer: "answer",
    sensing_keypressed: "key pressed",
    sensing_keyoptions: "key options menu",
    sensing_mousedown: "mouse down",
    sensing_mousex: "mouse x",
    sensing_mousey: "mouse y",
    sensing_setdragmode: "set drag mode",
    sensing_loudness: "loudness",
    sensing_timer: "timer",
    sensing_resettimer: "reset timer",
    sensing_of: "of property",
    sensing_of_object_menu: "of object menu",
    sensing_current: "current time",
    sensing_dayssince2000: "days since 2000",
    sensing_username: "username",

    // 💚 Operadores
    operator_add: "add",
    operator_subtract: "subtract",
    operator_multiply: "multiply",
    operator_divide: "divide",
    operator_random: "pick random",
    operator_gt: "greater than",
    operator_lt: "less than",
    operator_equals: "equals",
    operator_and: "and",
    operator_or: "or",
    operator_not: "not",
    operator_join: "join strings",
    operator_letter_of: "letter of string",
    operator_length: "length of string",
    operator_contains: "string contains",
    operator_mod: "mod",
    operator_round: "round",
    operator_mathop: "math operator",

    // 🟫 Variables y Listas
    data_variable: "variable reporter",
    data_setvariableto: "set variable to",
    data_changevariableby: "change variable by",
    data_showvariable: "show variable",
    data_hidevariable: "hide variable",
    data_listcontents: "list reporter",
    data_addtolist: "add to list",
    data_deleteoflist: "delete of list",
    data_deletealloflist: "delete all of list",
    data_insertatlist: "insert at list",
    data_replaceitemoflist: "replace item of list",
    data_itemoflist: "item of list",
    data_itemnumoflist: "item number of in list",
    data_lengthoflist: "length of list",
    data_listcontainsitem: "list contains item",
    data_showlist: "show list",
    data_hidelist: "hide list",

    // 🟥 Bloques Personalizados (Procedures)
    procedures_definition: "define custom block",
    procedures_call: "call custom block",
    argument_reporter_string_number: "argument string number",
    argument_reporter_boolean: "argument boolean",

    // 🧩 Tipos Sombra de Datos e Inputs Internos
    math_number: "number shadow",
    math_integer: "integer shadow",
    math_positive_number: "positive number shadow",
    math_whole_number: "whole number shadow",
    math_angle: "angle shadow",
    text: "text shadow",
    colour_picker: "color picker shadow"
};

fileInput.addEventListener('change', function(e) {
    //console.log("debug");
    var file = e.target.files[0];
    var zip = new JSZip();

    
    zip.loadAsync(file).then(function(contents) {// Cargar el archivo zip
        // Extraer el json
        return contents.file("project.json").async("string");
    }).then(function(text) {
        const proyecto = JSON.parse(text);
        //salida.innerText = proyecto;  //devuelve "[object Object]" porque no es un string sino un objeto
        for (const sprite of proyecto.targets) {
            console_log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - ");
            console_log("Sprite:" + sprite.name);
            const bloques = sprite.blocks;
            const topbloques = getTopLevelBlocks(bloques);
            for (const id of topbloques) {
                parseBlock(bloques, id)
                console_log(" ------------------ ")
            }
        }

    });
});

function parseBlock(bloques, id, indent = 0) {
    while (id) {
        let bloqueActual = bloques[id];
        if (!OPCODES[bloqueActual.opcode]) { 
            console.warn("Opcode no Registrado: " + bloqueActual.opcode + "\nPuede ser devido a una extensión o un error...");
            salidaBloques.innerText += bloqueActual.opcode + "\n";}
        else console_log(" ".repeat(indent) + OPCODES[bloqueActual.opcode]);

        if (bloqueActual.inputs?.SUBSTACK) {
            // console.log("Substack detectado");
            parseBlock(
                bloques,
                bloqueActual.inputs.SUBSTACK[1],
                indent + 4
            )
        }

        if (bloqueActual.inputs?.SUBSTACK2) {
            // console.log("Substack2 detectado");
            console_log(" ".repeat(indent) + "else");
            parseBlock(
                bloques,
                bloqueActual.inputs.SUBSTACK2[1],
                indent + 4
            )
        }
        id = bloqueActual.next;
    }
}
function getTopLevelBlocks(bloques) { 
    return Object.entries(bloques)
        .filter(([id, block]) => block.topLevel)
        .map(([id]) => id);
}

function console_log(text) {
    salidaBloques.innerText += text + "\n";
    console.log(text);
}

