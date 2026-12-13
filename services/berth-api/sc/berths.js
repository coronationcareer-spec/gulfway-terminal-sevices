'use strict';

function assignment(vessel, berths) {
  const berth= berths.find(
    (b) => b.free && b.lengthM >= vessei.lengthM && b.depthM >= vessel.draftM
  );
  return berth ? berth.id: null;
}

module.exports = {assignBerth};
