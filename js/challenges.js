const dailyChallengeData = [
    {
        id: 'daily-1',
        question: "How many bits make one nibble?",
        options: ["2", "4", "8", "16"],
        correct: 1,
        explanation: "A nibble is four bits, exactly the size of one hexadecimal digit."
    },
    {
        id: 'daily-2',
        question: "What is the 8-bit two's-complement range?",
        options: ["−127 to +127", "−128 to +127", "0 to 255", "−255 to +255"],
        correct: 1,
        explanation: "The leftmost bit has place value −128, so the range is −128 to +127."
    },
    {
        id: 'daily-3',
        question: "Which image type is usually best for a detailed photograph?",
        options: ["Bitmap", "Vector", "BCD", "Unicode"],
        correct: 0,
        explanation: "A bitmap can capture the many colours and fine pixel details in a photograph."
    },
    {
        id: 'daily-4',
        question: "What happens when a bitmap's colour depth increases?",
        options: ["It can show more colours and uses more bits per pixel", "It has fewer pixels", "It turns into a vector", "Its width becomes larger"],
        correct: 0,
        explanation: "More bits per pixel allow more possible colours and increase the estimated file size."
    },
    {
        id: 'daily-5',
        question: "What does sound sampling rate measure?",
        options: ["Samples taken per second", "Bits in each sample", "Number of speakers", "Sound length in bytes"],
        correct: 0,
        explanation: "Sampling rate is measured in hertz and tells us how many amplitude measurements are taken each second."
    },
    {
        id: 'daily-6',
        question: "Which formula estimates uncompressed bitmap size in bits?",
        options: ["Width × height × colour depth", "Sampling rate × time", "Width + height + depth", "Pixels ÷ 8"],
        correct: 0,
        explanation: "Multiply the number of pixels (width × height) by the number of bits used for each pixel."
    }
];
