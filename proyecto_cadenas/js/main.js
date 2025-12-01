    /**
     * cadenas en javascript
     */
    let carName1 = "volvo x60c"; //una cadena de texto con comillas dobles
    let carName2 = 'volvo x60c'; //una cadena de texto con comillas simples
    window.alert(carName1);

    /**
     * caracteres de escape
     */
    let text = " we are the so-called \"vikings\" from the north";
    window.alert(text);

    let text2 = "s\tE\tn\ta";
    window.alert(text2)

    /**
     * metdos de cadena
     */
    let text3 = "Apple , Banana , kiwi";
    //extraer parte una cadena de texto
    let part = text3.slice(7,14);
    window.alert(part);

    //encontrar la longitud de una cadena de texto
    let length = text.length;
    window.alert(length);