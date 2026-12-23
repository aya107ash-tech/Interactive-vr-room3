const scene = document.querySelector('a-scene');

// الألوان: غيّر من هنا
const colors = {
  floor: '#D8C2A8',
  backWall: '#E8B4A0',
  sideWalls: '#8FAE9B',
  chair: '#D94B45',
  chairLegs: '#C93F39'
};

function addBox(parent, position, width, height, depth, color) {
  const box = document.createElement('a-box');
  box.setAttribute('position', position);
  box.setAttribute('width', width);
  box.setAttribute('height', height);
  box.setAttribute('depth', depth);
  box.setAttribute('color', color);
  parent.appendChild(box);
}

// الأرضية والحوائط
addBox(scene, '0 -0.05 -2', 5, 0.1, 4, colors.floor);
addBox(scene, '0 1.5 -4', 5, 3, 0.1, colors.backWall);
addBox(scene, '-2.5 1.5 -2', 0.1, 3, 4, colors.sideWalls);
addBox(scene, '2.5 1.5 -2', 0.1, 3, 4, colors.sideWalls);

// الكرسي: غيّر مكانه ودورانه من هنا
const chair = document.createElement('a-entity');
chair.id = 'chair';
chair.setAttribute('position', '-1.2 0 -2.8');
chair.setAttribute('rotation', '0 30 0');
scene.appendChild(chair);

addBox(chair, '0 0.5 0', 1, 0.1, 1, colors.chair);
addBox(chair, '0 1 -0.45', 1, 1, 0.1, colors.chair);

[[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].forEach(([x, z]) => {
  addBox(chair, `${x} 0.25 ${z}`, 0.1, 0.5, 0.1, colors.chairLegs);
});
