

export const initialContactState = [
    
    {
        nombre: 'Pepe',
        id: 1,
        ultima_conexion: 'Hoy 17:30',
        estado: 'Baila y se feliz que la vida es una.',
        telefono: '+54 9 11 5555-0101',
        foto: '/avatars/pepe.svg',
        no_leido: true,
        mensajes: [
            {
                autor: 'YO',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 15:30"
            },
            {
                autor: 'Pepe',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 16:30"
            },
            {
                autor: 'YO',
                contenido: "Que tal?",
                estado: "RECIBIDO",
                fecha: "Hoy a las 19:30"
            }
        ]
    },
    {
        nombre: 'Maria',
        id: 2,
        ultima_conexion: 'Hoy 14:30',
        estado: 'Siempre de dia',
        telefono: '+54 9 11 5555-0102',
        foto: '/avatars/maria.svg',
        favorito: true,
        mensajes: [
            {
                autor: 'YO',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 15:30"
            },
            {
                autor: 'Maria',
                contenido: "Hola!",
                estado: "VISTO",
                fecha: "Hoy a las 16:30"
            },
            {
                autor: 'YO',
                contenido: "sigsag?",
                estado: "RECIBIDO",
                fecha: "Hoy a las 19:30"
            }
        ]
    },
    {
        nombre: 'Familia',
        id: 3,
        ultima_conexion: 'Ayer 20:15',
        estado: 'Grupo · 4 participantes',
        foto: '/avatars/familia.svg',
        esGrupo: true,
        no_leido: true,
        mensajes: [
            {
                autor: 'Mamá',
                contenido: "¿Nos vemos el domingo?",
                estado: "RECIBIDO",
                fecha: "Ayer a las 20:15"
            },
            {
                autor: 'Papá',
                contenido: "Sí, yo llevo la comida.",
                estado: "RECIBIDO",
                fecha: "Ayer a las 20:18"
            }
        ]
    }
]

/* 
Todo archivo JS podria ser JSX 
TODO ARCHIVO JSX NO SIEMPRE ES COMPATIBLE CON JS
*/
