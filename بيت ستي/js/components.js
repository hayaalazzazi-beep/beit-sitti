AFRAME.registerComponent('teleport-spot', {
  init: function () {
    var spot = this.el;

    spot.addEventListener('click', function () {
      var rig = document.querySelector('#rig');
      var clickSound = document.querySelector('#clickSound');
      var target = spot.getAttribute('position');

      rig.setAttribute('position', { x: target.x, y: 0, z: target.z });

      if (clickSound && clickSound.components.sound) {
        clickSound.components.sound.playSound();
      }
    });
  }
});
