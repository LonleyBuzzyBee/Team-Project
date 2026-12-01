export function getMapSector(position, width, unitSize) {
  return {
    x: Math.floor((position.x + unitSize / 2) / unitSize + width / 2),
    z: Math.floor((position.z + unitSize / 2) / unitSize + width / 2),
  };
}

export function isWallAt(position, map, unitSize) {
  const { x, z } = getMapSector(position, map.length, unitSize);
  return map[x]?.[z] !== 0;
}
