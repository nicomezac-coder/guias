/* CONFIG DO CLIENTE · Casa Eleva, Praia do Félix (amostra para validação). Fotos do acervo da casa; o resto vem do briefing com a anfitriã. */
window.GUIDE_CONFIG={
  name:"Casa Eleva", mono:"E", type:"casa",
  brand:"#43291a", accent:"#f29a1e",
  logo:"img/logo.png", logoLight:"img/logo-branco.png", logoH:128,
  photos:["img/1.jpg","img/2.jpg","img/3.jpg","img/4.jpg"],
  heroVideo:"vid/hero.mp4", heroPoster:"vid/hero.jpg",
  catVideos:{praias:"vid/aerea.mp4"},
  catPhotos:{casa:"img/3.jpg",praias:"vid/aerea.jpg",agenda:"https://images.unsplash.com/photo-1674168460210-9f1a2fbf730b?w=1000&q=78&auto=format&fit=crop",transito:"https://images.unsplash.com/photo-1602951172321-fe0aa8865e6b?w=1000&q=78&auto=format&fit=crop",comer:"https://images.unsplash.com/photo-1747792335399-b427d754bca1?w=1000&q=78&auto=format&fit=crop",bemestar:"img/1.jpg",experiencias:"img/experiencias.jpg",delivery:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1000&q=78&auto=format&fit=crop",sos:"img/sos.jpg"},
  food:{mode:"open",house:{t:["Cozinha equipada no estúdio","Cocina equipada en el estudio","Equipped kitchenette"],d:["Fogão, frigobar, liquidificador e louça. Para o peixe do dia, veja o Mercado de Peixes em Onde comer.","Cocina, frigobar y vajilla.","Stove, mini fridge and dishes."]}},
  wifi:{ssid:"Casa Eleva", pass:"(senha do briefing)"},
  address:"Praia do Félix, Ubatuba SP", lat:-23.3918637, lng:-44.9758754,
  mapsUrl:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("Praia do Félix, Ubatuba SP"),
  whatsapp:"5548991165678", review:"https://search.google.com/local/writereview?placeid=ChIJO0lLFqpZnQARQdvC4h464KE", guideUrl:"",
  falls:window.FALLS_NORTE,
  mode:"amostra",
  near:["Félix","Itamambuca","Prumirim","Almada","Norte"],
  agendaUrl:"/agenda/ubatuba.json",
  checkin:["Horário confirmado na sua reserva","Horario según tu reserva","Time as per your booking"],
  checkout:["Horário confirmado na sua reserva","Horario según tu reserva","Time as per your booking"],
  access:["Instruções de chegada, vaga e acesso enviadas no dia, pelo chat da reserva.","Instrucciones de llegada el mismo día.","Arrival instructions sent on the day."],
  rules:[
    ["A casa foi construída com materiais reaproveitados e arte local: trate cada peça com carinho.","Casa hecha con materiales reaprovechados y arte local: cuídala.","Built with reclaimed materials and local art: please treat it gently."],
    ["Silêncio depois das 22h: a mata é a vizinha mais próxima.","Silencio después de las 22 h.","Quiet after 10 pm."],
    ["Repelente à mão no fim da tarde.","Repelente a mano al atardecer.","Keep repellent handy at dusk."],
    ["Passe na ducha antes de entrar: areia e madeira não combinam.","Pasa por la ducha antes de entrar.","Rinse off sand before coming in."]
  ],
  trash:["Dias de coleta do bairro: confirmados no briefing com a anfitriã.","Días de recolección: según la anfitriona.","Trash days: confirmed with the host."],
  checklist:[
    ["Ar-condicionado e luzes desligados","Aire y luces apagados","AC and lights off"],
    ["Janelas e portas do deck fechadas","Ventanas y puertas cerradas","Windows and deck doors closed"],
    ["Louça lavada e frigobar vazio","Loza lavada y frigobar vacío","Dishes done, fridge empty"],
    ["Chave no lugar combinado","Llave en el lugar acordado","Key where agreed"]
  ],
  wellnessIntro:["A Casa Eleva nasceu para elevar corpo e alma. Escolha a sua prática e reserve direto com a casa.","Casa Eleva nació para elevar cuerpo y alma. Elige tu práctica y reserva.","Casa Eleva was made to lift body and soul. Pick your practice and book."],
  wellness:[
    {n:"Yoga ao amanhecer na Sala Eleva",by:"casa",d:["Prática suave na Sala Eleva, entre a mata e o som do mar, para todos os níveis. Tapetes da casa.","Práctica suave entre selva y mar, todos los niveles.","Gentle practice between forest and sea, all levels."],dur:"60 min",price:"Exemplo: R$ 80"},
    {n:"Massagem relaxante no estúdio",by:"almas",d:["Terapeuta parceira vai até a casa com maca e óleos naturais.","Terapeuta socia va a la casa con camilla y aceites.","Partner therapist comes to the house."],dur:"60 ou 90 min",price:"Exemplo: R$ 180"},
    {n:"Terapias integrativas",by:"almas",d:["Reiki, barras de access, constelação e banho de ervas, com terapeutas da rede Almas Peregrinas.","Reiki, access bars, constelación y baño de hierbas.","Reiki, access bars, constellations and herbal baths."],price:"Valores por sessão"},
    {n:"Meditação e cerimônia de cacau",by:"almas",d:["Para grupos e casais, com facilitação experiente e respeito à tradição.","Para grupos y parejas, con facilitación experimentada.","For groups and couples, experienced facilitation."],price:"Sob consulta"}
  ],
  expIntro:["Vivências de baixo impacto, guiadas por quem é daqui. Cada reserva fortalece a comunidade e a mata.","Experiencias de bajo impacto con gente local. Cada reserva fortalece a la comunidad.","Low-impact experiences led by locals. Every booking supports the community."],
  experiences:[
    {n:"Quilombo da Fazenda · Picinguaba",by:"tbc",d:["Roteiros de turismo de base comunitária: história quilombola, roça, culinária e trilhas na mata, com guias da comunidade (Rede Nhandereko).","Turismo de base comunitaria con guías quilombolas.","Community-based tours with quilombo guides."],map:"Quilombo da Fazenda Picinguaba"},
    {n:"Trilha até a Praia do Português",by:"casa",d:["Caminho curto de pedras a partir do Félix até a praia escondida. Ótimo no fim da tarde.","Sendero corto hasta la playita escondida.","Short rock trail to the hidden cove."],dur:"15 min",map:"Praia do Português Ubatuba"},
    {n:"Guia credenciado · Associação Coaquira",by:"almas",d:["Trilhas, cachoeiras e cultura caiçara com guias de turismo e condutores credenciados de Ubatuba.","Senderos, cascadas y cultura caiçara con guías y conductores acreditados de Ubatuba.","Trails, waterfalls and caiçara culture with Ubatuba's accredited guides."],price:"Sob consulta"}
  ],
  eat:[
    {tag:["Na própria praia","En la misma playa","On the beach"],items:[
      {n:"Quiosques do Félix",d:["Canto direito da praia · petiscos e bebida gelada","Rincón derecho · picoteo","Right corner · snacks and drinks"],q:"Praia do Félix quiosque"}]},
    {tag:["Norte de Ubatuba","Norte de Ubatuba","North Ubatuba"],items:[
      {n:"Padang Pizzaria",d:["Itamambuca · clima do surf","Itamambuca","Itamambuca"],q:"Padang Pizzaria Itamambuca"},
      {n:"Pizzaria Salmar",d:["Itamambuca","Itamambuca","Itamambuca"],q:"Pizzaria Salmar Itamambuca"},
      {n:"Jundu Praia Bar",d:["Prumirim · pé na areia","Prumirim","Prumirim"],q:"Jundu Praia Bar Prumirim"}],
     note:["Fora do verão, confirme o horário antes de ir.","Fuera del verano, confirma el horario.","Off season, check opening hours."]},
    {tag:["Para cozinhar","Para cocinar","To cook"],items:[
      {n:"Mercado Municipal de Peixes",d:["Centro · peixe do dia","Centro · pescado del día","Downtown · fresh catch"],q:"Mercado Municipal de Peixes Ubatuba",ph:"(12) 99227-6502"}]}
  ],
  delivery:[],
  partners:[
    {n:"Seu parceiro aqui",d:["Espaço para a massagem, trilha ou passeio que a Casa Eleva indica.","Espacio para el socio que la casa recomienda.","Space for the partner the house recommends."],c:"Contato do parceiro"}
  ],
  beaches:window.BEACHES_NORTE,
  note:["Amostra preparada pela Almas Peregrinas para a Casa Eleva. Fotos do acervo da casa.","Muestra preparada para Casa Eleva.","Sample prepared for Casa Eleva."]
};
