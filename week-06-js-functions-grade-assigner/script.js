// Create a function to assign a letter grade
function assignedScore(score) {

    // Check the score from highest to lowest
    if (score >= 90) {
        return "You earned an A.";
    } else if (score >= 80) {
        return "You earned a B.";
    } else if (score >= 70) {
        return "You earned a C.";
    } else if (score >= 60) {
        return "You earned a D.";
    } else {
        return "You earned an F.";
    }
}

// Call the function and display the result
alert(assignedScore(92));