function calculateScores(scores) {
    if (scores.length === 0) {
        return "No scores available";
    }

    let sum = 0;
    let min = scores[0];
    let max = scores[0];

    for (let i = 0; i < scores.length; i++) {
        sum += scores[i];

        if (scores[i] < min) {
            min = scores[i];
        }

        if (scores[i] > max) {
            max = scores[i];
        }
    }

    let avg = sum / scores.length;

    return {
        minimum: min,
        average: avg,
        maximum: max
    };
}
export default calculateScores