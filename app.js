const generateBtn = document.getElementById('generate-btn');
const qrInput = document.getElementById('qr-input');
const qrCode = document.getElementById('qr-code');
const downloadBtn = document.getElementById('download-qr');

generateBtn.addEventListener('click', () => {
  const inputValue = qrInput.value.trim();
  if (!inputValue) return;

  const qrUrl = https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(inputValue)};

  qrCode.innerHTML = <img src="${qrUrl}" alt="QR Code">;
  qrCode.style.display = 'flex';
  downloadBtn.style.display = 'block';

  downloadBtn.onclick = () => {
    const link = document.createElement('a');
    link.href = qrUrl;
    link.download = "qr-code.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
});
