

// Product slider ko select karna
const track = document.getElementById("sliderTrack");

// Check karna ki slider HTML mein available hai
if (track) {

    // Original products ko duplicate karna
    // Isse slider continuously chalta rahega
    const originalProducts = track.innerHTML;

    track.innerHTML = originalProducts + originalProducts;

}
