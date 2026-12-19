var Module = typeof Module !== "undefined" ? Module : {};
Module.preRun = Module.preRun || [];
Module.preRun.push(function () {
  FS.mkdir("/persist");
  FS.mount(IDBFS, {}, "/persist");
  addRunDependency("raycaster-map-storage");
  FS.syncfs(true, function (error) {
    if (error) {
      console.warn("Could not restore the saved map:", error);
    }
    if (!FS.analyzePath("/persist/custom_map.txt").exists) {
      FS.writeFile("/persist/custom_map.txt", FS.readFile("/seed/default_map.txt"));
    }
    FS.chdir("/persist");
    removeRunDependency("raycaster-map-storage");
    setInterval(function () {
      FS.syncfs(false, function (syncError) {
        if (syncError) console.warn("Could not persist map changes:", syncError);
      });
    }, 1500);
  });
});
