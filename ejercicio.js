"use strict"

const futbolistas = [
    {
        nombre: "Lionel Messi",
        equipo: "Inter Miami",
        posicion: "Delantero",
        goles: 40,
        asistencias: 18,
        partidosJugados: 30,
        tarjetaAmarilla: 3,
        tarjetaRoja: 0
    },
    {
        nombre: "Cristiano Ronaldo",
        equipo: "Al Nassr",
        posicion: "Delantero",
        goles: 35,
        asistencias: 12,
        partidosJugados: 28,
        tarjetaAmarilla: 5,
        tarjetaRoja: 1
    },
    {
        nombre: "Kevin De Bruyne",
        equipo: "Manchester City",
        posicion: "Mediocampista",
        goles: 10,
        asistencias: 22,
        partidosJugados: 25,
        tarjetaAmarilla: 2,
        tarjetaRoja: 0
    },
    {
        nombre: "Virgil van Dijk",
        equipo: "Liverpool",
        posicion: "Defensa",
        goles: 5,
        asistencias: 3,
        partidosJugados: 27,
        tarjetaAmarilla: 4,
        tarjetaRoja: 1
    },
    {
        nombre: "Thibaut Courtois",
        equipo: "Real Madrid",
        posicion: "Portero",
        goles: 0,
        asistencias: 1,
        partidosJugados: 29,
        tarjetaAmarilla: 2,
        tarjetaRoja: 0
    },
    {
        nombre: "Erling Haaland",
        equipo: "Manchester City",
        posicion: "Delantero",
        goles: 45,
        asistencias: 5,
        partidosJugados: 30,
        tarjetaAmarilla: 3,
        tarjetaRoja: 0
    },
    {
        nombre: "Kylian Mbappé",
        equipo: "Paris Saint-Germain",
        posicion: "Delantero",
        goles: 42,
        asistencias: 10,
        partidosJugados: 29,
        tarjetaAmarilla: 2,
        tarjetaRoja: 0
    },
    {
        nombre: "Neymar Jr",
        equipo: "Al-Hilal",
        posicion: "Delantero",
        goles: 20,
        asistencias: 15,
        partidosJugados: 26,
        tarjetaAmarilla: 4,
        tarjetaRoja: 1
    }
];

 /*- ACT 1 - Realizar una función para filtrar los jugadores que tengan más de 20 goles  */

 function filtrarMas20Goles(){
    let arr=[];
    futbolistas.forEach((futbolista, indice )=>{
        if(futbolista.goles>=20){
            arr.push(futbolista);
        }
    });
    return arr;
 }

//- ACT 2 - Obtener el total de goles de todos los jugadores    

 function totalGoles(){
    let c=0;
    futbolistas.forEach(futbolista =>{
        c+=futbolista.goles;
    });
    return c;
 }

// ACT 3 - Ordenar los jugadores por asistencias (de mayor a menor)

function ordenarAsistencia(){
    for(let i=0; i<futbolistas.length-1; i++){
        for (let j=0; j<futbolistas.length-i-1; j++){
            if(futbolistas[j].asistencias<futbolistas[j+1].asistencias){
                let aux=futbolistas[j];
                futbolistas[j]=futbolistas[j+1];
                futbolistas[j+1]=aux;
            }
        }
    }
}

//ACT 4 - Contar tarjetas rojas y amarillas por equipo

function contarTarjetas(){
    const tarjetas = {} //un objeto en el q se guarda el equipo y las tarjetas amarillas y rojas
    futbolistas.forEach(futbolista => {
        let equipo= futbolista.equipo;

        if(!tarjetas[equipo]){
            tarjetas[equipo] = {
                cAmarillas:futbolista.tarjetaAmarilla,
                cRojas:futbolista.tarjetaRoja
            };
        }else{
            tarjetas[equipo].cAmarillas+=futbolista.tarjetaAmarilla;
            tarjetas[equipo].cRojas += futbolista.tarjetaRoja;
        }
    });

    return tarjetas;
}

// - ACT 5 - Obtener el promedio de goles por partido para cada jugador

function PromedioGolesPartido(){
    const promedioGoles = []; //introduciremos objetos con nombre y promedio de cada jugador en cada zona de memoria del array

    futbolistas.forEach((futbolista, indice) => {
        //let jugador= futbolista[indice];
        let promedio = futbolista.goles / futbolista.partidosJugados;

        const promedioJugadores = {
            nombre: futbolista.nombre,
            promedio: promedio
        };
        promedioGoles.push(promedioJugadores);
    });
    return promedioGoles;
}

//ACT 6 - Encontrar el jugador con más asistencias

function jugadorMasAsistencias(){
    let mayor = futbolistas[0];
    futbolistas.forEach(futbolista=>{
        if(futbolista.asistencias>mayor.asistencias){
            mayor = futbolista;
        }
    });
    return mayor;
}

//ACT 7 - Listar los nombres de los jugadores por posición
function listarPorPosicion(){
    const jugadoresPosicion = {};

    futbolistas.forEach(futbolista => {
        if(!jugadoresPosicion[futbolista.posicion]){
            jugadoresPosicion[futbolista.posicion]=[];
        }

        jugadoresPosicion[futbolista.posicion].push(futbolista.nombre);
    });
    return jugadoresPosicion;
}

console.log(filtrarMas20Goles());
console.log(totalGoles());
ordenarAsistencia();
console.log(futbolistas);
console.log(contarTarjetas());
console.log(PromedioGolesPartido());
console.log(jugadorMasAsistencias());
console.log(listarPorPosicion());