export function isMutant(dna: string[]): boolean {
  const N = dna.length;
  let sequences = 0;

  const matrix = dna.map((row) => row.split(""));

  const directions = [
    { x: 1, y: 0 },   // Horizontal
    { x: 0, y: 1 },   // Vertical
    { x: 1, y: 1 },   // Diagonal derecha
    { x: 1, y: -1 },  // Diagonal izquierda
  ];

  const check = (x: number, y: number, dx: number, dy: number): boolean => {
    const letter = matrix[x][y];
    let count = 0;

    for (let i = 0; i < 4; i++) {
      const nx = x + dx * i;
      const ny = y + dy * i;

      if (nx < 0 || ny < 0 || nx >= N || ny >= N) return false;
      if (matrix[nx][ny] !== letter) return false;

      count++;
    }

    return count === 4;
  };

  for (let x = 0; x < N; x++) {
    for (let y = 0; y < N; y++) {
      for (const d of directions) {
        if (check(x, y, d.x, d.y)) {
          sequences++;
          if (sequences > 1) return true;
        }
      }
    }
  }

  return false;
}
