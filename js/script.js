/* ============================================================
   GAR MARKETING — script.js v3.0 MULTIPAGE
   ============================================================ */
'use strict';

const translations = {
  es: {
    nav_services:'Servicios', nav_results:'Portafolio', nav_about:'Sobre mí',
    nav_testimonials:'Testimonios', nav_contact:'Contacto', nav_cta:'📱 Obtener clientes',
    contact_phone_label:'Teléfono', contact_location_label:'Ubicación', contact_location_val:'Alicante, España 🇪🇸',
    trust_guarantee:'✅ Garantía 30 días', trust_response:'⚡ Respuesta <5h', trust_confidential:'🔒 100% Confidencial', trust_langs:'🌍 ES · EN · RU · ZH',
    logo_sub:'Digital marketing en España',
    hero_title_1:'Clientes,', hero_title_2:'no clics',
    hero_title_3:'Conseguimos clientes', hero_title_4:'en 30 días sin gastos innecesarios',
    hero_subtitle:'Webs que venden, publicidad rentable, contenido en redes sociales y producción de vídeo.',
    hero_warning:'Cada día sin marketing pierdes clientes frente a tu competencia',
    hero_langs_note:'Llegamos a clientes internacionales en España que tu competencia no puede alcanzar:',
    hero_guarantee:'✅ Si no ves resultados en 30 días — trabajamos gratis hasta conseguirlos',
    hero_cta1:'📱 Obtener clientes', hero_cta2:'Ver Portafolio',
    hero_stat1:'+200', hero_stat1_label:'Proyectos completados',
    hero_stat2:'3×', hero_stat2_label:'ROI medio por cliente',
    hero_stat3:'< 5h', hero_stat3_label:'Respuesta en menos de 5 horas',
    marquee_item1:'Diseño Web', marquee_item2:'Google Ads', marquee_item3:'Google Maps',
    marquee_item4:'Redes Sociales', marquee_item5:'SEO Local', marquee_item6:'Vídeo Marketing',
    marquee_item7:'Landing Pages', marquee_item8:'Branding Digital',
    proof_clients:'+500', proof_clients_label:'clientes conseguidos en España',
    proof_budget:'+2M€', proof_budget_label:'gestionados en publicidad',
    proof_biz:'+80', proof_biz_label:'negocios en España confiaron en nosotros',
    problem_label:'El Problema → La Solución', problem_title:'¿Tu negocio es invisible online?',
    problem_subtitle:'Cada día sin presencia digital, pierdes clientes ante tu competencia.',
    problem1_title:'Sin web o web anticuada', problem1_text:'Tu competencia convierte visitas en ventas mientras tú no tienes nada.',
    problem2_title:'Google te ignora', problem2_text:'No apareces en búsquedas locales ni en Google Maps.',
    problem3_title:'Redes sociales muertas', problem3_text:'Sin estrategia, sin engagement, sin convertir seguidores en clientes.',
    problem4_title:'Anuncios que no funcionan', problem4_text:'Sin el conocimiento correcto, es dinero perdido.',
    solution_step1_title:'Presencia Digital Profesional', solution_step1_text:'Web de alta conversión + Google Business optimizado.',
    solution_step2_title:'Tráfico de Calidad', solution_step2_text:'Google Ads y SEO local para atraer clientes que ya buscan lo que ofreces.',
    solution_step3_title:'Contenido que Convierte', solution_step3_text:'Redes sociales con vídeos profesionales y planes de contenido.',
    funnel4:'💰 Más Clientes = Más Ingresos', funnel4_sub:'Resultado final garantizado',
    pain_title:'La mayoría de negocios en España…',
    pain_1:'Pierden presupuesto en anuncios que no generan clientes',
    pain_2:'No saben qué funciona y qué no en su publicidad',
    pain_3:'Tienen un sitio web que no convierte visitantes en clientes',
    pain_4:'Reciben 0 solicitudes de su página de redes sociales',
    pain_fix_title:'Nosotros lo arreglamos', pain_fix_sub:'Con un sistema probado que genera clientes reales, no métricas vacías',
    services_label:'Servicios', services_title:'Todo lo que necesita tu negocio', services_subtitle:'Cuatro servicios clave, una sola estrategia integrada.',
    svc1_title:'Webs que convierten en clientes', svc1_desc:'Landing pages y webs profesionales para convertir visitantes en clientes.',
    svc1_f1:'Diseño premium personalizado', svc1_f2:'Optimizada para conversión (CRO)', svc1_f3:'SEO técnico incluido', svc1_f4:'Entrega en 7 días',
    svc2_title:'Google Ads que traen solicitudes', svc2_desc:'Campañas diseñadas para maximizar tu ROI. Solo pagas por resultados reales.',
    svc2_f1:'Configuración profesional', svc2_f2:'Segmentación ultra-precisa', svc2_f3:'Optimización semanal', svc2_f4:'Informes mensuales',
    svc3_title:'Google Maps que te hace visible', svc3_desc:'Posiciona tu negocio en Google Maps y atrae clientes locales en piloto automático.',
    svc3_f1:'Optimización completa GMB', svc3_f2:'Estrategia de reseñas', svc3_f3:'SEO local', svc3_f4:'Monitorización de reputación',
    svc4_title:'Instagram y TikTok que generan solicitudes', svc4_desc:'Contenido estratégico para Instagram, TikTok y Facebook.',
    svc4_f1:'Plan de contenido mensual', svc4_f2:'Producción de vídeos y reels', svc4_f3:'Gestión y programación', svc4_f4:'Análisis de resultados',
    howto_label:'Cómo Trabajamos', howto_title:'3 pasos para conseguir tus primeros clientes',
    howto_subtitle:'Un proceso simple y transparente. Sin tecnicismos, sin sorpresas.',
    howto_1_title:'Analizamos tu negocio', howto_1_desc:'Estudiamos tu sector, tu competencia y tu cliente ideal.',
    howto_2_title:'Lanzamos la campaña', howto_2_desc:'Creamos tu web, configuramos los anuncios y activamos tu presencia online.',
    howto_3_title:'Recibes clientes', howto_3_desc:'En los primeros 30 días ves resultados reales: llamadas, formularios, reservas.',
    results_label:'Resultados', results_title:'Números que hablan por sí solos', results_subtitle:'Resultados reales de clientes reales en toda España.',
    stat1_val:'+340%', stat1_label:'Incremento de tráfico web',
    stat2_val:'€2.8M', stat2_label:'Facturación generada',
    stat3_val:'98%', stat3_label:'Satisfacción de clientes',
    stat4_val:'< 30', stat4_label:'Días para ver resultados',
    case_label:'✅ Caso de Éxito',
    case1_client:'Gimnasio · España', case1_title:'De 50 a 200 socios en 3 meses',
    case1_before_after:'Antes: <strong>50 clientes</strong> &nbsp;→&nbsp; Después: <strong>200 clientes en 3 meses</strong>',
    case1_m1:'+300%', case1_m1l:'Nuevos socios', case1_m2:'€1.5k', case1_m2l:'Inversión', case1_m3:'€20k', case1_m3l:'Ingreso/mes',
    case2_client:'Restaurante · Benidorm', case2_title:'De invisible a #1 en Google Maps',
    case2_before_after:'Antes: <strong>Posición #24</strong> &nbsp;→&nbsp; Después: <strong>#1 en búsquedas locales</strong>',
    case2_m1:'#1', case2_m1l:'Google Maps', case2_m2:'+180%', case2_m2l:'Reservas', case2_m3:'4.9★', case2_m3l:'Valoración',
    case3_client:'Salón de Belleza · Elche', case3_title:'Triplicó las citas con Instagram Ads',
    case3_before_after:'Antes: <strong>8 citas/semana</strong> &nbsp;→&nbsp; Después: <strong>25 citas/semana</strong>',
    case3_m1:'3×', case3_m1l:'Citas semanales', case3_m2:'€0.80', case3_m2l:'Coste/lead', case3_m3:'+420%', case3_m3l:'Seguidores',
    ao_label:'Tus Dudas', ao_title:'Cerramos tus miedos antes de empezar',
    ao_1_fear:'😰 "Tengo miedo de tirar el dinero"', ao_1_title:'No tiramos presupuesto — trabajamos por sistema',
    ao_1_text:'Cada euro tiene un destino claro. Informes semanales. Si no hay resultados en 30 días, seguimos gratis.',
    ao_2_fear:'😰 "No entiendo nada de marketing digital"', ao_2_title:'Nosotros nos encargamos de todo',
    ao_2_text:'Tú te dedicas a tu negocio. Nosotros gestionamos todo lo técnico. Informes claros, sin tecnicismos.',
    ao_3_fear:'😰 "He contratado antes y no funcionó"', ao_3_title:'Trabajamos orientados a resultados, no a horas',
    ao_3_text:'No cobramos por estar. Cobramos por conseguirte clientes. Garantía de 30 días: resultados o trabajamos gratis.',
    ao_4_fear:'😰 "No tengo tiempo para reuniones"', ao_4_title:'Todo por WhatsApp, rápido y directo',
    ao_4_text:'Sin reuniones infinitas. Actualizaciones por WhatsApp. Respuesta en menos de 5 horas.',
    whyme_label:'Sobre Mí', whyme_title:'¿Por qué elegirme a mí y no a una agencia?',
    whyme_subtitle:'Trabajo directamente contigo, sin intermediarios, con foco total en tus resultados.',
    whyme1_title:'Multilingüe (ES/EN/RU/ZH)', whyme1_text:'Accedo a mercados que tu competencia no puede.',
    whyme2_title:'Experto Local en España', whyme2_text:'Conozco el mercado alicantino y las temporadas clave.',
    whyme3_title:'Ejecución Ultra-rápida', whyme3_text:'Primeros resultados en menos de 30 días. Tu web lista en 7 días.',
    whyme4_title:'Atención Personal 1:1', whyme4_text:'Hablas directamente conmigo. Disponible por WhatsApp.',
    profile_name:'Garik Katanian', profile_role:'Especialista en Marketing Digital · España',
    tl1_years:'2008 – 2015', tl1_title:'Ventas y negociación', tl1_desc:'Formación intensiva en ventas, negociación y persuasión.',
    tl2_years:'2015 – 2022', tl2_title:'Marketing internacional', tl2_desc:'Director de marketing en empresa internacional. Europa, Rusia y Asia.',
    tl3_years:'2022 – Presente', tl3_title:'Agencia de Marketing Digital', tl3_desc:'Fundador de Gar Marketing. Ayudo a negocios locales en España.',
    testimonials_label:'Testimonios', testimonials_title:'Lo que dicen mis clientes',
    t1_text:'En 6 semanas pasamos de ser invisibles en Google a aparecer en el top 3. Las reservas se triplicaron.',
    t1_name:'Carlos R.', t1_biz:'Restaurante La Marina · Benidorm',
    t2_text:'Probé otras agencias y tiré el dinero. Con Garik vi resultados en las primeras 2 semanas.',
    t2_name:'María T.', t2_biz:'Studio Pilates · Benidorm',
    t3_text:'La web que me hizo convierte mucho mejor que la anterior. Los clientes llaman directamente desde el móvil.',
    t3_name:'Andrei K.', t3_biz:'Inmobiliaria Costa Blanca',
    t4_text:'Gracias al trabajo en redes sociales y vídeo, mi salón se llenó de clientes nuevos.',
    t4_name:'Sofía L.', t4_biz:'Salón Beauty · Elche',
    t5_text:'Hablo ruso y la comunicación fue perfecta. Los resultados en Google Maps superaron mis expectativas.',
    t5_name:'Dmitri V.', t5_biz:'Clínica Estética · España',
    t6_text:'Mi gimnasio pasó de 40 a 190 miembros activos en 4 meses. La mejor inversión que he hecho.',
    t6_name:'Javier M.', t6_biz:'FitLife Gym · San Vicente',
    cta_urgency:'⚡ Solo 3 plazas disponibles este mes',
    cta_title_1:'¿Listo para llenar', cta_title_2:'tu negocio de clientes?',
    cta_sub:'Reserva una consulta gratuita de 30 minutos. Analizo tu situación y te explico exactamente qué haría.',
    cta_guarantee:'✅ Si no ves resultados en 30 días — trabajamos gratis hasta conseguirlos',
    cta_btn1:'📱 Obtener clientes', cta_btn2:'Ver Precios',
    slots_note:'🔥 Solo quedan <strong>3 plazas</strong> para nuevos clientes este mes.',
    contact_label:'Contacto', contact_title:'Hablemos de tu negocio',
    contact_subtitle:'Escríbeme por WhatsApp o rellena el formulario. Respondo en menos de 5 horas.',
    form_heading:'Envíame un mensaje',
    form_name_label:'Tu nombre *', form_name_ph:'Juan García',
    form_phone_label:'Tu teléfono (WhatsApp) *', form_phone_ph:'+34 600 000 000',
    form_biz_label:'Tu tipo de negocio', form_biz_ph:'Ej: Restaurante, Gimnasio, Salón...',
    form_msg_label:'Mensaje', form_msg_ph:'Cuéntame sobre tu negocio y qué necesitas...',
    form_submit:'Enviar Mensaje', form_note:'🔒 Tus datos son confidenciales. Sin spam.',
    form_success:'✅ ¡Mensaje enviado! Te contactaré en menos de 5 horas.',
    footer_desc:'Marketing digital para negocios en toda España.',
    footer_services:'Servicios', footer_contact_title:'Contacto',
    rights:'© 2025 Gar Marketing. Todos los derechos reservados.',
    keywords:'marketing digital españa · crear página web españa · google ads españa · seo local españa',
    wa_tooltip:'💬 ¡Escríbeme ahora!',
    btn_start:'Empezar Ahora →', btn_free_analysis:'🔍 Análisis gratuito de tu negocio',
    btn_talk_garik:'📱 Hablar con Garik', btn_prices:'📱 Consultar Precios por WhatsApp',
    dash_clients:'Nuevos Clientes', dash_reviews:'Reseñas Google',
    dash_revenue:'Ingresos del Cliente (€)', dash_total:'Facturación Generada', dash_vs:'vs año anterior',
    typed_prefix:'Especialista para',
  },
  en: {
    nav_services:'Services', nav_results:'Portfolio', nav_about:'About Me',
    nav_testimonials:'Testimonials', nav_contact:'Contact', nav_cta:'📱 Get clients',
    contact_phone_label:'Phone', contact_location_label:'Location', contact_location_val:'Alicante, Spain 🇪🇸',
    trust_guarantee:'✅ 30-day guarantee', trust_response:'⚡ Response <5h', trust_confidential:'🔒 100% Confidential', trust_langs:'🌍 ES · EN · RU · ZH',
    logo_sub:'Digital marketing in Spain',
    hero_title_1:'Clients,', hero_title_2:'not clicks',
    hero_title_3:'We deliver clients', hero_title_4:'in 30 days with no unnecessary spend',
    hero_subtitle:'Selling websites, profitable advertising, social media content and video production.',
    hero_warning:'Every day without marketing you lose clients to your competition',
    hero_langs_note:'We reach international clients in Spain your competition cannot:',
    hero_guarantee:'✅ If you see no results in 30 days — we work for free until you do',
    hero_cta1:'📱 Get clients', hero_cta2:'View Portfolio',
    hero_stat1:'+200', hero_stat1_label:'Projects completed',
    hero_stat2:'3×', hero_stat2_label:'Average client ROI',
    hero_stat3:'< 5h', hero_stat3_label:'Response in under 5 hours',
    marquee_item1:'Web Design', marquee_item2:'Google Ads', marquee_item3:'Google Maps',
    marquee_item4:'Social Media', marquee_item5:'Local SEO', marquee_item6:'Video Marketing',
    marquee_item7:'Landing Pages', marquee_item8:'Digital Branding',
    proof_clients:'+500', proof_clients_label:'clients delivered in Spain',
    proof_budget:'+€2M', proof_budget_label:'managed in advertising spend',
    proof_biz:'+80', proof_biz_label:'businesses in Spain have trusted us',
    problem_label:'The Problem → The Solution', problem_title:'Is your business invisible online?',
    problem_subtitle:'Every day without a digital presence, you lose clients to your competition.',
    problem1_title:'No website or outdated one', problem1_text:'Your competition converts visits into sales while you have nothing.',
    problem2_title:'Google ignores you', problem2_text:"You don't appear in local searches or Google Maps.",
    problem3_title:'Dead social media', problem3_text:'No strategy, no engagement, no converting followers into clients.',
    problem4_title:"Ads that don't work", problem4_text:"Without the right knowledge, it's money thrown away.",
    solution_step1_title:'Professional Digital Presence', solution_step1_text:'High-converting website + optimized Google Business profile.',
    solution_step2_title:'Quality Traffic', solution_step2_text:'Google Ads and local SEO to attract clients already searching for you.',
    solution_step3_title:'Content That Converts', solution_step3_text:'Social media with professional videos and content plans.',
    funnel4:'💰 More Clients = More Revenue', funnel4_sub:'Guaranteed final result',
    pain_title:'Most businesses in Spain…',
    pain_1:'Waste their budget on ads that generate no clients',
    pain_2:"Have no idea what works and what doesn't in their advertising",
    pain_3:"Have a website that doesn't convert visitors into clients",
    pain_4:'Receive 0 inquiries from their social media page',
    pain_fix_title:'We fix it', pain_fix_sub:'With a proven system that generates real clients, not empty metrics',
    services_label:'Services', services_title:'Everything your business needs', services_subtitle:'Four key services, one integrated strategy.',
    svc1_title:'Websites that convert into clients', svc1_desc:'Professional landing pages and websites to convert visitors into clients.',
    svc1_f1:'Custom premium design', svc1_f2:'Conversion optimization (CRO)', svc1_f3:'Technical SEO included', svc1_f4:'Delivered in 7 days',
    svc2_title:'Google Ads that bring inquiries', svc2_desc:'Campaigns designed to maximize your ROI. Only pay for real results.',
    svc2_f1:'Professional setup', svc2_f2:'Ultra-precise targeting', svc2_f3:'Weekly optimization', svc2_f4:'Monthly reports',
    svc3_title:'Google Maps that makes you visible', svc3_desc:'Position your business on Google Maps and attract local clients on autopilot.',
    svc3_f1:'Full GMB optimization', svc3_f2:'Review generation strategy', svc3_f3:'Local SEO', svc3_f4:'Reputation monitoring',
    svc4_title:'Instagram & TikTok that generate leads', svc4_desc:'Strategic content for Instagram, TikTok, and Facebook.',
    svc4_f1:'Monthly content plan', svc4_f2:'Video and reels production', svc4_f3:'Management & scheduling', svc4_f4:'Results analysis',
    howto_label:'How We Work', howto_title:'3 steps to your first clients',
    howto_subtitle:'A simple and transparent process. No jargon, no surprises.',
    howto_1_title:'We analyze your business', howto_1_desc:'We study your sector, competition and ideal client.',
    howto_2_title:'We launch the campaign', howto_2_desc:'We build your website, set up ads and activate your online presence.',
    howto_3_title:'You receive clients', howto_3_desc:'In the first 30 days you see real results: calls, forms, bookings.',
    results_label:'Results', results_title:'Numbers that speak for themselves', results_subtitle:'Real results from real clients all over Spain.',
    stat1_val:'+340%', stat1_label:'Average web traffic increase',
    stat2_val:'€2.8M', stat2_label:'Revenue generated for clients',
    stat3_val:'98%', stat3_label:'Client satisfaction rate',
    stat4_val:'< 30', stat4_label:'Days to see first results',
    case_label:'✅ Success Story',
    case1_client:'Gym · Spain', case1_title:'From 50 to 200 members in 3 months',
    case1_before_after:'Before: <strong>50 clients</strong> &nbsp;→&nbsp; After: <strong>200 clients in 3 months</strong>',
    case1_m1:'+300%', case1_m1l:'New members', case1_m2:'€1.5k', case1_m2l:'Investment', case1_m3:'€20k', case1_m3l:'Monthly revenue',
    case2_client:'Restaurant · Benidorm', case2_title:'From invisible to #1 on Google Maps',
    case2_before_after:'Before: <strong>Position #24</strong> &nbsp;→&nbsp; After: <strong>#1 in local searches</strong>',
    case2_m1:'#1', case2_m1l:'Google Maps', case2_m2:'+180%', case2_m2l:'Bookings', case2_m3:'4.9★', case2_m3l:'Rating',
    case3_client:'Beauty Salon · Elche', case3_title:'Tripled appointments with Instagram Ads',
    case3_before_after:'Before: <strong>8 appts/week</strong> &nbsp;→&nbsp; After: <strong>25 appts/week</strong>',
    case3_m1:'3×', case3_m1l:'Weekly appointments', case3_m2:'€0.80', case3_m2l:'Cost/lead', case3_m3:'+420%', case3_m3l:'Followers',
    ao_label:'Your Concerns', ao_title:'We address your fears before you start',
    ao_1_fear:'😰 "I\'m afraid of wasting money"', ao_1_title:'We never waste budget — we work by system',
    ao_1_text:'Every euro has a clear purpose. Weekly reports with real data. No results in 30 days — we keep working for free.',
    ao_2_fear:'😰 "I don\'t understand digital marketing"', ao_2_title:'We handle everything for you',
    ao_2_text:'You focus on your business. We handle all the technical side. Clear reports, no jargon.',
    ao_3_fear:'😰 "I\'ve tried before and it didn\'t work"', ao_3_title:'We work for results, not hours',
    ao_3_text:"We don't charge for being there. We charge for getting you clients. 30-day guarantee: results or we work for free.",
    ao_4_fear:'😰 "I don\'t have time for meetings"', ao_4_title:'Everything via WhatsApp, fast and direct',
    ao_4_text:'No endless meetings. Updates on WhatsApp. Response in under 5 hours.',
    whyme_label:'About Me', whyme_title:'Why choose me over an agency?',
    whyme_subtitle:'I work directly with you, no middlemen, fully focused on your results.',
    whyme1_title:'Multilingual (ES/EN/RU/ZH)', whyme1_text:'I access markets your competition cannot reach.',
    whyme2_title:'Local Spain Expert', whyme2_text:'I know the Alicante market and the key seasons for your business.',
    whyme3_title:'Ultra-Fast Execution', whyme3_text:'First results in under 30 days. Your website ready in 7 days.',
    whyme4_title:'1:1 Personal Attention', whyme4_text:'You talk directly to me. Available on WhatsApp whenever you need.',
    profile_name:'Garik Katanian', profile_role:'Digital Marketing Specialist · Spain',
    tl1_years:'2008 – 2015', tl1_title:'Sales & Negotiation', tl1_desc:'Intensive training in sales, negotiation and persuasion.',
    tl2_years:'2015 – 2022', tl2_title:'International Marketing', tl2_desc:'Marketing director at an international company. Europe, Russia and Asia.',
    tl3_years:'2022 – Present', tl3_title:'Digital Marketing Agency', tl3_desc:'Founder of Gar Marketing. Helping local businesses in Spain grow.',
    testimonials_label:'Testimonials', testimonials_title:'What my clients say',
    t1_text:'In 6 weeks we went from invisible on Google to the top 3. Bookings tripled.',
    t1_name:'Carlos R.', t1_biz:'Restaurante La Marina · Benidorm',
    t2_text:'I tried other agencies and wasted money. With Garik I saw results in the first 2 weeks.',
    t2_name:'María T.', t2_biz:'Studio Pilates · Benidorm',
    t3_text:'The website he built converts much better than the previous one. Clients call directly from their phones.',
    t3_name:'Andrei K.', t3_biz:'Costa Blanca Real Estate',
    t4_text:'Thanks to the social media and video work, my salon was filled with new clients.',
    t4_name:'Sofía L.', t4_biz:'Beauty Salon · Elche',
    t5_text:'I speak Russian and communication was perfect. Google Maps results exceeded my expectations.',
    t5_name:'Dmitri V.', t5_biz:'Aesthetic Clinic · Spain',
    t6_text:'My gym went from 40 to 190 active members in 4 months. Best investment I ever made.',
    t6_name:'Javier M.', t6_biz:'FitLife Gym · San Vicente',
    cta_urgency:'⚡ Only 3 spots available this month',
    cta_title_1:'Ready to fill your', cta_title_2:'business with clients?',
    cta_sub:'Book a free 30-minute consultation. I analyze your situation and explain exactly what I would do.',
    cta_guarantee:'✅ If you see no results in 30 days — we work for free until you do',
    cta_btn1:'📱 Get clients', cta_btn2:'See Pricing',
    slots_note:'🔥 Only <strong>3 spots</strong> available for new clients this month.',
    contact_label:'Contact', contact_title:"Let's talk about your business",
    contact_subtitle:'Message me on WhatsApp or fill in the form. I respond in under 5 hours.',
    form_heading:'Send me a message',
    form_name_label:'Your name *', form_name_ph:'John Smith',
    form_phone_label:'Your phone (WhatsApp) *', form_phone_ph:'+34 600 000 000',
    form_biz_label:'Your type of business', form_biz_ph:'E.g. Restaurant, Gym, Salon...',
    form_msg_label:'Message', form_msg_ph:'Tell me about your business and what you need...',
    form_submit:'Send Message', form_note:'🔒 Your data is confidential. No spam.',
    form_success:'✅ Message sent! I will contact you in under 5 hours.',
    footer_desc:'Digital marketing for businesses all over Spain.',
    footer_services:'Services', footer_contact_title:'Contact',
    rights:'© 2025 Gar Marketing. All rights reserved.',
    keywords:'digital marketing spain · create website spain · google ads spain · local seo spain',
    wa_tooltip:'💬 Write to me now!',
    btn_start:'Start Now →', btn_free_analysis:'🔍 Free business analysis',
    btn_talk_garik:'📱 Talk to Garik', btn_prices:'📱 Ask for Prices on WhatsApp',
    dash_clients:'New Clients', dash_reviews:'Google Reviews',
    dash_revenue:'Client Revenue (€)', dash_total:'Generated Revenue', dash_vs:'vs last year',
    typed_prefix:'Specialist for',
  },
  ru: {
    nav_services:'Услуги', nav_results:'Портфолио', nav_about:'Обо мне',
    nav_testimonials:'Отзывы', nav_contact:'Контакты', nav_cta:'📱 Получить клиентов',
    contact_phone_label:'Телефон', contact_location_label:'Местоположение', contact_location_val:'Аликанте, Испания 🇪🇸',
    trust_guarantee:'✅ Гарантия 30 дней', trust_response:'⚡ Ответ <5ч', trust_confidential:'🔒 100% Конфиденциально', trust_langs:'🌍 ES · EN · RU · ZH',
    logo_sub:'Digital marketing в Испании',
    hero_title_1:'Клиенты,', hero_title_2:'а не клики',
    hero_title_3:'Приведём клиентов', hero_title_4:'за 30 дней без лишних расходов',
    hero_subtitle:'Продающие сайты, прибыльная реклама, контент для соцсетей и видеопродакшн.',
    hero_warning:'Каждый день без маркетинга вы теряете клиентов конкурентам',
    hero_langs_note:'Достигаем международных клиентов в Испании, которых ваши конкуренты не могут охватить:',
    hero_guarantee:'✅ Если не увидите результат за 30 дней — работаем бесплатно до его достижения',
    hero_cta1:'📱 Получить клиентов', hero_cta2:'Смотреть результаты',
    hero_stat1:'+200', hero_stat1_label:'Завершённых проектов',
    hero_stat2:'3×', hero_stat2_label:'Средний ROI клиента',
    hero_stat3:'< 5ч', hero_stat3_label:'Ответ менее чем за 5 часов',
    marquee_item1:'Веб-дизайн', marquee_item2:'Google Ads', marquee_item3:'Google Maps',
    marquee_item4:'Соцсети', marquee_item5:'Местное SEO', marquee_item6:'Видеомаркетинг',
    marquee_item7:'Лендинги', marquee_item8:'Цифровой брендинг',
    proof_clients:'+500', proof_clients_label:'клиентов привлечено в Испании',
    proof_budget:'+2M€', proof_budget_label:'управляли рекламными бюджетами',
    proof_biz:'+80', proof_biz_label:'бизнесов в Испании доверились нам',
    problem_label:'Проблема → Решение', problem_title:'Ваш бизнес невидим онлайн?',
    problem_subtitle:'Каждый день без цифрового присутствия вы теряете клиентов.',
    problem1_title:'Нет сайта или устаревший', problem1_text:'Конкуренты превращают посетителей в клиентов, а у вас ничего.',
    problem2_title:'Google вас игнорирует', problem2_text:'Вы не появляетесь в локальном поиске и Google Maps.',
    problem3_title:'Мёртвые соцсети', problem3_text:'Без стратегии, без вовлечённости, без конвертации подписчиков в клиентов.',
    problem4_title:'Реклама не работает', problem4_text:'Без нужных знаний — это выброшенные деньги.',
    solution_step1_title:'Профессиональное цифровое присутствие', solution_step1_text:'Высококонверсионный сайт + оптимизированный профиль Google Business.',
    solution_step2_title:'Качественный трафик', solution_step2_text:'Google Ads и локальное SEO для привлечения клиентов, которые уже ищут вас.',
    solution_step3_title:'Контент, который конвертирует', solution_step3_text:'Соцсети с профессиональными видео и планами контента.',
    funnel4:'💰 Больше клиентов = Больше доходов', funnel4_sub:'Гарантированный результат',
    pain_title:'Большинство бизнесов в Испании…',
    pain_1:'Тратят бюджет на рекламу, которая не приносит клиентов',
    pain_2:'Не знают, что работает в их рекламе, а что нет',
    pain_3:'Имеют сайт, который не конвертирует посетителей',
    pain_4:'Получают 0 заявок из соцсетей',
    pain_fix_title:'Мы это исправим', pain_fix_sub:'Проверенной системой, которая приносит реальных клиентов',
    services_label:'Услуги', services_title:'Всё что нужно вашему бизнесу', services_subtitle:'Четыре ключевые услуги, одна интегрированная стратегия.',
    svc1_title:'Сайты, которые конвертируют', svc1_desc:'Профессиональные лендинги и сайты для конвертации посетителей в клиентов.',
    svc1_f1:'Премиальный дизайн', svc1_f2:'Оптимизация конверсии (CRO)', svc1_f3:'Техническое SEO включено', svc1_f4:'Сдача за 7 дней',
    svc2_title:'Google Ads, который приносит заявки', svc2_desc:'Кампании для максимизации вашего ROI. Платите только за реальные результаты.',
    svc2_f1:'Профессиональная настройка', svc2_f2:'Ультраточный таргетинг', svc2_f3:'Еженедельная оптимизация', svc2_f4:'Ежемесячные отчёты',
    svc3_title:'Google Maps, который делает вас видимыми', svc3_desc:'Позиционирование в Google Maps и привлечение местных клиентов.',
    svc3_f1:'Полная оптимизация GMB', svc3_f2:'Стратегия получения отзывов', svc3_f3:'Местное SEO', svc3_f4:'Мониторинг репутации',
    svc4_title:'Instagram и TikTok, генерирующие заявки', svc4_desc:'Стратегический контент для Instagram, TikTok и Facebook.',
    svc4_f1:'Ежемесячный контент-план', svc4_f2:'Производство видео и рилсов', svc4_f3:'Управление и планирование', svc4_f4:'Анализ результатов',
    howto_label:'Как мы работаем', howto_title:'3 шага к первым клиентам',
    howto_subtitle:'Простой и прозрачный процесс. Без технического жаргона, без сюрпризов.',
    howto_1_title:'Анализируем ваш бизнес', howto_1_desc:'Изучаем вашу нишу, конкурентов и целевую аудиторию.',
    howto_2_title:'Запускаем кампанию', howto_2_desc:'Создаём сайт, настраиваем рекламу и активируем присутствие онлайн.',
    howto_3_title:'Вы получаете клиентов', howto_3_desc:'В первые 30 дней видите реальные результаты: звонки, заявки, бронирования.',
    results_label:'Результаты', results_title:'Цифры говорят сами за себя', results_subtitle:'Реальные результаты реальных клиентов по всей Испании.',
    stat1_val:'+340%', stat1_label:'Средний рост трафика',
    stat2_val:'€2.8M', stat2_label:'Выручка, сгенерированная для клиентов',
    stat3_val:'98%', stat3_label:'Удовлетворённость клиентов',
    stat4_val:'< 30', stat4_label:'Дней до первых результатов',
    case_label:'✅ История успеха',
    case1_client:'Спортзал · Испания', case1_title:'С 50 до 200 членов за 3 месяца',
    case1_before_after:'До: <strong>50 клиентов</strong> &nbsp;→&nbsp; После: <strong>200 клиентов за 3 месяца</strong>',
    case1_m1:'+300%', case1_m1l:'Новые члены', case1_m2:'€1.5k', case1_m2l:'Инвестиция', case1_m3:'€20k', case1_m3l:'Доход/мес',
    case2_client:'Ресторан · Бенидорм', case2_title:'Из невидимых в #1 на Google Maps',
    case2_before_after:'До: <strong>Позиция #24</strong> &nbsp;→&nbsp; После: <strong>#1 в локальных поисках</strong>',
    case2_m1:'#1', case2_m1l:'Google Maps', case2_m2:'+180%', case2_m2l:'Бронирования', case2_m3:'4.9★', case2_m3l:'Рейтинг',
    case3_client:'Салон красоты · Эльче', case3_title:'Утроил записи с Instagram Ads',
    case3_before_after:'До: <strong>8 записей/нед</strong> &nbsp;→&nbsp; После: <strong>25 записей/нед</strong>',
    case3_m1:'3×', case3_m1l:'Записей в неделю', case3_m2:'€0.80', case3_m2l:'Стоимость лида', case3_m3:'+420%', case3_m3l:'Подписчики',
    ao_label:'Ваши сомнения', ao_title:'Закрываем ваши страхи до начала работы',
    ao_1_fear:'😰 "Боюсь выбросить деньги"', ao_1_title:'Мы не тратим бюджет впустую — работаем по системе',
    ao_1_text:'У каждого евро чёткое назначение. Еженедельные отчёты. Нет результатов за 30 дней — продолжаем бесплатно.',
    ao_2_fear:'😰 "Я ничего не понимаю в digital"', ao_2_title:'Мы берём всё на себя',
    ao_2_text:'Вы занимаетесь бизнесом. Мы — всем техническим. Отчёты на понятном языке.',
    ao_3_fear:'😰 "Я уже пробовал и не работало"', ao_3_title:'Работаем на результат, не на часы',
    ao_3_text:'Мы не берём деньги за присутствие. Берём за клиентов. Гарантия 30 дней: результат или работаем бесплатно.',
    ao_4_fear:'😰 "Нет времени на встречи"', ao_4_title:'Всё через WhatsApp, быстро и по делу',
    ao_4_text:'Без бесконечных встреч. Обновления в WhatsApp. Ответ менее чем за 5 часов.',
    whyme_label:'Обо мне', whyme_title:'Почему выбрать меня, а не агентство?',
    whyme_subtitle:'Работаю напрямую с вами, без посредников, фокус на ваших результатах.',
    whyme1_title:'Мультиязычный (ES/EN/RU/ZH)', whyme1_text:'Достигаю рынков, которые конкуренты не могут охватить.',
    whyme2_title:'Местный эксперт в Испании', whyme2_text:'Знаю рынок Аликанте и ключевые сезоны для вашего бизнеса.',
    whyme3_title:'Сверхбыстрое исполнение', whyme3_text:'Первые результаты менее чем за 30 дней. Сайт готов за 7 дней.',
    whyme4_title:'Личное внимание 1:1', whyme4_text:'Вы общаетесь напрямую со мной. Доступен в WhatsApp.',
    profile_name:'Гарик Катанян', profile_role:'Специалист по digital-маркетингу · Испания',
    tl1_years:'2008 – 2015', tl1_title:'Продажи и переговоры', tl1_desc:'Интенсивное обучение продажам, переговорам и убеждению.',
    tl2_years:'2015 – 2022', tl2_title:'Международный маркетинг', tl2_desc:'Директор по маркетингу в международной компании. Европа, Россия, Азия.',
    tl3_years:'2022 – Настоящее', tl3_title:'Агентство digital-маркетинга', tl3_desc:'Основатель Gar Marketing. Помогаю местному бизнесу в Испании расти.',
    testimonials_label:'Отзывы', testimonials_title:'Что говорят мои клиенты',
    t1_text:'За 6 недель мы стали видимы в Google и вошли в топ-3. Бронирования утроились.',
    t1_name:'Карлос Р.', t1_biz:'Restaurante La Marina · Бенидорм',
    t2_text:'Пробовал другие агентства — деньги на ветер. С Гариком увидел результат за первые 2 недели.',
    t2_name:'Мария Т.', t2_biz:'Studio Pilates · Бенидорм',
    t3_text:'Сайт, который он сделал, конвертирует гораздо лучше предыдущего. Клиенты звонят прямо с мобильного.',
    t3_name:'Андрей К.', t3_biz:'Недвижимость Коста-Бланка',
    t4_text:'Благодаря работе в соцсетях и видео мой салон заполнился новыми клиентами.',
    t4_name:'София Л.', t4_biz:'Салон Beauty · Эльче',
    t5_text:'Общались на русском — идеально. Результаты в Google Maps превзошли ожидания.',
    t5_name:'Дмитрий В.', t5_biz:'Эстетическая клиника · Испания',
    t6_text:'Мой спортзал вырос с 40 до 190 активных членов за 4 месяца. Лучшая инвестиция.',
    t6_name:'Хавьер М.', t6_biz:'FitLife Gym · Сан-Висенте',
    cta_urgency:'⚡ Осталось только 3 места в этом месяце',
    cta_title_1:'Готовы заполнить', cta_title_2:'бизнес клиентами?',
    cta_sub:'Запишитесь на бесплатную консультацию 30 минут. Анализирую вашу ситуацию и объясняю что именно сделаю.',
    cta_guarantee:'✅ Если не увидите результат за 30 дней — работаем бесплатно до его достижения',
    cta_btn1:'📱 Получить клиентов', cta_btn2:'Узнать цены',
    slots_note:'🔥 Осталось только <strong>3 места</strong> для новых клиентов в этом месяце.',
    contact_label:'Контакт', contact_title:'Поговорим о вашем бизнесе',
    contact_subtitle:'Напишите мне в WhatsApp или заполните форму. Отвечу менее чем за 5 часов.',
    form_heading:'Напишите мне',
    form_name_label:'Ваше имя *', form_name_ph:'Иван Иванов',
    form_phone_label:'Ваш телефон (WhatsApp) *', form_phone_ph:'+34 600 000 000',
    form_biz_label:'Тип вашего бизнеса', form_biz_ph:'Напр: Ресторан, Спортзал, Салон...',
    form_msg_label:'Сообщение', form_msg_ph:'Расскажите о вашем бизнесе и что вам нужно...',
    form_submit:'Отправить сообщение', form_note:'🔒 Ваши данные конфиденциальны. Без спама.',
    form_success:'✅ Сообщение отправлено! Свяжусь с вами менее чем за 5 часов.',
    footer_desc:'Digital-маркетинг для бизнеса по всей Испании.',
    footer_services:'Услуги', footer_contact_title:'Контакт',
    rights:'© 2025 Gar Marketing. Все права защищены.',
    keywords:'digital маркетинг испания · создать сайт испания · google ads испания · seo испания',
    wa_tooltip:'💬 Напишите мне сейчас!',
    btn_start:'Начать сейчас →', btn_free_analysis:'🔍 Бесплатный анализ вашего бизнеса',
    btn_talk_garik:'📱 Написать Гарику', btn_prices:'📱 Узнать цены в WhatsApp',
    dash_clients:'Новые клиенты', dash_reviews:'Отзывы Google',
    dash_revenue:'Доход клиента (€)', dash_total:'Сгенерированная выручка', dash_vs:'vs прошлый год',
    typed_prefix:'Специалист для',
  },
  zh: {
    nav_services:'服务', nav_results:'作品集', nav_about:'关于我',
    nav_testimonials:'客户评价', nav_contact:'联系', nav_cta:'📱 获取客户',
    contact_phone_label:'电话', contact_location_label:'位置', contact_location_val:'阿利坎特, 西班牙 🇪🇸',
    trust_guarantee:'✅ 30天保证', trust_response:'⚡ 5小时内响应', trust_confidential:'🔒 100%保密', trust_langs:'🌍 ES · EN · RU · ZH',
    logo_sub:'西班牙数字营销',
    hero_title_1:'客户，', hero_title_2:'而非点击',
    hero_title_3:'30天内为您带来客户', hero_title_4:'无多余支出',
    hero_subtitle:'高转化网站、盈利广告、社交媒体内容和视频制作。',
    hero_warning:'每天没有营销，您就在向竞争对手流失客户',
    hero_langs_note:'我们触达竞争对手无法接触的西班牙国际客户：',
    hero_guarantee:'✅ 如果30天内看不到结果——我们免费工作直到实现',
    hero_cta1:'📱 获取客户', hero_cta2:'查看作品集',
    hero_stat1:'+200', hero_stat1_label:'完成项目',
    hero_stat2:'3×', hero_stat2_label:'平均客户ROI',
    hero_stat3:'< 5小时', hero_stat3_label:'5小时内响应',
    marquee_item1:'网页设计', marquee_item2:'谷歌广告', marquee_item3:'谷歌地图',
    marquee_item4:'社交媒体', marquee_item5:'本地SEO', marquee_item6:'视频营销',
    marquee_item7:'落地页', marquee_item8:'数字品牌',
    proof_clients:'+500', proof_clients_label:'在西班牙获得的客户',
    proof_budget:'+2M€', proof_budget_label:'管理的广告支出',
    proof_biz:'+80', proof_biz_label:'西班牙企业信任我们',
    problem_label:'问题 → 解决方案', problem_title:'您的企业在网上是隐形的吗？',
    problem_subtitle:'每天没有数字存在，您就在向竞争对手流失客户。',
    problem1_title:'没有网站或网站过时', problem1_text:'竞争对手将访问者转化为销售，而您什么都没有。',
    problem2_title:'谷歌忽视您', problem2_text:'您不出现在本地搜索或谷歌地图中。',
    problem3_title:'死气沉沉的社交媒体', problem3_text:'没有策略，没有互动，没有将粉丝转化为客户。',
    problem4_title:'广告不起作用', problem4_text:'没有正确知识，就是浪费金钱。',
    solution_step1_title:'专业数字存在', solution_step1_text:'高转化网站+优化的谷歌商业资料。',
    solution_step2_title:'优质流量', solution_step2_text:'谷歌广告和本地SEO吸引已在搜索您的客户。',
    solution_step3_title:'转化内容', solution_step3_text:'社交媒体配专业视频和内容计划。',
    funnel4:'💰 更多客户=更多收入', funnel4_sub:'保证最终结果',
    pain_title:'西班牙大多数企业…',
    pain_1:'将预算浪费在不产生客户的广告上',
    pain_2:'不知道广告中什么有效什么无效',
    pain_3:'有一个不能将访客转化为客户的网站',
    pain_4:'从社交媒体页面收到0条询问',
    pain_fix_title:'我们来解决', pain_fix_sub:'用经过验证的系统产生真实客户，而非虚假指标',
    services_label:'服务', services_title:'您的企业所需的一切', services_subtitle:'四项核心服务，一个整合策略。',
    svc1_title:'转化客户的网站', svc1_desc:'专业落地页和网站，将访客转化为客户。',
    svc1_f1:'定制高端设计', svc1_f2:'转化率优化(CRO)', svc1_f3:'技术SEO包含在内', svc1_f4:'7天交付',
    svc2_title:'带来询盘的谷歌广告', svc2_desc:'最大化ROI的广告活动。只为真实结果付费。',
    svc2_f1:'专业设置', svc2_f2:'超精准定向', svc2_f3:'每周优化', svc2_f4:'月度报告',
    svc3_title:'让您可见的谷歌地图', svc3_desc:'在谷歌地图上定位并自动吸引本地客户。',
    svc3_f1:'完整GMB优化', svc3_f2:'评论生成策略', svc3_f3:'本地SEO', svc3_f4:'声誉监控',
    svc4_title:'产生询盘的Instagram和TikTok', svc4_desc:'Instagram、TikTok和Facebook的战略内容。',
    svc4_f1:'月度内容计划', svc4_f2:'视频和Reels制作', svc4_f3:'管理和排期', svc4_f4:'结果分析',
    howto_label:'我们如何工作', howto_title:'获得第一批客户的3个步骤',
    howto_subtitle:'简单透明的流程。无技术术语，无意外。',
    howto_1_title:'分析您的业务', howto_1_desc:'研究您的行业、竞争对手和理想客户。',
    howto_2_title:'启动活动', howto_2_desc:'建立网站，设置广告，激活线上存在。',
    howto_3_title:'您获得客户', howto_3_desc:'在前30天内看到真实结果：电话、表单、预约。',
    results_label:'结果', results_title:'数字自己说话', results_subtitle:'来自西班牙各地真实客户的真实结果。',
    stat1_val:'+340%', stat1_label:'网络流量平均增长',
    stat2_val:'€2.8M', stat2_label:'为客户产生的收入',
    stat3_val:'98%', stat3_label:'客户满意度',
    stat4_val:'< 30', stat4_label:'看到第一批结果的天数',
    case_label:'✅ 成功案例',
    case1_client:'健身房·西班牙', case1_title:'3个月从50增至200会员',
    case1_before_after:'之前：<strong>50客户</strong>&nbsp;→&nbsp;之后：<strong>3个月内200客户</strong>',
    case1_m1:'+300%', case1_m1l:'新会员', case1_m2:'€1.5k', case1_m2l:'初始投资', case1_m3:'€20k', case1_m3l:'月度收入',
    case2_client:'餐厅·贝尼多姆', case2_title:'从隐形到谷歌地图#1',
    case2_before_after:'之前：<strong>排名#24</strong>&nbsp;→&nbsp;之后：<strong>本地搜索#1</strong>',
    case2_m1:'#1', case2_m1l:'谷歌地图', case2_m2:'+180%', case2_m2l:'在线预订', case2_m3:'4.9★', case2_m3l:'评分',
    case3_client:'美容沙龙·埃尔切', case3_title:'Instagram广告使预约翻三倍',
    case3_before_after:'之前：<strong>8次/周</strong>&nbsp;→&nbsp;之后：<strong>25次/周</strong>',
    case3_m1:'3×', case3_m1l:'每周预约', case3_m2:'€0.80', case3_m2l:'每条线索成本', case3_m3:'+420%', case3_m3l:'粉丝数',
    ao_label:'您的疑虑', ao_title:'开始前解答您的顾虑',
    ao_1_fear:'😰 "我怕浪费钱"', ao_1_title:'我们不浪费预算——按系统工作',
    ao_1_text:'每一欧元都有明确用途。每周报告。30天无结果——继续免费工作。',
    ao_2_fear:'😰 "我不懂数字营销"', ao_2_title:'我们处理一切',
    ao_2_text:'您专注于业务，我们处理所有技术层面。清晰报告，无专业术语。',
    ao_3_fear:'😰 "我以前试过但没效果"', ao_3_title:'以结果为导向，而非工时',
    ao_3_text:'我们不收取驻场费。我们为您带来客户而收费。30天保证：有结果或免费工作。',
    ao_4_fear:'😰 "我没时间开会"', ao_4_title:'一切通过WhatsApp，快速直接',
    ao_4_text:'无无尽会议。WhatsApp更新。5小时内响应。',
    whyme_label:'关于我', whyme_title:'为什么选我而不是代理机构？',
    whyme_subtitle:'我直接与您合作，无中间人，完全专注于您的结果。',
    whyme1_title:'多语言(ES/EN/RU/ZH)', whyme1_text:'我触达竞争对手无法到达的市场。',
    whyme2_title:'西班牙本地专家', whyme2_text:'了解阿利坎特市场和您业务的关键季节。',
    whyme3_title:'超快执行', whyme3_text:'30天内看到第一批结果。网站7天就绪。',
    whyme4_title:'1:1个人关注', whyme4_text:'您直接与我交流。随时在WhatsApp上联系。',
    profile_name:'加里克·卡塔尼扬', profile_role:'数字营销专家·西班牙',
    tl1_years:'2008 – 2015', tl1_title:'销售与谈判', tl1_desc:'销售、谈判和说服方面的密集培训。',
    tl2_years:'2015 – 2022', tl2_title:'国际营销', tl2_desc:'国际公司营销总监。欧洲、俄罗斯和亚洲市场。',
    tl3_years:'2022 – 至今', tl3_title:'数字营销机构', tl3_desc:'Gar Marketing创始人。帮助西班牙本地企业成长。',
    testimonials_label:'客户评价', testimonials_title:'我的客户怎么说',
    t1_text:'6周内我们从谷歌隐形到前3名。预订翻了三倍。',
    t1_name:'卡洛斯R.', t1_biz:'La Marina餐厅·贝尼多姆',
    t2_text:'试过其他代理机构都是浪费钱。与加里克合作2周内就看到了结果。',
    t2_name:'玛丽亚T.', t2_biz:'Studio Pilates·贝尼多姆',
    t3_text:'他做的网站转化率比之前好多了。客户看完广告直接从手机打电话。',
    t3_name:'安德烈K.', t3_biz:'科斯塔布兰卡房地产',
    t4_text:'多亏社交媒体和视频工作，我的沙龙挤满了新客户。',
    t4_name:'索菲亚L.', t4_biz:'Beauty沙龙·埃尔切',
    t5_text:'用中文沟通非常顺畅。谷歌地图的结果超出了我的预期。',
    t5_name:'德米特里V.', t5_biz:'美容诊所·西班牙',
    t6_text:'我的健身房4个月内从40增至190名活跃会员。有史以来最好的投资。',
    t6_name:'哈维尔M.', t6_biz:'FitLife健身房·圣维森特',
    cta_urgency:'⚡ 本月仅剩3个名额',
    cta_title_1:'准备好用客户', cta_title_2:'填满您的业务了吗？',
    cta_sub:'预订30分钟免费咨询。我分析您的情况并解释我会做什么。',
    cta_guarantee:'✅ 如果30天内看不到结果——我们免费工作直到实现',
    cta_btn1:'📱 获取客户', cta_btn2:'查看价格',
    slots_note:'🔥 本月新客户仅剩<strong>3个名额</strong>。',
    contact_label:'联系', contact_title:'让我们谈谈您的业务',
    contact_subtitle:'通过WhatsApp给我发消息或填写表单。我在5小时内回复。',
    form_heading:'给我发消息',
    form_name_label:'您的姓名 *', form_name_ph:'张伟',
    form_phone_label:'您的电话 (WhatsApp) *', form_phone_ph:'+34 600 000 000',
    form_biz_label:'您的业务类型', form_biz_ph:'如：餐厅、健身房、沙龙...',
    form_msg_label:'留言', form_msg_ph:'告诉我您的业务和需求...',
    form_submit:'发送消息', form_note:'🔒 您的数据保密。无垃圾邮件。',
    form_success:'✅ 消息已发送！我将在5小时内联系您。',
    footer_desc:'为西班牙各地企业提供专业数字营销。',
    footer_services:'服务', footer_contact_title:'联系',
    rights:'© 2025 Gar Marketing. 版权所有。',
    keywords:'西班牙数字营销·西班牙建站·谷歌广告西班牙·本地SEO西班牙',
    wa_tooltip:'💬 现在给我发消息！',
    btn_start:'立即开始 →', btn_free_analysis:'🔍 免费业务分析',
    btn_talk_garik:'📱 与加里克交流', btn_prices:'📱 WhatsApp咨询价格',
    dash_clients:'新客户', dash_reviews:'谷歌评价',
    dash_revenue:'客户收入(€)', dash_total:'产生的收入', dash_vs:'与去年相比',
    typed_prefix:'专家为',
  }
};

let currentLang = 'es';

function detectLanguage() {
  try {
    const saved = localStorage.getItem('gar-lang');
    if (saved && translations[saved]) return saved;
  } catch(e) {}
  const browser = (navigator.language || navigator.userLanguage || '').toLowerCase();
  if (browser.startsWith('ru')) return 'ru';
  if (browser.startsWith('zh')) return 'zh';
  if (browser.startsWith('en')) return 'en';
  return 'es';
}

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] === undefined) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t[key];
    } else {
      el.innerHTML = t[key];
    }
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.dataset.i18nPh;
    if (t[key] !== undefined) el.placeholder = t[key];
  });
  const titles = {
    es:'Gar Marketing | Sistema probado para generar clientes en España',
    en:'Gar Marketing | Proven system to generate clients in Spain',
    ru:'Gar Marketing | Проверенная система привлечения клиентов в Испании',
    zh:'Gar Marketing | 30天内在西班牙吸引客户的系统'
  };
  document.title = titles[lang] || titles.es;
  document.documentElement.lang = lang;
}

function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  applyTranslations(lang);
  try { localStorage.setItem('gar-lang', lang); } catch(e) {}

  // AUTO-CLOSE mobile menu after language selection
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');
  if (mobileMenu && mobileMenu.classList.contains('open')) {
    hamburger?.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
  }
}

function initNav() {
  const nav = document.querySelector('.nav');
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');
  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
  hamburger?.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu?.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', (e) => {
    if (mobileMenu?.classList.contains('open') &&
        !mobileMenu.contains(e.target) &&
        !hamburger?.contains(e.target)) {
      hamburger?.classList.remove('open');
      mobileMenu.classList.remove('open');
    }
  });
}

function initReveal() {
  if (window.innerWidth <= 768) {
    document.querySelectorAll('[data-reveal]').forEach(el => el.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
}

function initTyped() {
  const el = document.querySelector('.hero__typed');
  if (!el) return;
  const wordSets = {
    es: ['Gimnasios', 'Restaurantes', 'Salones', 'Inmobiliarias', 'Clínicas'],
    en: ['Gyms', 'Restaurants', 'Salons', 'Real Estate', 'Clinics'],
    ru: ['Спортзалы', 'Рестораны', 'Салоны', 'Агентства', 'Клиники'],
    zh: ['健身房', '餐厅', '美容院', '房产', '诊所']
  };
  let wi = 0, ci = 0, deleting = false;
  function tick() {
    const words = wordSets[currentLang] || wordSets.es;
    const word = words[wi % words.length];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) { deleting = true; setTimeout(tick, 1800); return; }
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) { deleting = false; wi++; }
    }
    setTimeout(tick, deleting ? 55 : 90);
  }
  tick();
}

function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.innerWidth <= 1024) return;
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
  const orbs = document.querySelectorAll('.hero__bg-orb');
  let ticking = false;
  window.addEventListener('mousemove', (e) => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx, dy = (e.clientY - cy) / cy;
      orbs.forEach((orb, i) => {
        orb.style.transform = `translate(${dx*(i+1)*6}px, ${dy*(i+1)*6}px)`;
      });
      ticking = false;
    });
  }, { passive: true });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

function initContactForm() {
  const form = document.querySelector('.contact__form-el');
  const statusEl = document.querySelector('.form-status');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const t = translations[currentLang];
    const name = form.querySelector('#form-name').value.trim();
    const phone = form.querySelector('#form-phone').value.trim();
    const biz = form.querySelector('#form-biz').value.trim();
    const msg = form.querySelector('#form-msg').value.trim();
    if (!name || !phone) {
      statusEl.className = 'form-status error';
      statusEl.textContent = currentLang === 'ru' ? '❌ Пожалуйста, заполните обязательные поля.'
        : currentLang === 'zh' ? '❌ 请填写必填字段。' : '❌ Por favor rellena los campos obligatorios.';
      return;
    }
    const submitBtn = form.querySelector('.form-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = currentLang === 'ru' ? 'Отправка...' : currentLang === 'zh' ? '发送中...' : 'Enviando...';
    try {
      const formData = new FormData();
      formData.append('name', name); formData.append('phone', phone);
      formData.append('business', biz || '—'); formData.append('message', msg || '—');
      formData.append('language', currentLang.toUpperCase());
      formData.append('_subject', `Nuevo contacto web: ${name}`);
      formData.append('_captcha', 'false'); formData.append('_template', 'table');
      await fetch('https://formsubmit.co/renovaalica@gmail.com', {
        method: 'POST', body: formData, headers: { 'Accept': 'application/json' }
      });
    } catch(_) {}
    const waText = encodeURIComponent(`¡Hola Garik! Soy ${name}.\n📞 Teléfono: ${phone}\n🏢 Negocio: ${biz||'—'}\n💬 ${msg||'—'}`);
    window.open(`https://wa.me/34648291565?text=${waText}`, '_blank');
    statusEl.className = 'form-status success';
    statusEl.innerHTML = t.form_success || '✅ ¡Mensaje enviado!';
    form.reset();
    submitBtn.disabled = false;
    submitBtn.textContent = t.form_submit || 'Enviar Mensaje';
  });
}

function animateCounter(el, target, duration) {
  let startTime = null;
  function step(now) {
    if (!startTime) startTime = now;
    const progress = Math.min((now - startTime) / duration, 1);
    const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    el.textContent = Math.floor(ease * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function runDashboardCycle() {
  const clientsEl = document.getElementById('dashClients');
  const reviewsEl = document.getElementById('dashReviews');
  const revenueEl = document.getElementById('dashRevenue');
  if (!clientsEl) return;
  setTimeout(() => animateCounter(clientsEl, 340, 1800), 200);
  setTimeout(() => animateCounter(reviewsEl, 127, 1600), 350);
  setTimeout(() => animateCounter(revenueEl, 2800000, 2000), 250);
  const heights = ['35%','50%','45%','65%','80%','100%'];
  document.querySelectorAll('.dash__bar').forEach((b, i) => {
    b.style.height = '0';
    setTimeout(() => { b.style.height = heights[i] || '50%'; }, 500 + i * 130);
  });
}

function initDashboard() {
  if (window.innerWidth <= 768) {
    const dash = document.querySelector('.hero__dashboard');
    if (dash) {
      const clientsEl = document.getElementById('dashClients');
      if (!clientsEl) return;
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            obs.disconnect();
            setTimeout(() => animateCounter(clientsEl, 340, 1200), 100);
            setTimeout(() => animateCounter(document.getElementById('dashReviews'), 127, 1000), 200);
            setTimeout(() => animateCounter(document.getElementById('dashRevenue'), 2800000, 1500), 150);
            const heights = ['35%','50%','45%','65%','80%','100%'];
            document.querySelectorAll('.dash__bar').forEach((b, i) => {
              setTimeout(() => { b.style.height = heights[i] || '50%'; }, 300 + i * 100);
            });
          }
        });
      }, { threshold: 0.3 });
      obs.observe(dash);
    }
    return;
  }
  const clientsEl = document.getElementById('dashClients');
  if (!clientsEl) return;
  let hasStarted = false;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !hasStarted) {
        hasStarted = true;
        runDashboardCycle();
        obs.disconnect();
      }
    });
  }, { threshold: 0.4 });
  const dash = clientsEl.closest('.hero__dashboard');
  if (dash) obs.observe(dash);
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  const lang = detectLanguage();
  setLang(lang);
  initNav();
  initReveal();
  initTyped();
  initParallax();
  initContactForm();
  initSmoothScroll();
  initDashboard();
});
