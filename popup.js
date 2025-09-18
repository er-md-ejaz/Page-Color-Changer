
const redBtn = document.getElementById('redBtn');
const blueBtn = document.getElementById('blueBtn');
const greenBtn = document.getElementById('greenBtn');
const yellowBtn = document.getElementById('yellowBtn');

function changeBackgroundColor(color) {
  document.body.style.backgroundColor = color;
}

async function handleColorButtonClick(event) {

  const color = event.target.textContent.toLowerCase();

  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: changeBackgroundColor,
    args: [color], 
  });
}

redBtn.addEventListener('click', handleColorButtonClick);
blueBtn.addEventListener('click', handleColorButtonClick);
greenBtn.addEventListener('click', handleColorButtonClick);
yellowBtn.addEventListener('click', handleColorButtonClick);