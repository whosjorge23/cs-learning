const lessonData = [
  {
    id: 'data-representation',
    title: 'How Computers Store Data',
    icon: '🔢',
    level: 'Beginner',
    path: 'Data & Information',
    pathDescription: 'Discover how computers represent numbers, text, pictures and sound with bits.',
    shortDesc: 'Explore binary, hexadecimal, BCD, signed numbers, text codes and storage units.',
    miniPractice: {
      title: 'Quick Check',
      question: 'A computer needs to show the decimal number 49 digit-by-digit on a clock. Which format fits best?',
      options: ['BCD, because each decimal digit gets its own 4 bits', 'Pure binary, because it always uses one bit per digit', 'Unicode, because it stores numbers as pictures'],
      correct: 0,
      success: 'Exactly. BCD keeps 4 and 9 as separate four-bit groups, which is handy for displays.',
      retry: 'Think about a format designed to map each decimal digit directly to a display.'
    },
    content: `
      <div class="ls-hero"><span class="ls-badge ls-badge--blue">Information Representation · Unit 1.1</span><p class="ls-lead">Computers store everything as patterns of <strong>0s and 1s</strong>. Let’s discover how the same pattern can mean a number, a letter, or a useful shortcut for people.</p></div>
      <div class="ls-analogy-block"><div class="ls-analogy-icon">💡</div><div><div class="ls-analogy-title">A computer’s tiny switches</div><div class="ls-analogy-text">A transistor can be off (0) or on (1). One 0 or 1 is a <strong>bit</strong>; four bits make a <strong>nibble</strong>; eight bits make a <strong>byte</strong>.</div></div></div>
      <div class="ls-section"><h3 class="ls-section-title">1. Read a number in different bases</h3><p>Denary (base 10) uses powers of 10. Binary (base 2) uses powers of 2. Hexadecimal (base 16) uses 0–9 and A–F. One hex digit always matches one four-bit nibble.</p>
        <div class="learn-tool"><h4>🔁 Number-base explorer</h4><p>Change the denary number and see its binary and hexadecimal forms.</p><label class="base-number-label" for="base-number">Choose a number <span>from 0 to 255</span></label><div class="number-stepper"><button class="number-stepper-button" type="button" aria-label="Decrease number" onclick="app.adjustBaseNumber(-1)">−</button><input id="base-number" type="number" min="0" max="255" value="77" inputmode="numeric" oninput="app.updateBaseTool()" onchange="app.updateBaseTool(true)" aria-describedby="base-number-hint"><button class="number-stepper-button" type="button" aria-label="Increase number" onclick="app.adjustBaseNumber(1)">+</button></div><div id="base-number-hint" class="number-stepper-hint">Type a number or use + and −</div><div class="tool-result" id="base-result" aria-live="polite">77 = 01001101 = 4D</div><small>Tip: 0100 is 4, and 1101 is D. Split binary into groups of four to convert it to hex.</small></div>
        <div class="ls-takeway-banner">Try it: 77 = 64 + 8 + 4 + 1, so its binary pattern is <strong>01001101</strong>.</div>
      </div>
      <div class="ls-section"><h3 class="ls-section-title">2. BCD: one decimal digit at a time</h3><p><strong>Binary Coded Decimal</strong> stores every decimal digit in its own four bits. For 49, store 4 as 0100 and 9 as 1001: <code>0100 1001</code>. This is different from converting 49 as one whole binary number.</p>
        <div class="learn-tool"><h4>🧩 Build a BCD number</h4><label>Choose a number <input id="bcd-number" type="number" min="0" max="9999" value="49" oninput="app.updateBcdTool()"></label><div id="bcd-result" class="tool-result" aria-live="polite">49 → 0100 1001</div><small>BCD is useful for clocks, calculators and tills. It is easy to display, but uses more bits than pure binary.</small></div>
      </div>
      <div class="ls-section"><h3 class="ls-section-title">3. Negative numbers and overflow</h3><p>In 8-bit two’s complement, the leftmost bit has place value −128. To make a negative number, write the positive value in 8 bits, <strong>flip every bit</strong>, then <strong>add 1</strong>. The 8-bit range is −128 to +127.</p>
        <div class="learn-tool"><h4>➕ Two’s-complement workshop</h4><p>Choose a number from −128 to 127. Watch its 8-bit pattern appear.</p><label>Number <input id="signed-number" type="number" min="-128" max="127" value="-45" oninput="app.updateSignedTool()"></label><div id="signed-result" class="tool-result" aria-live="polite">−45 → 11010011</div><small>For subtraction, add the two’s-complement version of the number being subtracted. In signed addition, overflow means the answer’s sign is wrong.</small></div>
        <div class="ls-analogy-block"><div class="ls-analogy-icon">🚦</div><div><div class="ls-analogy-title">Overflow is a warning</div><div class="ls-analogy-text">A fixed number of bits has a limit. If a calculation’s answer cannot fit, the stored pattern gives the wrong value. For unsigned 8-bit numbers, the range is 0–255.</div></div></div>
      </div>
      <div class="ls-section"><h3 class="ls-section-title">4. Text and storage units</h3><div class="ls-cards-row"><div class="ls-info-card ls-info-card--blue"><div class="ls-info-icon">🔤</div><strong>ASCII</strong><p>7 bits gives 128 codes. Extended ASCII uses 8 bits. Codes represent letters, digits and symbols.</p></div><div class="ls-info-card ls-info-card--green"><div class="ls-info-icon">🌍</div><strong>Unicode</strong><p>Provides codes for many writing systems and emoji. It can represent far more characters than ASCII.</p></div><div class="ls-info-card ls-info-card--orange"><div class="ls-info-icon">💾</div><strong>Prefixes</strong><p>kB = 1,000 bytes; KiB = 1,024 bytes. Binary prefixes grow by powers of 2.</p></div></div><p>A character set is a shared map from characters to codes. You don’t need to memorise particular codes; understand how the mapping works.</p><div class="ls-takeway-banner">Remember: <strong>kilo, mega, giga, tera</strong> use powers of 10. <strong>kibi, mebi, gibi, tebi</strong> use powers of 2.</div></div>
      <div class="learn-tool"><h4>🎯 Your turn: pick the best representation</h4><p>Which format would make it easiest for a digital clock to show the digits in 49?</p><div class="tool-choice-row"><button class="option-btn" onclick="app.checkToolChoice(this, false, 'A character set maps letters and symbols to codes; it is not the display-friendly choice here.')">Unicode</button><button class="option-btn" onclick="app.checkToolChoice(this, true, 'Right! BCD stores 4 and 9 in separate four-bit groups, which display circuits can use directly.')">BCD</button><button class="option-btn" onclick="app.checkToolChoice(this, false, 'Pure binary represents 49 compactly, but its bits do not directly match the separate decimal digits.')">Pure binary</button></div><div class="tool-feedback" aria-live="polite"></div></div>
      <div class="ls-takeway-banner">You’ve got this: computers use binary underneath; binary, hex, BCD and character sets are different ways to represent information.</div>
    `,
    quiz: [
      { question: 'How many bits are in one nibble?', options: ['2', '4', '8', '16'], correct: 1, explanation: 'A nibble is a group of four bits. Two nibbles make one byte.' },
      { question: 'What is the hexadecimal digit for binary 1110?', options: ['C', 'D', 'E', 'F'], correct: 2, explanation: '1110 is denary 14, which is written as E in hexadecimal.' },
      { question: 'How is decimal 49 written in BCD?', options: ['0011 0001', '0100 1001', '110001', '0101 0010'], correct: 1, explanation: 'BCD converts each digit separately: 4 is 0100 and 9 is 1001.' },
      { question: 'What is the 8-bit two’s-complement range?', options: ['−127 to +127', '−128 to +127', '0 to 255', '−255 to +255'], correct: 1, explanation: 'The sign bit has place value −128, so 8-bit two’s complement ranges from −128 to +127.' },
      { question: 'Which statement about character sets is true?', options: ['ASCII and Unicode map characters to codes', 'Unicode stores only numbers', 'ASCII always uses 16 bits', 'A character set is a picture format'], correct: 0, explanation: 'Character sets assign codes to characters. Unicode includes many more characters than ASCII.' },
      { question: 'How many bytes are in 1 KiB?', options: ['1,000', '1,024', '1,200', '8,000'], correct: 1, explanation: 'KiB is a binary prefix: 1 KiB is 2¹⁰, or 1,024 bytes.' }
    ]
  },
  {
    id: 'multimedia',
    title: 'How Computers Store Pictures & Sound',
    icon: '🎨',
    level: 'Beginner',
    path: 'Data & Information',
    pathDescription: 'Discover how computers represent numbers, text, pictures and sound with bits.',
    shortDesc: 'Explore pixels, colour depth, vector drawings, sound sampling and file sizes.',
    miniPractice: {
      title: 'Quick Check',
      question: 'You are making a logo that must look sharp on a tiny badge and a huge banner. What is a good choice?',
      options: ['A vector graphic made from shapes', 'A small bitmap stretched very large', 'A sound recording'],
      correct: 0,
      success: 'Yes. A vector redraws its shapes when resized, so it stays crisp.',
      retry: 'Which image type can resize without stretching a fixed grid of pixels?'
    },
    content: `
      <div class="ls-hero"><span class="ls-badge ls-badge--green">Information Representation · Unit 1.2</span><p class="ls-lead">A photo, a logo and a song feel very different to us. To a computer, they are all data. Let’s see how bits can describe them.</p></div>
      <div class="ls-section"><h3 class="ls-section-title">1. Bitmap pictures: a grid of coloured dots</h3><p>A <strong>pixel</strong> is one tiny picture element. A bitmap is a grid of pixels, each storing a colour code. Image resolution is the image’s width × height; colour depth is the bits used for each pixel. With <em>d</em> bits per pixel, there are 2<sup>d</sup> possible colours.</p>
        <div class="ls-analogy-block"><div class="ls-analogy-icon">🧱</div><div><div class="ls-analogy-title">Like a mosaic</div><div class="ls-analogy-text">More tiles (pixels) can show more detail. More colours per tile make the picture richer. Either change also needs more storage.</div></div></div>
        <div class="learn-tool"><h4>🖼️ Bitmap size calculator</h4><p>Estimate an uncompressed bitmap’s size. Headers and compression are not included.</p><div class="tool-input-grid"><label>Width (pixels)<input id="image-width" type="number" min="1" value="200" oninput="app.updateImageTool()"></label><label>Height (pixels)<input id="image-height" type="number" min="1" value="100" oninput="app.updateImageTool()"></label><label>Colour depth (bits/pixel)<select id="image-depth" onchange="app.updateImageTool()"><option>1</option><option>4</option><option selected>8</option><option>16</option><option>24</option></select></label></div><div id="image-result" class="tool-result" aria-live="polite">20,000 pixels · 160,000 bits · 20,000 bytes</div><div id="pixel-demo" class="pixel-demo" aria-label="Pixel grid example"></div><small>Formula: width × height × colour depth = bits. Divide by 8 for bytes, then by 1,024 for KiB. Image resolution describes the file; screen resolution describes a display.</small></div>
      </div>
      <div class="ls-section"><h3 class="ls-section-title">2. Bitmap or vector?</h3><div class="ls-compare-grid"><div class="ls-compare-card ls-compare-card--blue"><div class="ls-compare-icon">📷</div><div class="ls-compare-title">Bitmap</div><div class="ls-compare-sub">A grid of pixels</div><p>Great for photographs and detailed shading. Enlarge it too much and the pixels become visible.</p></div><div class="ls-compare-card ls-compare-card--orange"><div class="ls-compare-icon">📐</div><div class="ls-compare-title">Vector</div><div class="ls-compare-sub">A list of drawing instructions</div><p>Stores objects (like circles), their properties (like size and colour), and a drawing list. It can redraw cleanly at different sizes.</p></div></div>
        <div class="learn-tool"><h4>🧠 Make the design choice</h4><p>Choose an image type for each job. Then check your answer.</p><div class="tool-input-grid"><label>Photograph of a puppy<select id="vector-photo"><option value="">Choose…</option><option value="vector">Vector</option><option value="bitmap">Bitmap</option></select></label><label>Logo that must scale to any size<select id="vector-logo"><option value="">Choose…</option><option value="vector">Vector</option><option value="bitmap">Bitmap</option></select></label></div><button class="btn btn-primary" onclick="app.checkImageChoices()">Check my choices</button><div id="vector-feedback" class="tool-feedback" aria-live="polite"></div></div>
      </div>
      <div class="ls-section"><h3 class="ls-section-title">3. Digital sound: snapshots of a wave</h3><p>Sound travels as a smoothly changing (analogue) wave. A computer samples the wave by measuring its height at regular intervals, then stores each measurement in binary.</p><div class="ls-cards-row"><div class="ls-info-card ls-info-card--blue"><div class="ls-info-icon">⏱️</div><strong>Sampling rate</strong><p>Samples each second (Hz). More samples trace the wave more closely and capture higher frequencies.</p></div><div class="ls-info-card ls-info-card--green"><div class="ls-info-icon">🎚️</div><strong>Sampling resolution</strong><p>Bits per sample. More bits record each wave height more precisely.</p></div><div class="ls-info-card ls-info-card--orange"><div class="ls-info-icon">🎧</div><strong>Channels</strong><p>Mono has 1 channel. Stereo has 2 channels.</p></div></div>
        <div class="learn-tool"><h4>🎵 Sound file size calculator</h4><p>Try changing the recording quality. What happens to the size?</p><div class="tool-input-grid"><label>Sampling rate (Hz)<select id="sound-rate" onchange="app.updateSoundTool()"><option value="8000" selected>8,000</option><option value="22050">22,050</option><option value="44100">44,100</option></select></label><label>Resolution (bits/sample)<select id="sound-depth" onchange="app.updateSoundTool()"><option>8</option><option selected>16</option><option>24</option></select></label><label>Length (seconds)<input id="sound-time" type="number" min="1" max="3600" value="10" oninput="app.updateSoundTool()"></label><label>Channels<select id="sound-channels" onchange="app.updateSoundTool()"><option value="1">Mono · 1</option><option value="2" selected>Stereo · 2</option></select></label></div><div id="sound-result" class="tool-result" aria-live="polite">2,560,000 bits · 320,000 bytes</div><div class="wave-demo" id="wave-demo" aria-label="Sound samples on a wave"></div><small>Formula: sampling rate × resolution × time × channels = bits. Divide by 8 for bytes. This estimate ignores headers and compression.</small></div>
      </div>
      <div class="ls-takeway-banner">A higher image resolution or colour depth makes a larger bitmap. A higher sound sampling rate or resolution makes a larger sound file, usually with more accurate sound.</div>
    `,
    quiz: [
      { question: 'What does colour depth tell you?', options: ['The image width', 'The bits stored for each pixel', 'The screen size', 'How many images are in a folder'], correct: 1, explanation: 'Colour depth is the number of bits used for each pixel. d bits can represent 2ᵈ colours.' },
      { question: 'An image is 10 × 10 pixels at 8 bits per pixel. What is its estimated size?', options: ['800 bits', '80 bits', '100 bytes', '8,000 bits'], correct: 0, explanation: '10 × 10 × 8 = 800 bits. Divide by 8 to get 100 bytes.' },
      { question: 'How is a vector graphic represented?', options: ['Only as a grid of pixels', 'As objects and their properties in a drawing list', 'As sound samples', 'As ASCII characters'], correct: 1, explanation: 'A vector stores drawing objects and their properties in a drawing list, then redraws them when needed.' },
      { question: 'What does a higher sound sampling rate do?', options: ['Takes more measurements each second', 'Uses fewer channels', 'Makes each sample contain fewer bits', 'Always compresses the sound'], correct: 0, explanation: 'Sampling rate is samples per second. A higher rate follows the wave more closely and increases file size.' },
      { question: 'A 10-second mono recording uses 8,000 samples/second and 8 bits/sample. Its size is…', options: ['640,000 bits', '80,000 bits', '64,000 bits', '640 bits'], correct: 0, explanation: '8,000 × 8 × 10 × 1 = 640,000 bits, or 80,000 bytes.' },
      { question: 'Which is usually best for a photograph?', options: ['A bitmap', 'A vector made from a few circles', 'A character set', 'BCD'], correct: 0, explanation: 'Bitmaps can store the fine, continuous colour detail in photographs.' }
    ]
  }
];
