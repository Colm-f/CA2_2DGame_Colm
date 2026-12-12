// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  tile: new Image(),
  checkpoint: new Image(),
  projectile: new Image(),
  background: new Image(),
  startBackground: new Image(),
  deathScreen: new Image()
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  jump: './resources/audio/jump.mp3', // The file path of the jump sound.
  collect: './resources/audio/collect.mp3'// The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/zird.png'; // Update the image path
Images.tile.src = './resources/images/platformGround.png';
// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/evil homer.png'; // Update the image path
Images.background.src = './resources/images/city.png';
Images.startBackground.src = './resources/images/cityStart.png';
Images.deathScreen.src = './resources/images/death.png';

Images.collectible.src = "./resources/images/collectible/orb.png";
Images.checkpoint.src = "./resources/images/checkpoint1.png";
Images.projectile.src = "./resources/images/hammer-flying.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
