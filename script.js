function showWorkoutScreen() {
    document.getElementById("home-screen").classList.add("hidden");
    document.getElementById("workout-screen").classList.remove("hidden");
}

function showHomeScreen() {
    document.getElementById("workout-screen").classList.add("hidden");
    document.getElementById("home-screen").classList.remove("hidden");
}