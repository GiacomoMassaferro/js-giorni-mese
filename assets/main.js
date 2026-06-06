const month = Number(prompt("inserisci il mese in oggetto (numero)"));
const monthCount = monthDays(month);

console.log(monthCount);

function monthDays(month) {
    switch (month) {
        case 1: return 31
        case 2: return 28;
        case 3: return 31;
        case 4: return 30;
        case 5: return 31;
        case 6: return 30;
        case 7: return 31;
        case 8: return 31;
        case 9: return 30;
        case 10: return 31;
        case 11: return 30;
        case 12: return 31;
        default: return "mese non valido"
    }
    //if (month === 1) {
    //    return "il mese di gennaio ha 31 giorni";
    //}
    //if (month === 2) {
    //    return "il mese di febbraio ha 28 giorni";
    //}
    //if (month === 3) {
    //    return "il mese di marzo ha 31 giorni";
    //}
    //if (month === 4) {
    //    return "il mese di aprile ha 30 giorni";
    //}
    //if (month === 5) {
    //    return "il mese di maggio ha 31 giorni";
    //}
    //if (month === 6) {
    //    return "il mese di giugno ha 30 giorni";
    //}
    //if (month === 7) {
    //    return "il mese di luglio ha 31 giorni";
    //}
    //if (month === 8) {
    //    return "il mese di agosto ha 31 giorni";
    //}
    //if (month === 9) {
    //    return "il mese di settembre ha 30 giorni";
    //}
    // if (month === 10) {
    //    return "il mese di ottobre ha 31 giorni";
    //}
    //if (month === 11) {
    //    return "il mese di novembre ha 30 giorni";
    //}
    //if (month === 12) {
    //    return "il mese di diciembre ha 31 giorni";
    //}
}