// Formas [columnas, filas] que cierran la grilla sin huecos: grupos de 5
// (una foto grande 2x2 + cuatro chicas) y el resto ajustado al ancho.
const REST = {
  4: { 1: [[4, 1]], 2: [[2, 1], [2, 1]], 3: [[2, 1], [1, 1], [1, 1]], 4: [[1, 1], [1, 1], [1, 1], [1, 1]] },
  2: { 1: [[2, 1]], 2: [[1, 1], [1, 1]], 3: [[2, 1], [1, 1], [1, 1]], 4: [[1, 1], [1, 1], [1, 1], [1, 1]] },
}

export function shapesFor(count, cols) {
  const shapes = []
  while (count - shapes.length >= 5) shapes.push([2, 2], [1, 1], [1, 1], [1, 1], [1, 1])
  const rest = REST[cols][count - shapes.length]
  return rest ? shapes.concat(rest) : shapes
}
