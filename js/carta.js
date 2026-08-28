const carta = `
FELIZ CUMPLEAÑOS MI AMOR💕🎂
Hola amor, esta es la primera vez que escribo una carta así que perdóname si está un poco mal UnU, hoy es tu cumpleaños y quiero desearte un feliz día. Espero poder compartir más cumpleaños a tu lado y crear más momentos juntos, pero antes que todo quisiera expresarte un poco de lo que ha sido para mí estos increíbles 108 días que he estado a tu lado.
Quiero que sepas que desde el día que llegaste a mi vida le diste color y felicidad, aún recuerdo ese primer día que te vi y lo linda que te veías, todos esos momentos siempre los atesoraré en mi corazón, son demasiados momentos y no sabes la felicidad que me da recordarlos, aún siento como si fuera ayer el primer abrazo que me diste, nuestra primera salida y ese bonito momento tan liberador que tuve contigo cuando por fin pude decirte lo que sentía por ti❤️. De verdad que no hay palabras que expresen el inmenso amor que siento por ti, pero si hay algo que te puedo decir es que TE AMO, y este sentimiento tan grande nada ni nadie podrá borrarlo. Te impregnaste tan dentro de mí y estoy tan feliz de sentirme así. Nunca antes había sentido esta seguridad y este amor como me siento contigo.
Eres única en este mundo y de verdad que te quiero a mi lado. Se que puede sonar tonto asegurar algo, pero si algo te puedo decir es que te prometo que de verdad daré siempre todo de mí porque seas feliz, porque tú eres mi mayor tesoro. Eres eso que siempre anhelé y eso que siempre necesité.
Te quiero agradecer por compartir tus días conmigo y sobre todo por tener ese gran corazón que te caracteriza. Eres una mujer extraordinaria y hermosa, no solamente por lo hermosa que eres físicamente, sino por la persona tan increíble que eres. Amo tu manera de ser, amo tus emociones, amo la forma en la que me tratas, amo cada pequeño detalle que te hace ser tú y sinceramente no cambiaría nada de ti.
En estos 108 días me has hecho sentir cosas que jamás pensé llegar a sentir de esta manera. Me has hecho sentir amado, querido y afortunado de tener a alguien como tú en mi vida. A veces siento que las palabras se quedan demasiado cortas para explicarte todo lo que siento por ti, porque por más veces que te diga que te amo, siento que nunca será suficiente para que entiendas la magnitud de lo que realmente siento dentro de mí.
Quiero seguir creando recuerdos contigo, quiero seguir conociéndote cada día más, seguir riéndome contigo, abrazándote, compartiendo momentos bonitos y también estar a tu lado en los momentos que no sean tan fáciles. Porque no solamente quiero estar contigo cuando todo sea perfecto, quiero estar contigo en cada etapa, apoyarte, cuidarte y recordarte siempre lo mucho que vales.
Y en un día tan lindo y especial como hoy quiero que recuerdes algo: eres una persona increíblemente especial para mí. Tu cumpleaños no solo es el día en que nació una mujer hermosa, celebra el día en que nació la persona que, sin saberlo, algún día llegaría a cambiar por completo mi vida.
Gracias por llegar a mi vida, amor. Gracias por permitirme conocerte, por abrirme tu corazón y por darme la oportunidad de amarte. No sabes lo feliz que me hace poder decir que eres mi todo y poder compartir mi vida contigo.
No sé qué nos espere en el futuro, pero sí sé algo: mientras pueda, voy a seguir eligiéndote. Voy a seguir esforzándome por ti, por nosotros y por esta relación tan bonita que hemos construido. Porque para mí no eres cualquier persona, eres alguien que llegó a convertirse en una parte muy importante de mi vida y en alguien a quien amo con todo mi corazón.
Hoy quiero que disfrutes muchísimo tu día, que sonrías, que te consientan y que recuerdes siempre lo especial que eres. Y aunque probablemente nunca encuentre las palabras exactas para expresar todo lo que siento por ti, espero que cada vez que leas esto puedas sentir aunque sea una pequeña parte del inmenso amor que tengo por ti.
Feliz cumpleaños, mi amor💕🎂
Espero poder celebrar muchísimos cumpleaños más a tu lado, seguir viendo cómo pasa el tiempo contigo y algún día poder mirar atrás y recordar que todo esto comenzó con estos primeros 108 días llenos de amor.
Te amo hoy, te amaré mañana y siempre que leas esto, te amaré. ❤️
Con todo mi amor, Aldo S. el hombre más afortunado del mundo por tenerte❤️

P.D. 
Espero te gusten tus regalos muaaakk
`;

const sobre = document.getElementById("sobre");

const papel = document.getElementById("papel");

const textoCarta = document.getElementById("textoCarta");

sobre.addEventListener("click",()=>{

    sobre.style.display="none";

    papel.style.display="block";

    escribirCarta();

});

let posicionCarta = 0;

function escribirCarta(){

    if(posicionCarta < carta.length){

        textoCarta.innerHTML += carta.charAt(posicionCarta);

        posicionCarta++;

        setTimeout(escribirCarta,45);

    }

}