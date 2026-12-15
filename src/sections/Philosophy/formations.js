// Formaciones de la pizarra en una cancha horizontal de 105 x 68 que ataca hacia la derecha.
//  p: jugadores [x, y] (el primero es el arquero) · a: flechas [índice jugador, x, y]
//  pass: cadena de pases (índices) · zone: rectángulo [x, y, ancho, alto] · ball: [x, y]
export const PITCH_W = 105
export const PITCH_H = 68

export const FORMATIONS = {
  estructura: {
    tag: '4-2-3-1 → 3-2-5',
    p: [[6, 34], [24, 10], [21, 26], [21, 42], [24, 58], [40, 25], [40, 43], [58, 11], [56, 34], [58, 57], [77, 34]],
    a: [[1, 44, 20], [4, 44, 48], [7, 74, 6], [9, 74, 62]],
  },
  linea343: {
    tag: '3-4-3',
    p: [[6, 34], [22, 16], [20, 34], [22, 52], [42, 6], [40, 25], [40, 43], [42, 62], [66, 12], [71, 34], [66, 56]],
    a: [[4, 60, 4], [7, 60, 64]],
  },
  posesion: {
    tag: 'Salida limpia',
    p: [[6, 34], [24, 10], [20, 27], [20, 41], [24, 58], [38, 30], [42, 44], [58, 14], [57, 34], [60, 55], [78, 30]],
    pass: [0, 2, 5, 8, 7, 10],
  },
  presion: {
    tag: 'Bloque alto',
    p: [[14, 34], [46, 12], [44, 28], [44, 40], [46, 56], [60, 26], [60, 44], [76, 12], [74, 34], [76, 56], [88, 30]],
    a: [[8, 88, 22], [10, 92, 34], [7, 86, 16]],
    zone: [70, 6, 33, 56],
    ball: [93, 24],
  },
}
