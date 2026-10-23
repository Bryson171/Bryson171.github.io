 $(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(118, 0, 233)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
  toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(0, 200, 100, 12);
createPlatform(450, 50, 20, 300);
createPlatform(250, 350, 350, 20);
createPlatform(150, 450, 120, 20);
createPlatform(250, 350, 20, 100);
createPlatform(150, 450, 20, 170);
createPlatform(300, 700, 200, 40);
createPlatform(550, 650, 60, 40);
createPlatform(650, 600, 60, 40);
createPlatform(750, 650, 60, 40);
createPlatform(800, 700, 250, 40);
createPlatform(1000, 450, 50, 250);
createPlatform(800, 500, 200, 40);
createPlatform(700, 400, 50, 30);
createPlatform(470, 320, 40, 50);
createPlatform(700, 200, 40, 
20);
createPlatform(800, 250, 40, 20);
createPlatform(900, 300, 40, 20);
createPlatform(1000, 350, 40, 20);
createPlatform(1100, 50, 2000, 20);
createPlatform(1050, 550, 190, 20);


    // TODO 3 - Create Collectables
createCollectable("database", 100, 250);
createCollectable("database", 500, 300);
createCollectable("database", 900, 600);
createCollectable("database", 1100, 650)


    
    // TODO 4 - Create Cannons
createCannon("right", 200, 1000);
createCannon("top", 500, 1000);
createCannon("top", 1000, 1000);
    
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
