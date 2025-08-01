// JavaScript for the Dolphin–Fish Logic Puzzle.

document.addEventListener('DOMContentLoaded', () => {
  const dolphins = [
    { name: 'Fenchurch', img: 'images/dolphins/fenchurch.png' },
    { name: 'Zaphod', img: 'images/dolphins/zaphod.png' },
    { name: 'Ford', img: 'images/dolphins/ford.png' },
    { name: 'Arthur', img: 'images/dolphins/arthur.png' },
    { name: 'Slartibartfast', img: 'images/dolphins/slartibartfast.png' },
    { name: 'Agrajag', img: 'images/dolphins/agrajag.png' }
  ];

  const fish = [
    { name: 'Oolon Colluphid', img: 'images/fish/oolon_colluphid.png' },
    { name: 'Wowbagger', img: 'images/fish/wowbagger.png' },
    { name: 'Veet Voojagig', img: 'images/fish/veet_voojagig.png' },
    { name: 'Marvin', img: 'images/fish/marvin.png' },
    { name: 'Deep Thought', img: 'images/fish/deep_thought.png' },
    { name: 'Eddie', img: 'images/fish/eddie.png' }
  ];

  // Map of correct pairings. Keys are dolphin names, values are fish names.
  const correctPairs = {
    'Fenchurch': 'Oolon Colluphid',
    'Zaphod': 'Wowbagger',
    'Ford': 'Veet Voojagig',
    'Arthur': 'Marvin',
    'Slartibartfast': 'Deep Thought',
    'Agrajag': 'Eddie'
  };

  // Clues to display. These are intentionally worded to encourage logic rather than matching by sight.
  const clues = [
  "Fenchurch isn’t matched with the fish named after a philosopher, and her pair doesn’t have the big red eyes.",
  "Zaphod’s fish doesn’t have a name beginning with V, and neither of them believes in Deep Thought.",
  "The creature—dolphin or fish—in the trio with Marvin is adjacent in the grid to neither Arthur nor the one matched with Veet Voojagig.",
  "Ford’s pair is not named Marvin nor Eddie, and they are not in one of the outermost positions.",
  "The fish named Eddie is paired with neither Agrajag nor the dolphin next to Slartibartfast in the diagram.",
  "Deep Thought is matched with a dolphin whose name doesn’t share an initial with its fish."
];

  // Populate the clues list
  const cluesList = document.getElementById('clues-list');
  clues.forEach(clue => {
    const li = document.createElement('li');
    li.textContent = clue;
    cluesList.appendChild(li);
  });

  // Helper to shuffle an array (Fisher–Yates)
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Build the puzzle rows
  const container = document.getElementById('puzzle-container');
  dolphins.forEach(dolphin => {
    const row = document.createElement('div');
    row.className = 'dolphin-row';
    row.dataset.dolphin = dolphin.name;

    const img = document.createElement('img');
    img.src = dolphin.img;
    img.alt = dolphin.name;
    img.className = 'dolphin-image';
    row.appendChild(img);

    const nameSpan = document.createElement('span');
    nameSpan.textContent = dolphin.name;
    nameSpan.className = 'dolphin-name';
    row.appendChild(nameSpan);

    const select = document.createElement('select');
    select.className = 'fish-select';
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Select fish…';
    select.appendChild(defaultOption);
    // randomise fish order for each dolphin to prevent pattern matching
    const shuffledFish = shuffle(fish);
    shuffledFish.forEach(f => {
      const option = document.createElement('option');
      option.value = f.name;
      option.textContent = f.name;
      select.appendChild(option);
    });
    row.appendChild(select);

    container.appendChild(row);
  });

  // Populate the fish thumbnails
  const fishList = document.getElementById('fish-list');
  fish.forEach(f => {
    const fig = document.createElement('figure');
    const img = document.createElement('img');
    img.src = f.img;
    img.alt = f.name;
    fig.appendChild(img);
    const caption = document.createElement('figcaption');
    caption.textContent = f.name;
    fig.appendChild(caption);
    fishList.appendChild(fig);
  });

  // Add check answers behaviour
  const checkBtn = document.getElementById('check-btn');
  const resultEl = document.getElementById('result');
  checkBtn.addEventListener('click', () => {
    let correctCount = 0;
    const rows = document.querySelectorAll('.dolphin-row');
    rows.forEach(row => {
      row.classList.remove('correct', 'incorrect');
      const dolphinName = row.dataset.dolphin;
      const select = row.querySelector('select');
      const selectedFish = select.value;
      if (selectedFish && selectedFish === correctPairs[dolphinName]) {
        row.classList.add('correct');
        correctCount++;
      } else {
        row.classList.add('incorrect');
      }
    });
    if (correctCount === dolphins.length) {
  resultEl.textContent = "Your pattern-matching faculties have exceeded recommended planetary limits. As a reward, proceed immediately to Ed's house — preferably without turning into a penguin.";
    } else {
      resultEl.textContent = `You matched ${correctCount} of ${dolphins.length} correctly. Keep trying!`;
    }
  });
});