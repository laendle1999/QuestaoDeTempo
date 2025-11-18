# 🏐 WhatsApp Vôlei Auto-Inscrição Bot
Automatically adds Marcelo WH and Bruno WH to the current volleyball list on WhatsApp

This project contains two automation options:

✔ JavaScript version – runs directly inside Chrome DevTools Console, no installation needed

✔ Python version – uses Selenium to automate WhatsApp Web programmatically

Both versions detect the last message in a group chat, extract the current list of players, find the last number, and automatically append:

N+1 – Marcelo WH  
N+2 – Bruno WH


The script is designed specifically to help us automatically add our names to the weekly volleyball list when the group becomes unlocked.

⚠️ Important Notes

This is only for our own group, and only to add our own names.

It does not bypass WhatsApp permissions.

It only works when you're allowed to send messages.

It never interacts with messages from others beyond reading them.

-----------------------------------------
🚀 1. JavaScript Version (Chrome Console)
-----------------------------------------
✔ No installation required
✔ Runs directly inside WhatsApp Web
✔ Automatically waits for the group to unlock
✔ Reads the full multiline message properly
✔ Removes unwanted blank lines
✔ Appends our names correctly
▶️ How to Run

Open WhatsApp Web in Chrome

Open the Vôlei group

Press F12 to open DevTools

Go to Console tab

Paste the full script

Press Enter

The script will:

Watch the group

Wait while “Only admins can send messages” is active

As soon as the group unlocks:

Read the full list message

Clean blank lines

Detect last number

Append Marcelo WH and Bruno WH

Send the updated list automatically

-----------------------------------------
🐍 2. Python Version (Selenium Automation)
-----------------------------------------
✔ Automates WhatsApp Web using Python
✔ Can run on a computer automatically
✔ Good for scheduled execution
✔ Uses official browser automation
▶️ Requirements

Install dependencies:

pip install selenium webdriver-manager


Download the full script (not included here unless you ask, but I can generate it anytime).

▶️ How to Use

Run the Python script:

python auto_volei.py


The browser will open WhatsApp Web

Scan the QR code if needed

Script will automatically:

Open the correct group

Wait until unlocked

Read the last message

Extract list numbers

Append Marcelo WH and Bruno WH

Send the message

📌 Why This Exists

Every week, our Vôlei group opens a new list:

1 - Jogador…
2 - Jogador…
…


But the group often opens at random times, and spots fill up quickly.

This project ensures our names are always added immediately, even if we’re away from the phone.

💡 Tips

You can also modify the script to add other names

Or adjust it to detect empty slots

Or renumber the list automatically

Or prevent duplicates

Just ask and I can upgrade it
