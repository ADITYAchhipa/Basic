const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const snapButton = document.getElementById('snap');

// Access webcam
async function initCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (err) {
        console.error('Error accessing webcam: ', err);
    }
}

// Take picture
function takePicture() {
    const context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
}

// Initialize camera when the page loads
window.addEventListener('load', () => {
    initCamera();
});

// Event listener for the snap button
snapButton.addEventListener('click', () => {
    takePicture();
});
