const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let previousFrame = null;
let motionDetected = false;
const threshold = 50; // Adjust based on sensitivity

navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
    return video.play();
  })
  .catch(error => {
    console.error('Error accessing webcam:', error);
  });

function processVideo() {
  if (video.readyState === video.HAVE_ENOUGH_DATA) {
    const width = video.videoWidth;
    const height = video.videoHeight;
    canvas.width = width;
    canvas.height = height;

    ctx.drawImage(video, 0, 0);
    const currentFrame = ctx.getImageData(0, 0, width, height).data;

    if (previousFrame) {
      motionDetected = compareFrames(currentFrame, previousFrame);
    }

    previousFrame = currentFrame;
    drawMotion(motionDetected);
    requestAnimationFrame(processVideo);
  }
}

function compareFrames(currentFrame, previousFrame) {
  let diffCount = 0;

  for (let i = 0; i < currentFrame.length; i += 4) {
    const pixelDiff = Math.abs(currentFrame[i] - previousFrame[i]) +
                     Math.abs(currentFrame[i + 1] - previousFrame[i + 1]) +
                     Math.abs(currentFrame[i + 2] - previousFrame[i + 2]);

    if (pixelDiff > threshold) {
      diffCount++;
    }
  }

  return diffCount > (currentFrame.length / 100); // Adjust based on area
}

function drawMotion(isMotion) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (isMotion) {
    ctx.fillStyle = 'rgba(255, 0, 0, 0.3)'; // Semi-transparent red
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    console.log('Motion detected!');
  }
}

requestAnimationFrame(processVideo);
