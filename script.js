function welcome() {
    alert("Welcome to Pharaoh Cafe");
}

var maxBookings = 5;

function bookTable() {

    if (maxBookings > 0) {
        maxBookings--;
        document.getElementById("count").innerHTML =
        "Available Tables: " + maxBookings;

        alert("Booking successful!");
    } else {
        alert("Sorry, booking is full!");
    }

}