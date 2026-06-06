# Giorni nel mese
Stai organizzando un evento. Scrivi una funzione che ti dica quanti giorni ha un determinato mese.

## ragionamento
- inserisco costante month facendolo inserire all'utente il numero del mese preso in considerazione;
- funzuione monthDays
    - SE month===1
        - ritorna 31 giorni,gennaio;
    - ALTRIMENTI SE month===2
        - ritorna 28 giori, febbraio;
    ...
    - ALTRIMENTI SE month===12
        - ritorna 31 giorni, dicembre;
        