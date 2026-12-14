export const BRAND_SLOGAN = 'Every Mile. By Your Side.';
type Point = { title: string; body: string };
type BrandCopy = {
  title: string; description: string; support: string; value: string;
  choose: string; audiences: Point[]; quote: string; talk: string;
  why: string; reasons: Point[]; storyTitle: string; story: string[];
  readStory: string; processTitle: string; steps: Point[]; next: string;
};
export const brandCopy: Record<'en' | 'vi' | 'it' | 'es' | 'id', BrandCopy> = {
 en: {
  title: 'Vietnam freight with a direct contact | BYJ Logistics',
  description: 'Plan sea, air and express shipments with John Ly, your direct logistics contact in Vietnam. Clear options, personal attention and operations supported by Ocean Trans Vietnam.',
  support: 'Your direct logistics contact in Vietnam. Operations supported by Ocean Trans Vietnam.',
  value: 'Competitive pricing. Personal attention. Professional execution.',
  choose: 'What does your next shipment need?',
  audiences: [
   {title: 'Shipping internationally for the first time?', body: 'Start with your route and product. John helps you identify the documents, costs and next steps to check before booking.'},
   {title: 'Already exporting regularly?', body: 'Compare practical freight options against your cargo-ready date, total charge scope and delivery priorities.'},
   {title: 'An overseas freight partner?', body: 'Work with one named contact in Vietnam for origin coordination, clear local charges and shipment updates.'},
  ],
  quote: 'Plan my shipment', talk: 'Talk to John', why: 'A person to call. A plan you can understand.',
  reasons: [
   {title: 'Direct accountability', body: 'Speak with John Ly about your shipment, from the first enquiry through the agreed milestones. You know who to contact when a question comes up.'},
   {title: 'Options with context', body: 'Compare cost, routing and timing for your actual cargo. Included charges, exclusions and items awaiting confirmation are clarified before booking.'},
   {title: 'Experience across transport modes', body: 'John brings hands-on experience in sea freight, air, express and domestic trucking, with operational support from Ocean Trans Vietnam. Special cargo and complex customs requirements are checked case by case.'},
  ],
  storyTitle: 'Every shipment carries an ambition.',
  story: [
   'A child’s first steps are often the hardest. Yet those small steps are the beginning of a much bigger journey. A business’s first shipment can feel the same.',
   'Behind every order is a person building something: a better future, the confidence to prove an idea, or simply the courage to ask, “Why not?”',
   'International shipping brings decisions about cost, time, documents and risk. If those questions take all your attention, it becomes harder to focus on growing your business.',
   'That is why I built BYJ — Booking by John Logistics. With operations supported by Ocean Trans Vietnam, I stay in contact, follow the agreed shipment milestones and help you work through the next decision.',
   'However far your cargo travels, you have someone to contact, discuss the situation with and explore a suitable solution. For me, logistics is also about supporting the growth of the people behind the cargo.',
  ],
  readStory: 'Read John’s story', processTitle: 'A clear next step, at every stage',
  steps: [{title:'Tell us about the cargo',body:'Share the origin, destination, product and how to reach you. If a detail is uncertain, tell John what you know.'},{title:'Review the options',body:'Check the routing, charge scope, documents and current availability together before confirming a booking.'},{title:'Keep the journey in view',body:'Agree on milestones and updates. If conditions change, discuss the impact and the available next steps.'}],
  next: 'Ready to discuss a shipment? Use the quote form, or speak directly with John on WhatsApp.',
 },
 vi: {
  title: 'Vận chuyển quốc tế cùng John | BYJ Logistics Việt Nam',
  description: 'Lên phương án vận tải biển, hàng không và express cùng John Ly. Một đầu mối trực tiếp tại Việt Nam, chi phí rõ ràng và Ocean Trans Vietnam hỗ trợ vận hành.',
  support: 'Đầu mối logistics trực tiếp của bạn tại Việt Nam. Với sự hỗ trợ vận hành từ Ocean Trans Vietnam.',
  value: 'Giá cạnh tranh. Chăm sóc tận tâm. Vận hành chuyên nghiệp.',
  choose: 'Lô hàng tiếp theo của bạn cần điều gì?',
  audiences: [
   {title:'Lần đầu vận chuyển quốc tế?',body:'Bắt đầu từ tuyến và mặt hàng. John cùng bạn xác định chứng từ, các khoản phí và những bước cần kiểm tra trước khi booking.'},
   {title:'Đã xuất khẩu thường xuyên?',body:'So sánh phương án cước theo ngày hàng sẵn sàng, phạm vi tổng chi phí và ưu tiên giao hàng của bạn.'},
   {title:'Đại lý logistics nước ngoài?',body:'Một đầu mối cụ thể tại Việt Nam để phối hợp đầu xuất, làm rõ phí địa phương và cập nhật tiến độ lô hàng.'},
  ],
  quote:'Lên phương án lô hàng',talk:'Trao đổi với John',why:'Có người để liên hệ. Có phương án để hiểu rõ.',
  reasons:[
   {title:'Một người theo sát',body:'Trao đổi với John Ly từ yêu cầu đầu tiên đến các mốc đã thống nhất của lô hàng. Khi có câu hỏi, bạn biết cần liên hệ ai.'},
   {title:'Phương án có cơ sở',body:'So sánh chi phí, tuyến và thời gian theo hàng thực tế. Các khoản đã bao gồm, chưa bao gồm và còn chờ xác nhận được làm rõ trước booking.'},
   {title:'Kinh nghiệm nhiều phương thức',body:'John có kinh nghiệm thực tế với hàng biển, hàng không, express và trucking nội địa, cùng sự hỗ trợ vận hành của Ocean Trans Vietnam. Hàng đặc thù và thủ tục hải quan phức tạp được kiểm tra theo từng trường hợp.'},
  ],
  storyTitle:'Mỗi lô hàng đều mang theo một khát vọng.',
  story:[
   'Những bước đi đầu tiên của một đứa trẻ thường là những bước đi khó khăn nhất. Nhưng chính những bước nhỏ ấy mở đầu cho một hành trình lớn. Lô hàng đầu tiên của một doanh nghiệp cũng vậy.',
   'Đằng sau mỗi đơn hàng là một người đang xây dựng tương lai: mong muốn một cuộc sống tốt hơn, khát khao chứng minh mình làm được, hoặc đơn giản là sự can đảm để hỏi: “Tại sao không nhỉ?”',
   'Vận chuyển quốc tế là bài toán về chi phí, thời gian, chứng từ và rủi ro. Nếu phải dành quá nhiều tâm trí cho những điều đó, bạn khó có thể tập trung phát triển kinh doanh.',
   'Đó là lý do tôi xây dựng BYJ — Booking by John Logistics. Với sự hỗ trợ vận hành từ Ocean Trans Vietnam, tôi giữ liên lạc, theo sát những mốc đã thống nhất của lô hàng và cùng bạn xử lý từng quyết định tiếp theo.',
   'Dù hàng hóa đi bao xa, bạn vẫn có người để liên hệ, trao đổi và cùng tìm phương án phù hợp. Bởi với tôi, logistics còn là đồng hành cùng sự phát triển của những con người phía sau mỗi lô hàng.',
  ],
  readStory:'Đọc câu chuyện của John',processTitle:'Rõ bước tiếp theo trên từng chặng đường',
  steps:[{title:'Chia sẻ thông tin hàng',body:'Gửi nơi đi, nơi đến, mặt hàng và cách liên hệ. Nếu chưa rõ một chi tiết, hãy cho John biết những gì bạn đã có.'},{title:'Cùng xem phương án',body:'Kiểm tra tuyến, phạm vi phí, chứng từ và tình trạng chỗ hiện tại trước khi xác nhận booking.'},{title:'Theo sát hành trình',body:'Thống nhất các mốc và cách cập nhật. Nếu điều kiện thay đổi, cùng trao đổi ảnh hưởng và phương án tiếp theo.'}],
  next:'Bạn có lô hàng cần trao đổi? Gửi yêu cầu báo giá hoặc liên hệ trực tiếp John qua WhatsApp.',
 },
 it: {
  title:'Spedizioni dal Vietnam con John | BYJ Logistics',
  description:'Pianifica spedizioni via mare, aereo ed express con John Ly, referente diretto in Vietnam. Opzioni chiare e supporto operativo di Ocean Trans Vietnam.',
  support:'Il tuo referente logistico diretto in Vietnam. Con il supporto operativo di Ocean Trans Vietnam.',
  value:'Prezzi competitivi. Attenzione personale. Gestione professionale.',
  choose:'Di cosa ha bisogno la tua prossima spedizione?',
  audiences:[{title:'Prima spedizione internazionale?',body:'Parti dalla rotta e dal prodotto. John ti aiuta a individuare documenti, costi e verifiche necessarie prima della prenotazione.'},{title:'Esporti regolarmente?',body:'Confronta opzioni concrete in base alla data di merce pronta, alle voci di costo complessive e alle priorità di consegna.'},{title:'Sei uno spedizioniere estero?',body:'Un referente identificato in Vietnam per il coordinamento all’origine, costi locali chiari e aggiornamenti sulla spedizione.'}],
  quote:'Pianifica la spedizione',talk:'Parla con John',why:'Una persona da chiamare. Un piano comprensibile.',
  reasons:[{title:'Responsabilità diretta',body:'Parla con John Ly dalla prima richiesta alle tappe concordate della spedizione. Sai a chi rivolgerti quando nasce una domanda.'},{title:'Opzioni motivate',body:'Confronta costi, rotta e tempi sulla tua merce reale. Costi inclusi, esclusioni e voci da confermare vengono chiariti prima della prenotazione.'},{title:'Esperienza in più modalità',body:'John ha esperienza pratica nel trasporto marittimo, aereo, express e stradale interno, con il supporto operativo di Ocean Trans Vietnam. Merci speciali e pratiche doganali complesse vengono verificate caso per caso.'}],
  storyTitle:'Ogni spedizione porta con sé un’ambizione.',
  story:['I primi passi di un bambino sono spesso i più difficili. Eppure aprono un viaggio molto più grande. Anche la prima spedizione di un’impresa può essere così.','Dietro ogni ordine c’è una persona che costruisce qualcosa: un futuro migliore, la fiducia per dimostrare un’idea, o semplicemente il coraggio di chiedersi: “Perché no?”','Spedire all’estero richiede scelte su costi, tempi, documenti e rischi. Quando questi dubbi assorbono tutta l’attenzione, diventa difficile concentrarsi sulla crescita dell’attività.','Per questo ho creato BYJ — Booking by John Logistics. Con il supporto operativo di Ocean Trans Vietnam, mantengo il contatto, seguo le tappe concordate e ti aiuto ad affrontare la decisione successiva.','Ovunque viaggi la tua merce, hai una persona da contattare per parlare della situazione e cercare una soluzione adeguata. Per me, la logistica significa anche accompagnare la crescita delle persone dietro ogni carico.'],
  readStory:'Leggi la storia di John',processTitle:'Un prossimo passo chiaro, in ogni fase',
  steps:[{title:'Descrivi la merce',body:'Comunica origine, destinazione, prodotto e recapito. Se un dato è incerto, condividi ciò che sai.'},{title:'Valuta le opzioni',body:'Verifica insieme a John rotta, costi, documenti e disponibilità attuale prima di confermare.'},{title:'Segui il viaggio',body:'Concorda tappe e aggiornamenti. Se le condizioni cambiano, valuta l’impatto e i passi possibili.'}],
  next:'Hai una spedizione da discutere? Usa il modulo di preventivo o parla con John su WhatsApp.',
 },
 es: {
  title:'Envíos desde Vietnam con John | BYJ Logistics',
  description:'Planifica envíos marítimos, aéreos y express con John Ly, tu contacto directo en Vietnam. Opciones claras y respaldo operativo de Ocean Trans Vietnam.',
  support:'Tu contacto logístico directo en Vietnam. Con respaldo operativo de Ocean Trans Vietnam.',
  value:'Precios competitivos. Atención personal. Gestión profesional.',
  choose:'¿Qué necesita tu próximo envío?',
  audiences:[{title:'¿Tu primer envío internacional?',body:'Empieza por la ruta y el producto. John te ayuda a identificar documentos, costes y pasos que revisar antes de reservar.'},{title:'¿Exportas habitualmente?',body:'Compara opciones según la fecha de disponibilidad de la carga, el alcance del coste total y tus prioridades de entrega.'},{title:'¿Eres un agente de carga extranjero?',body:'Un contacto identificado en Vietnam para coordinar el origen, aclarar los gastos locales y recibir novedades del envío.'}],
  quote:'Planificar mi envío',talk:'Hablar con John',why:'Una persona a quien llamar. Un plan que puedes entender.',
  reasons:[{title:'Responsabilidad directa',body:'Habla con John Ly desde la primera consulta hasta los hitos acordados. Sabes a quién acudir cuando surge una pregunta.'},{title:'Opciones con contexto',body:'Compara costes, ruta y tiempos según tu carga real. Se aclaran los cargos incluidos, las exclusiones y los puntos pendientes antes de reservar.'},{title:'Experiencia en varios modos',body:'John tiene experiencia práctica en transporte marítimo, aéreo, express y terrestre nacional, con respaldo operativo de Ocean Trans Vietnam. Las cargas especiales y los trámites aduaneros complejos se revisan caso por caso.'}],
  storyTitle:'Cada envío lleva una aspiración.',
  story:['Los primeros pasos de un niño suelen ser los más difíciles. Sin embargo, dan comienzo a un viaje mucho mayor. El primer envío de una empresa puede sentirse igual.','Detrás de cada pedido hay alguien construyendo algo: un futuro mejor, la confianza para demostrar una idea o, simplemente, el valor de preguntar: “¿Por qué no?”','El transporte internacional exige decisiones sobre costes, tiempos, documentos y riesgos. Si esas preguntas ocupan toda tu atención, es más difícil concentrarte en hacer crecer tu negocio.','Por eso creé BYJ — Booking by John Logistics. Con el respaldo operativo de Ocean Trans Vietnam, mantengo el contacto, sigo los hitos acordados y te ayudo a abordar la siguiente decisión.','Por lejos que viaje tu carga, tienes a alguien con quien hablar de la situación y buscar una solución adecuada. Para mí, la logística también consiste en acompañar el crecimiento de las personas detrás de la mercancía.'],
  readStory:'Leer la historia de John',processTitle:'Un siguiente paso claro en cada etapa',
  steps:[{title:'Cuéntanos sobre la carga',body:'Comparte origen, destino, producto y contacto. Si falta un dato, explica a John lo que ya sabes.'},{title:'Revisa las opciones',body:'Revisa la ruta, el alcance de los cargos, los documentos y la disponibilidad actual antes de confirmar.'},{title:'Sigue el recorrido',body:'Acuerda los hitos y las actualizaciones. Si cambian las condiciones, analiza el impacto y los siguientes pasos posibles.'}],
  next:'¿Quieres hablar de un envío? Usa el formulario de cotización o contacta con John por WhatsApp.',
 },
 id: {
  title:'Pengiriman dari Vietnam bersama John | BYJ Logistics',
  description:'Rencanakan pengiriman laut, udara dan express bersama John Ly, kontak langsung di Vietnam. Opsi jelas dengan dukungan operasional Ocean Trans Vietnam.',
  support:'Kontak logistik langsung Anda di Vietnam. Dengan dukungan operasional Ocean Trans Vietnam.',
  value:'Harga kompetitif. Perhatian personal. Penanganan profesional.',
  choose:'Apa yang dibutuhkan pengiriman Anda berikutnya?',
  audiences:[{title:'Baru pertama mengirim ke luar negeri?',body:'Mulai dari rute dan produk. John membantu mengidentifikasi dokumen, biaya dan langkah yang perlu diperiksa sebelum booking.'},{title:'Sudah rutin mengekspor?',body:'Bandingkan opsi berdasarkan tanggal kargo siap, cakupan biaya total dan prioritas pengiriman Anda.'},{title:'Mitra freight forwarding di luar negeri?',body:'Satu kontak yang jelas di Vietnam untuk koordinasi asal, rincian biaya lokal dan pembaruan pengiriman.'}],
  quote:'Rencanakan pengiriman',talk:'Bicara dengan John',why:'Ada orang untuk dihubungi. Ada rencana yang jelas.',
  reasons:[{title:'Tanggung jawab langsung',body:'Berkomunikasi dengan John Ly sejak pertanyaan awal hingga tahapan pengiriman yang disepakati. Anda tahu siapa yang harus dihubungi saat ada pertanyaan.'},{title:'Opsi sesuai kondisi',body:'Bandingkan biaya, rute dan waktu berdasarkan kargo Anda. Biaya yang termasuk, pengecualian dan hal yang menunggu konfirmasi diperjelas sebelum booking.'},{title:'Pengalaman berbagai moda',body:'John memiliki pengalaman langsung dalam angkutan laut, udara, express dan trucking domestik, dengan dukungan operasional Ocean Trans Vietnam. Kargo khusus dan kebutuhan bea cukai yang rumit diperiksa per kasus.'}],
  storyTitle:'Setiap pengiriman membawa sebuah harapan.',
  story:['Langkah pertama seorang anak sering kali paling sulit. Namun, langkah kecil itu mengawali perjalanan yang jauh lebih besar. Pengiriman pertama sebuah usaha bisa terasa serupa.','Di balik setiap pesanan ada seseorang yang membangun sesuatu: masa depan yang lebih baik, keyakinan untuk membuktikan ide, atau sekadar keberanian bertanya, “Mengapa tidak?”','Pengiriman internasional membutuhkan keputusan tentang biaya, waktu, dokumen dan risiko. Jika semua itu menyita perhatian, Anda sulit berfokus mengembangkan bisnis.','Itulah alasan saya membangun BYJ — Booking by John Logistics. Dengan dukungan operasional Ocean Trans Vietnam, saya menjaga komunikasi, mengikuti tahapan yang disepakati dan membantu Anda menentukan langkah berikutnya.','Sejauh apa pun kargo Anda berjalan, ada seseorang untuk dihubungi, diajak berdiskusi dan mencari solusi yang sesuai. Bagi saya, logistik juga berarti mendampingi pertumbuhan orang-orang di balik setiap kargo.'],
  readStory:'Baca kisah John',processTitle:'Langkah berikutnya yang jelas di setiap tahap',
  steps:[{title:'Ceritakan tentang kargo',body:'Bagikan asal, tujuan, produk dan kontak Anda. Jika ada detail yang belum pasti, sampaikan yang sudah Anda ketahui.'},{title:'Tinjau opsi bersama',body:'Periksa rute, cakupan biaya, dokumen dan ketersediaan terkini sebelum mengonfirmasi booking.'},{title:'Ikuti perjalanan',body:'Sepakati tahapan dan pembaruan. Jika kondisi berubah, diskusikan dampak serta langkah yang tersedia.'}],
  next:'Ingin mendiskusikan pengiriman? Gunakan formulir penawaran atau hubungi John melalui WhatsApp.',
 },
};
export function getBrandCopy(locale: string): BrandCopy {
 return brandCopy[locale as keyof typeof brandCopy] || brandCopy.en;
}
