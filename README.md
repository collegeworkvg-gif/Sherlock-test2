# Sherlock Holmes Grammar Quest

An interactive, high-stakes grammar testing application designed with a peaceful beach theme and robust anti-cheat measures.

## Features
- **Dynamic NLP**: Uses `compromise.js` to accurately identify adjectives and prepositions from a 2000+ word Sherlock Holmes corpus.
- **Scoring Engine**: 1 point per correct answer, -1 point per 2 wrong answers.
- **Automated Feedback**: Web Speech API shouts "Correct" or "Wrong" upon selection.
- **Milestones**: Special recognition every 50 points and a "Qualified" badge at 500 points.
- **Anti-Cheat**: 
    - **Visibility Protection**: Test restarts if the user switches tabs or minimizes the window.
    - **Attempt Limit**: Hard limit of 3 attempts per device.
- **Real-time Monitoring**: Heartbeat system sends progress to a Google Sheet every 30 seconds.
- **Beach UI**: Relaxing aesthetic with animated waves and soft ocean colors.

## Prerequisites
- A modern web browser (Chrome, Firefox, Edge, or Safari).
- A Google Account (for the Sheets backend).

## Setup Instructions

### 1. Google Sheets Backend
1. Create a new [Google Sheet](https://sheets.new).
2. Go to `Extensions` > `Apps Script`.
3. Copy the content of `Google_Apps_Script.gs` from this project into the editor.
4. Click `Deploy` > `New Deployment`.
5. Configuration:
    - **Type**: Web App
    - **Execute as**: Me
    - **Who has access**: Anyone
6. Click **Deploy** and authorize the script.
7. Copy the provided **Web App URL**.

### 2. Configure Web App
1. Open `script.js`.
2. Locate the variable `GOOGLE_SCRIPT_URL` at the top.
3. Paste your copied Web App URL inside the quotes.

### 3. Run the App
1. Simply open `index.html` in your browser.
2. Enter your name, roll number, and date to begin.

## Project Structure
- `index.html`: Main structure and UI components.
- `style.css`: Beach-themed styles and animations.
- `script.js`: Core game logic, scoring, and data sync.
- `Google_Apps_Script.gs`: Backend logic for Google Sheets.

## Troubleshooting
- **Audio not working**: Ensure your browser's "Autoplay" or "Sound" settings allow the site to play audio. Speech synthesis usually requires one user interaction (like clicking "Begin Adventure") to activate.
- **Data not showing in Sheets**: Ensure the Web App URL is correct and you selected "Anyone" in the deployment settings.
- **Test restarts**: Remember that clicking away from the browser window or opening a new tab will trigger the anti-cheat restart.
