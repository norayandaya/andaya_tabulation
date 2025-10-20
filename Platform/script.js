function computeScores() {

    let c1Talent = Number(document.getElementById("t1").value);
    let c1Prod = Number(document.getElementById("p1").value);
    let c1Gown = Number(document.getElementById("g1").value);
    let total1 = (c1Talent * 0.3) + (c1Prod * 0.2) + (c1Gown * 0.5);

    let c2Talent = Number(document.getElementById("t2").value);
    let c2Prod = Number(document.getElementById("p2").value);
    let c2Gown = Number(document.getElementById("g2").value);
    let total2 = (c2Talent * 0.3) + (c2Prod * 0.2) + (c2Gown * 0.5);

    let c3Talent = Number(document.getElementById("t3").value);
    let c3Prod = Number(document.getElementById("p3").value);
    let c3Gown = Number(document.getElementById("g3").value);
    let total3 = (c3Talent * 0.3) + (c3Prod * 0.2) + (c3Gown * 0.5);

    let first = "", second = "", third = "";

    if (total1 > total2 && total1 > total3) {
        first = "Contestant 1";
        if (total2 > total3) { second = "Contestant 2"; third = "Contestant 3"; }
        else { second = "Contestant 3"; third = "Contestant 2"; }
    } 
        else if (total2 > total1 && total2 > total3) {
        first = "Contestant 2";
        if (total1 > total3) { second = "Contestant 1"; third = "Contestant 3"; }
        else { second = "Contestant 3"; third = "Contestant 1"; }
    } 
    else if (total3 > total1 && total3 > total2) {
        first = "Contestant 3";
        if (total1 > total2) { second = "Contestant 1"; third = "Contestant 2"; }
        else { second = "Contestant 2"; third = "Contestant 1"; }
    } 
    else {
        first = "Tie between contestants";
    }

    document.getElementById("output").innerHTML =
        "<p>Contestant 1 Total: " + total1.toFixed(2) + "</p>" +
        "<p>Contestant 2 Total: " + total2.toFixed(2) + "</p>" +
        "<p>Contestant 3 Total: " + total3.toFixed(2) + "</p>" +
        "<h4>🏆 1st Place: " + first + "</h4>" +
        "<h4>🥈 2nd Place: " + second + "</h4>" +
        "<h4>🥉 3rd Place: " + third + "</h4>";

    console.log("Contestant 1:", total1);
    console.log("Contestant 2:", total2);
    console.log("Contestant 3:", total3);
}