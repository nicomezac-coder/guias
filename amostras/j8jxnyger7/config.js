/* CONFIG DO CLIENTE · Lalabella Itaguá (amostra para prospecção). Dados públicos do site lalabella.com.br; o resto vem do briefing pós-Pix. */
window.GUIDE_CONFIG={
  name:"Lalabella Itaguá", mono:"L", type:"pousada",
  brand:"#3b2618", accent:"#f2a541",
  logo:"img/logo.png", logoLight:"img/logo-branco.png",
  photos:["img/1.jpg","img/2.jpg","img/3.jpg","img/4.jpg"],
  catPhotos:{casa:"img/3.jpg",praias:"img/praias.jpg",agenda:"https://images.unsplash.com/photo-1674168460210-9f1a2fbf730b?w=1000&q=78&auto=format&fit=crop",transito:"https://images.unsplash.com/photo-1602951172321-fe0aa8865e6b?w=1000&q=78&auto=format&fit=crop",comer:"https://images.unsplash.com/photo-1747792335399-b427d754bca1?w=1000&q=78&auto=format&fit=crop",delivery:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&q=78&auto=format&fit=crop",bemestar:"https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1000&q=78&auto=format&fit=crop",sos:"img/sos.jpg"},
  food:{mode:"open",house:{t:["Café e bar da pousada","Café y bar de la posada","Café and bar"],d:["Café da manhã incluído e bebidas geladas no bar. Pergunte na recepção.","Desayuno incluido y bebidas en el bar.","Breakfast included and cold drinks at the bar."]}},
  wifi:{ssid:"Lalabella Wi-Fi", pass:"(senha do briefing)"},
  mapsUrl:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Rua Tupi, 93, Ubatuba SP"),
  lat:-23.4448699, lng:-45.0693522, address:"Rua Tupi, 93, Ubatuba SP",
  whatsapp:"5512991653628",
  review:"https://search.google.com/local/writereview?placeid=ChIJacb_nixSzZQRppN9Aa7lvnk",
  guideUrl:"",
  checkin:["Check-in expresso · horário confirmado na reserva","Check-in exprés · horario en tu reserva","Express check-in · time in your booking"],
  checkout:["Check-out expresso · é só avisar no WhatsApp","Check-out exprés · avisa por WhatsApp","Express check-out · just text us"],
  breakfast:["Incluído na diária","Incluido","Included"],
  access:["Instruções de chegada, vaga e código de acesso enviados no dia, pelo WhatsApp.","Instrucciones de llegada por WhatsApp el mismo día.","Arrival instructions sent on WhatsApp on the day."],
  rules:[
    ["Silêncio depois das 22h: a vizinhança acorda cedo.","Silencio después de las 22 h.","Quiet after 10 pm."],
    ["Ar-condicionado ligado só com janelas fechadas.","Aire acondicionado con ventanas cerradas.","AC on with windows closed."],
    ["Passe na ducha antes de entrar: areia entope o ralo.","Pasa por la ducha antes de entrar.","Rinse off sand before coming in."],
    ["Toalhas de praia: peça na recepção.","Toallas de playa en recepción.","Beach towels at reception."]
  ],
  checklist:[
    ["Ar-condicionado e luzes desligados","Aire y luces apagados","AC and lights off"],
    ["Janelas fechadas (chuva de verão chega rápido)","Ventanas cerradas","Windows closed"],
    ["Frigobar conferido","Frigobar revisado","Minibar checked"],
    ["Chave ou cartão na recepção","Llave en recepción","Key at reception"]
  ],
  delivery:[
    {n:"Pizzaria Kalamata",d:["Pizza · entrega do Itamambuca ao Lázaro · até 0h30 sex e sáb","Pizza · hasta 0h30 vie y sáb","Pizza · until 0:30 Fri/Sat"],c:"WhatsApp (12) 99631-2613",u:"https://kalamataubatuba.com.br/cardapio"},
    {n:"Wok e Sushi Bar",d:["Japonês · entrega em pousadas, 40 a 60 min","Japonés · 40 a 60 min","Japanese · 40 to 60 min"],c:"WhatsApp (12) 99748-9912",u:"https://woksushi.com.br/"},
    {n:"Raízes Restaurante e Pizzaria",d:["Pizza e frutos do mar · iFood · 11h30 às 23h30","Pizza y mariscos · iFood","Pizza & seafood · iFood"],c:"(12) 3832-3377",u:"https://www.ifood.com.br/delivery/ubatuba-sp/raizes-restaurante-e-pizzaria-itagua/846113fe-9b29-4dfb-babe-a0a70e61bdb6"},
    {n:"La Chapa Burgers",d:["Hambúrguer · 28 a 43 min · fecha quarta","Hamburguesas · cierra miércoles","Burgers · closed Wed"],c:"(12) 99249-5348",u:"https://pedir.delivery/app/hamburguerialachapa/menu"},
    {n:"Taiyō Izakaya",d:["Boteco japonês · iFood · até 0h sex e sáb","Japonés · iFood","Japanese · iFood"],c:"(12) 99190-7310",u:"https://www.ifood.com.br/delivery/ubatuba-sp/taiyo-izakaya-o-boteco-japones-barra-da-lagoa/0d549e08-d52a-43a1-9dd9-b9bf9ed3239c"},
    {n:"Casa do Marmitex",d:["Comida caseira · só almoço, seg a sáb","Comida casera · solo almuerzo","Home food · lunch only"],c:"(12) 98272-9472",u:""},
    {n:"Oakberry Açaí Itaguá",d:["Açaí · iFood","Açaí · iFood","Açaí · iFood"],c:"",u:"https://www.ifood.com.br/delivery/ubatuba-sp/oakberry-acai---ubatuba-itagua/7703e094-bb66-4450-90fe-6ab21b884d2b"}
  ],
  partners:[
    {n:"Seu parceiro aqui",d:["Espaço reservado para o passeio, restaurante ou serviço que a Lalabella indica.","Espacio para el socio que la casa recomienda.","Space for the partner the house recommends."],c:"Contato do parceiro"}
  ],
  falls:window.FALLS_CENTRO,
  mode:"amostra",
  near:["Itaguá","Centro"],
  agendaUrl:"/agenda/ubatuba.json",
  eat:[
    {tag:["Pertinho, a pé","Cerca, a pie","Walking distance"],items:[
      {n:"O Rei do Peixe",d:["Rua Guarani, 480 · peixe e frutos do mar desde 1984","Pescados desde 1984","Seafood since 1984"],q:"O Rei do Peixe Rua Guarani 480",ph:"(12) 3832-5101"},
      {n:"Raízes Restaurante e Pizzaria",d:["Av. Leovigildo Dias Vieira, 1280 · pizza e frutos do mar","Pizza y mariscos","Pizza & seafood"],q:"Raízes Restaurante e Pizzaria Itaguá",ph:"(12) 3832-3377"},
      {n:"Peixe com Banana",d:["Rua Guarani, 255 · clássico caiçara","Clásico caiçara","Caiçara classic"],q:"Peixe com Banana Rua Guarani 255"}]},
    {tag:["Premiados 2026","Premiados 2026","2026 winners"],items:[
      {n:"Seu Motta Cozinha Caiçara",d:["Vencedor Caiçara Raiz · Festival Sabor Caiçara","Ganador Sabor Caiçara","Sabor Caiçara winner"]},
      {n:"Espaço Jundu Gastrobar",d:["Praia Grande · Caiçara Contemporâneo","Praia Grande","Praia Grande"]}]},
    {tag:["Para cozinhar","Para cocinar","To cook"],items:[
      {n:"Mercado Municipal de Peixes",d:["R. dos Pescadores, 123 · peixe do dia","Pescado del día","Fresh catch"],q:"Mercado Municipal de Peixes Ubatuba",ph:"(12) 99227-6502"}]}
  ],
  beaches:window.BEACHES_ITAGUA,
  note:["Amostra preparada pela Almas Peregrinas para a Lalabella. Informações de Ubatuba verificadas em 12/12/2026.","Muestra preparada para Lalabella.","Sample prepared for Lalabella."]
};
