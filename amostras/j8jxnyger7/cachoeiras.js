/* Cachoeiras de Ubatuba por região. Fontes conferidas em 13/12/2026. Valores e regras de acesso podem mudar: o guia sempre manda o hóspede checar antes. */
(function(){
const PRUMIRIM={n:"Cachoeira do Prumirim",q:"Cachoeira do Prumirim Ubatuba",
 d:["Duas quedas e poços naturais em frente à praia do Prumirim, na beira da Rio-Santos (perto do km 30). Trilha curta, de uns 10 minutos.","Dos caídas y pozones frente a la playa Prumirim, junto a la Rio-Santos. Sendero corto de 10 minutos.","Two falls and natural pools opposite Prumirim beach, by the Rio-Santos road. Short 10-minute trail."],
 acc:["Cerca de 18 km do Centro, sentido norte. Acesso sinalizado na rodovia.","A 18 km del Centro, hacia el norte.","About 18 km north of downtown."]};
const UBATUMIRIM={n:"Cachoeiras da Laje e do Tombador (Ubatumirim)",q:"Ubatumirim Ubatuba",guia:1,
 d:["Trilha pela mata até duas cachoeiras do norte de Ubatuba. Percurso que pede guia local credenciado.","Sendero por la selva hasta dos cascadas del norte. Requiere guía local.","Forest trail to two northern waterfalls. A local guide is required."]};
const IPIRANGUINHA={n:"Cachoeira do Ipiranguinha (Cascata dos Desejos)",q:"Cachoeira do Ipiranguinha Rua da Cascata 1515 Ubatuba",
 d:["Queda de uns 7 metros com poço verde e partes rasas, ótima para família. Trilha plana e curta.","Caída de 7 metros con pozón y partes bajas, ideal para familias. Sendero plano y corto.","About a 7 m drop with a green pool and shallow parts, great for families. Short flat trail."],
 acc:["Uns 7 km do Centro pela Oswaldo Cruz (SP-125), Rua da Cascata. Fica em propriedade particular, com cobrança por carro na entrada.","A 7 km del Centro por la SP-125. Propiedad privada con cobro por auto.","About 7 km from downtown via SP-125. Private land, small fee per car."]};
const CLAUDIO={n:"Cachoeira do Cláudio (Sertão da Quina)",q:"Cachoeira do Claudio Sertão da Quina Ubatuba",
 d:["Poços e quedinhas no Sertão da Quina, perto da Maranduba. Bom para um banho tranquilo.","Pozones y caídas en el Sertão da Quina, cerca de Maranduba.","Pools and small falls in Sertão da Quina, near Maranduba."]};
const RENATA={n:"Cachoeira da Renata",q:"Sertão da Quina Ubatuba",guia:1,
 d:["Uma das mais profundas da região, no caminho do Sertão da Quina. A trilha é pouco sinalizada: vá com guia.","De las más profundas de la región. Sendero poco señalizado: con guía.","One of the deepest pools in the area. Poorly marked trail: go with a guide."]};
const AGUABRANCA={n:"Cachoeira da Água Branca",q:"Sertão da Quina Ubatuba",guia:1,
 d:["A maior queda de Ubatuba, dentro do Parque Estadual da Serra do Mar. Trilha longa, de dia inteiro, só com guia ou monitor ambiental.","La caída más grande de Ubatuba, dentro del Parque Serra do Mar. Sendero largo, solo con guía.","Ubatuba's tallest waterfall, inside Serra do Mar State Park. Full-day trail, guide only."]};
window.FALLS_NORTE=[PRUMIRIM,UBATUMIRIM];
window.FALLS_CENTRO=[IPIRANGUINHA,PRUMIRIM];
window.FALLS_SUL=[CLAUDIO,RENATA,AGUABRANCA];
})();
