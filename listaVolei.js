console.log("WhatsApp auto-watch script started...");

function getMessageBox() {
  return document.querySelector("div[contenteditable='true'][data-tab='10']");
}

function isLocked() {
  // When locked, WhatsApp hides the input and shows a footer saying “Only admins can send messages”
  const footer = document.querySelector("footer div[role='textbox']");
  return !footer; // if no textbox, group is locked
}

function getLastIncomingMessage() {
    // Select all incoming message bubbles
const bubbles = document.querySelectorAll("div.message-in");

if (bubbles.length === 0) return null;

const lastBubble = bubbles[bubbles.length - 1];

// Get ALL text inside the bubble
const textEl = lastBubble.querySelector("span.selectable-text");

if (!textEl) return null;

// WhatsApp splits text across many <span>, so join them
let full = Array.from(textEl.querySelectorAll("span"))
                .map(s => s.innerText)
                .join("\n");

    return cleanMessage(full);
}


function sendMessage(text) {
  const box = getMessageBox();
  if (!box) {
    console.log("Message box not found (still locked?)");
    return;
  }

  box.focus();

  // Step 1 — Try PASTE (most reliable on WhatsApp)
  try {
    const dt = new DataTransfer();
    dt.setData("text/plain", text);
    const pasteEvt = new ClipboardEvent("paste", {
      clipboardData: dt,
      bubbles: true,
      cancelable: true
    });
    box.dispatchEvent(pasteEvt);
  } catch (e) {}

  // Step 2 — If paste didn't work, fallback
  if (!box.innerText.trim()) {
    box.innerHTML = text.replace(/\n/g, "<br>");
    box.dispatchEvent(new InputEvent("input", { bubbles: true }));
  }

  // ----------------------------------------------------
  // Step 3 — NEW: Try ALL send button selectors used by WA
  // ----------------------------------------------------

  const sendSelectors = [
    'span[data-icon="send"]',                // old
    'div[role="button"][aria-label*="Enviar"]', // BR PT
    'button[aria-label*="send"]',            // new button
    'button span[data-icon]',                // new icon container
    '[data-tab="11"] svg',                   // newer WA builds
  ];

  // let sendBtn = null;
  // for (const sel of sendSelectors) {
  //   const found = document.querySelector(sel);
  //   if (found && found.offsetParent !== null) {
  //     sendBtn = found.closest("button") || found;
  //     break;
  //   }
  // }

  // // Step 4 — If send button found, click it
  // if (sendBtn) {
  //   console.log("Clicking send button:", sendBtn);
  //   sendBtn.click();
  //   return;
  // }

  // ----------------------------------------------------
  // Step 5 — FINAL fallback: trigger real Enter key
  // ----------------------------------------------------
  console.warn("Send button not found. Using Enter key fallback.");

  box.dispatchEvent(
    new KeyboardEvent("keydown", {
      key: "Enter",
      code: "Enter",
      which: 13,
      keyCode: 13,
      bubbles: true,
      cancelable: true
    })
  );
}

function findSendButton() {
  const span = document.querySelector('span[data-icon="send"]');
  if (!span) return null;
  return span.closest('button') || span.parentElement;
}

function sendNow(box) {
  const btn = findSendButton();
  if (btn) {
    btn.click();
    return;
  }
  // fallback: enter key
  box.dispatchEvent(new KeyboardEvent("keydown", {
    bubbles: true,
    cancelable: true,
    key: "Enter",
    code: "Enter",
    which: 13,
    keyCode: 13
  }));
}

function findMessageBox() {
  const boxes = Array.from(document.querySelectorAll("div[contenteditable='true']"));
  let box = boxes.find(el => el.closest('footer'));
  if (!box) box = boxes.find(el => el.offsetParent !== null);
  return box || null;
}

function appendNamesToList(fullText) {
    const lines = fullText.split("\n");

    // find last numbered line
    let lastNumber = 0;
    for (const line of lines) {
      const match = line.trim().match(/^(\d+)\s*[-.]/);
      if (match) {
        lastNumber = Math.max(lastNumber, parseInt(match[1]));
      }
    }

    // append 2 new names
    const newLines = [
      `${lastNumber + 1} - marcelo Wellhub`,
      `${lastNumber + 2} - bruno Wellhub`
    ];

    return fullText + "\n" + newLines.join("\n");
  }

  function cleanMessage(text) {
    return text
      .replace(/\n{2,}/g, "\n")  // remove double/triple blank lines
      .replace(/[ \t]+$/gm, "")  // remove trailing spaces per line
      .trim();                    // remove extra space at start/end
  }



  const interval = setInterval(() => {
    if (isLocked()) {
      console.log("Group locked… waiting.");
      return;
    }

    console.log("Group unlocked!");

    const box = findMessageBox();

    const lastMsg = getLastIncomingMessage();
    console.log("Last message:", lastMsg);

    const reply = appendNamesToList(lastMsg); // ← NEW LINE

    sendMessage(reply);
    setTimeout(() => {
      sendNow(box);
      console.log("Message sent! Script stopped.");
      clearInterval(timer);
    }, 300);

    clearInterval(interval);
    console.log("Message sent and script stopped.");

}, 500);
