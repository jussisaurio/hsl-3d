// Shared rigid-body pose for the coach model and its close-up camera.
export function coachGrade(v, yaw, length, ground, level) {
  const half = length * 0.39,
    dx = Math.sin(yaw),
    dz = Math.cos(yaw);
  const front = ground(v.x - dx * half, v.z - dz * half);
  const back = ground(v.x + dx * half, v.z + dz * half);
  return {
    slope: Math.atan2(front - back, half * 2),
    bank: Math.atan2(
      ground(v.x + dz, v.z - dx) - ground(v.x - dz, v.z + dx),
      2,
    ),
    level: Math.max(level, (front + back) * 0.5),
  };
}
