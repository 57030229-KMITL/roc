const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const captureBtn = document.getElementById('capture-btn');
const qrCodeContainer = document.getElementById('qr-code-container');
const qrcodeDiv = document.getElementById('qrcode');
const downloadLink = document.getElementById('download-link');

const constraints = {
    video: {
        width: 640,
        height: 480
    }
};

// Access webcam
async function init() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        window.stream = stream;
        video.srcObject = stream;
        console.log("Webcam access granted");
    } catch (e) {
        console.error(`navigator.getUserMedia error:${e.toString()}`);
        alert("Could not access webcam. Please allow camera access and refresh.");
    }
}

// Capture image
captureBtn.addEventListener('click', () => {
    qrCodeContainer.style.display = 'none'; // Hide previous QR code
    qrcodeDiv.innerHTML = ''; // Clear previous QR code
    
    const context = canvas.getContext('2d');
    canvas.width = constraints.video.width;
    canvas.height = constraints.video.height;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Show the captured image on the canvas for a moment
    canvas.style.display = 'block';
    video.style.display = 'none';
    
    const data = canvas.toDataURL('image/png');
    downloadLink.href = data; // Allow local download
    downloadLink.style.display = 'block';

    // Hide the canvas and show video again after a delay
    setTimeout(() => {
        canvas.style.display = 'none';
        video.style.display = 'block';
    }, 2000);

    // Send image to server
    uploadImage(data);
});

async function uploadImage(dataUrl) {
    console.log("Uploading image...");
    captureBtn.disabled = true;
    captureBtn.textContent = 'Uploading...';

    try {
        const response = await fetch('/upload', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ image: dataUrl }),
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.statusText}`);
        }

        const result = await response.json();
        console.log('Server response:', result);

        // For now, we just log the placeholder message.
        // In the next step, this 'result' will contain the Google Drive URL.
        // generateQRCode(result.url); 
        alert(result.message); // Alert the placeholder message

    } catch (error) {
        console.error('Upload failed:', error);
        alert('Upload failed. See console for details.');
    } finally {
        captureBtn.disabled = false;
        captureBtn.textContent = 'Take Picture';
    }
}

function generateQRCode(url) {
    if (!url) {
        console.error("No URL provided to generate QR code.");
        return;
    }
    qrcodeDiv.innerHTML = ''; // Clear previous QR code
    new QRCode(qrcodeDiv, {
        text: url,
        width: 256,
        height: 256,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
    qrCodeContainer.style.display = 'block';
}

// Initialize the app
init();
